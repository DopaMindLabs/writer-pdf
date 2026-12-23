use reqwest::{redirect::Policy, Client, Method, Url};
use serde::Serialize;
use std::collections::BTreeMap;
use std::io::Read;
use std::time::Duration;

const BASE: &str = "http://127.0.0.1:23119/api/";
const MAX: u64 = 100 * 1024 * 1024;
type Result<T> = std::result::Result<T, String>;

fn valid_key(key: &str) -> bool {
    key.len() == 8
        && key
            .bytes()
            .all(|c| c.is_ascii_uppercase() || c.is_ascii_digit())
}

fn check_route(method: &str, path: &str) -> bool {
    let parts: Vec<_> = path.split('/').collect();
    match (method, parts.as_slice()) {
        ("GET", [""]) | ("POST", ["local", "authorize"]) => true,
        ("POST", ["local", "uploads", key]) => {
            !key.is_empty()
                && key
                    .bytes()
                    .all(|c| c.is_ascii_alphanumeric() || c == b'-' || c == b'_')
        }
        ("GET" | "POST", ["users", "0", "items" | "collections"]) => true,
        ("GET", ["users", "0", "items", "top"]) => true,
        ("GET" | "PATCH", ["users", "0", "items" | "collections", key])
        | ("DELETE", ["users", "0", "items", key])
        | ("GET", ["users", "0", "items", key, "children"])
        | ("GET", ["users", "0", "collections", key, "items", "top"])
        | ("POST", ["users", "0", "items", key, "file"]) => valid_key(key),
        _ => false,
    }
}

fn client() -> Result<Client> {
    Client::builder()
        .no_proxy()
        .timeout(Duration::from_secs(30))
        .redirect(Policy::none())
        .build()
        .map_err(|_| "Cannot open Zotero connection".into())
}

#[derive(Serialize)]
pub struct Response {
    status: u16,
    headers: BTreeMap<String, String>,
    body: String,
}

#[tauri::command]
pub async fn zotero_request(
    path: String,
    method: String,
    headers: BTreeMap<String, String>,
    body: Option<String>,
) -> Result<Response> {
    let url = Url::parse(&format!("{BASE}{path}")).map_err(|_| "Invalid request")?;
    let route = url
        .path()
        .strip_prefix("/api/")
        .ok_or("Outside Zotero API")?;
    if !check_route(&method, route) || !url.as_str().starts_with(BASE) || url.fragment().is_some() {
        return Err("Invalid Zotero request".into());
    }
    let client = client()?;
    let mut request = client.request(
        Method::from_bytes(method.as_bytes()).map_err(|_| "Invalid method")?,
        url.clone(),
    );
    for (name, value) in &headers {
        if !matches!(
            name.as_str(),
            "zotero-api-version"
                | "zotero-api-key"
                | "zotero-server-id"
                | "if-unmodified-since-version"
                | "if-none-match"
                | "content-type"
        ) {
            return Err("Invalid Zotero header".into());
        }
        request = request.header(name, value);
    }
    if method == "DELETE" {
        let version = headers
            .get("if-unmodified-since-version")
            .ok_or("Missing version")?;
        let server = headers.get("zotero-server-id").ok_or("Missing server")?;
        let check = client
            .get(url.clone())
            .header("Zotero-Server-ID", server)
            .send()
            .await
            .map_err(|_| "Item unavailable")?;
        let data: serde_json::Value = check.json().await.map_err(|_| "Invalid item")?;
        if !matches!(
            data["data"]["itemType"].as_str(),
            Some("annotation" | "note")
        ) || data["version"].as_u64().map(|v| v.to_string()).as_ref() != Some(version)
        {
            return Err("Only the selected annotation or note can be deleted".into());
        }
    }
    if let Some(text) = body {
        if route.starts_with("local/uploads/") {
            use base64::Engine;
            let bytes = base64::engine::general_purpose::STANDARD
                .decode(text)
                .map_err(|_| "Invalid upload")?;
            if !bytes.starts_with(b"%PDF") || bytes.len() as u64 > MAX {
                return Err("Invalid PDF".into());
            }
            request = request.body(bytes);
        } else {
            if text.len() > 4 * 1024 * 1024 {
                return Err("Request too large".into());
            }
            request = request.body(text);
        }
    }
    let response = request
        .send()
        .await
        .map_err(|_| "Open Zotero and enable its local API")?;
    let status = response.status().as_u16();
    let headers = response
        .headers()
        .iter()
        .filter_map(|(name, val)| Some((name.to_string(), val.to_str().ok()?.to_string())))
        .collect();
    let body = response
        .text()
        .await
        .map_err(|_| "Invalid Zotero response")?;
    Ok(Response {
        status,
        headers,
        body,
    })
}

#[tauri::command]
pub async fn zotero_pdf(key: String, server: String) -> Result<tauri::ipc::Response> {
    if !valid_key(&key) {
        return Err("Invalid attachment key".into());
    }
    let url = format!("{BASE}users/0/items/{key}/file/view/url");
    let response = client()?
        .get(url)
        .header("Zotero-Server-ID", &server)
        .send()
        .await
        .map_err(|_| "Zotero unavailable")?;
    if response
        .headers()
        .get("Zotero-Server-ID")
        .and_then(|v| v.to_str().ok())
        != Some(server.as_str())
    {
        return Err("Zotero database changed".into());
    }
    if !response.status().is_success() {
        return Err("Zotero PDF unavailable".into());
    }
    let location = response.text().await.map_err(|_| "Invalid response")?;
    let file = Url::parse(location.trim()).map_err(|_| "Invalid file location")?;
    if file.scheme() != "file" || file.host().is_some() {
        return Err("Expected a local file".into());
    }
    let path = file.to_file_path().map_err(|_| "Invalid file location")?;
    if !path
        .extension()
        .is_some_and(|ext| ext.eq_ignore_ascii_case("pdf"))
    {
        return Err("Expected a PDF".into());
    }
    let meta = std::fs::symlink_metadata(&path).map_err(|_| "File unavailable")?;
    if !meta.is_file() || meta.len() > MAX {
        return Err("Invalid file".into());
    }
    let mut bytes = Vec::new();
    std::fs::File::open(path)
        .map_err(|_| "Cannot open PDF")?
        .take(MAX + 1)
        .read_to_end(&mut bytes)
        .map_err(|_| "Cannot read PDF")?;
    if !bytes.starts_with(b"%PDF") || bytes.len() as u64 > MAX {
        return Err("Invalid PDF".into());
    }
    Ok(tauri::ipc::Response::new(bytes))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn restrict_local_access() {
        assert!(check_route("GET", "users/0/items/ABCDEFGH/children"));
        assert!(!check_route("DELETE", "users/0/items/ABCDEFGH/file"));
        assert!(!check_route("GET", "users/0/items/ABCDEFGH/file/view/url"));
        assert!(!check_route("GET", "users/0/items/../../etc"));
        assert!(!check_route("DELETE", "users/0/collections/ABCDEFGH"));
        assert!(!check_route("GET", "users/1/items"));
    }
}
