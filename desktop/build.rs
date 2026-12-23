fn main() {
    let manifest = tauri_build::AppManifest::new().commands(&["zotero_request", "zotero_pdf"]);
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(manifest))
        .expect("failed to build Writer PDF");
}
