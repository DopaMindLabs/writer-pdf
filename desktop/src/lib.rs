#[cfg(desktop)]
mod zotero;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default().plugin(tauri_plugin_opener::init());
    #[cfg(desktop)]
    let builder = builder.invoke_handler(tauri::generate_handler![
        zotero::zotero_request,
        zotero::zotero_pdf
    ]);
    builder
        .run(tauri::generate_context!())
        .expect("failed to run Writer PDF");
}
