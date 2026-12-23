# Connecting Zotero

Start at **Settings → Zotero** in either app. The standalone app and each Writer profile connect separately. One connection covers the current profile. In Writer, use **Library → Zotero** inside each space to choose the references that belong there. See the [interaction brief](./zotero-functional-spec.md) for all user-facing flows.

Local reading works without an account. Linking a paper saves the Zotero account, item keys, reference, notes and annotations. Opening it retrieves PDF bytes in memory. A search index and thumbnail can remain on the device. A linked file stays out of app backups. Only an explicit upload sends a new file to Zotero. Use **Download PDF** before disconnecting to keep an independent copy.

## Web authorisation

1. Register an [OAuth client with Zotero](https://www.zotero.org/support/dev/web_api/v3/oauth). Deploy the included server function at `https://<app host>/api/zotero`. Both repositories have an entry point. Writer imports the same implementation from the PDF package. Keep this route out of SPA rewrites, service worker navigation and caching.
2. Configure the following server variables. Keep them out of Vite and the client bundle. Use separate credentials for development and production. Exclude callback query strings, request bodies and response bodies from logs.
3. Open the deployed app over HTTPS. Choose **Connect with Zotero**, approve the requested permissions, copy the temporary code from the callback and choose **Finish connecting**. The encrypted authorisation ticket expires after ten minutes. If a browser blocks the pop-up, use **Open Zotero authorisation**. A static Vite preview alone cannot exchange codes.

| Server variable | Value |
| --- | --- |
| `ZOTERO_CLIENT_KEY` | OAuth client identifier |
| `ZOTERO_CLIENT_SECRET` | Matching client secret |
| `ZOTERO_CALLBACK` | Registered HTTPS URL ending in `/api/zotero` |
| `ZOTERO_STATE_SECRET` | 32 independently random bytes encoded as 64 hex digits, generated once per environment |
| `ZOTERO_ORIGINS` | Comma-separated, exact approved app origins without trailing slashes. Include each native origin used by a release. |

The broker only handles sign-in. Web API requests go directly to Zotero. File transfers use the temporary storage URL without API credentials. Grant access to your personal library and files, and allow notes and writes if you need them. A missing write grant leaves the connection read-only. Group libraries are outside the first release.

## Installed apps

- To use [Zotero Desktop](https://www.zotero.org/support/dev/web_api/v3/local_api), open Zotero 10 or later and enable the local API in Advanced settings. Choose **Use Zotero Desktop** or **Request desktop write access**. The app binds the connection to the server ID, reads only through a restricted loopback bridge and asks Zotero for write access. Desktop can read files available locally, including linked attachments.
- For web sign-in from an installed app, build with the public variable `VITE_ZOTERO_BROKER` set to the HTTPS callback URL. Allow that exact origin in the Tauri content security policy using the command below. Add the actual application origin (for example `tauri://localhost` on macOS) to the server allowlist. For a web deployment, use the same-origin broker.
- Local and web item versions come from different databases. Reconnect using the original method and account for previously linked papers. Disconnect stops new requests and clears the local grant. To revoke a web key at Zotero as well, remove it in the account's application settings.

From the repository root, set the public endpoint before running the native build. Preserve the existing policy and add only the broker host.

```sh
export VITE_ZOTERO_BROKER=https://your-app.example/api/zotero
config=$(node -e '
  const url = new URL(process.env.VITE_ZOTERO_BROKER)
  if (url.protocol !== "https:" || url.pathname !== "/api/zotero") process.exit(1)
  const base = require("./desktop/tauri.conf.json").app.security.csp
  const csp = base.replace("connect-src ", "connect-src " + url.origin + " ")
  console.log(JSON.stringify({app:{security:{csp}}}))
')
npm run desktop:build -- --config "$config"
```

Writer PDF also exposes Tauri mobile entry points. On an Android build host with the SDK, NDK, JDK and Rust targets installed, run `npm run android:init`, then `npm run android:build -- --config "$config"`. On a Mac with Xcode and iOS targets, run `npm run ios:init` then `npm run ios:build -- --config "$config"`. Signing, native projects and store distribution are host-specific. Mobile uses web authorisation.

## Storage and verification

- The shared controller checks the library version on returning to the app and every minute while visible. On a change it refreshes linked items and their children. **Sync now** forces a refresh. Independent fields merge, conflicts require a choice. Deleting a child requires confirmation and a matching item version.
- Each device keeps credentials and queued operations in its own IndexedDB vault, sealed with a non-exportable Web Crypto key. Exports and Writer replication omit the vault. Backup files contain readable research, so store them privately. Clearing site data removes pending operations.
- Run `npm run test:core`, `npm test`, `npm run test:storybook`, and `npm run check:package`. Browser tests intercept requests and use synthetic accounts. Before release, repeat the [acceptance walkthrough](./zotero-functional-spec.md#acceptance-walkthrough) against a dedicated test library. Verify quota failure, read-only grants, cancellation, desktop reconnect, and signed native downloads on the target systems.
- Writer uses the shared package from a pinned Git commit. After publishing a change to this repository, run `npm install --save-exact git+https://github.com/DopaMindLabs/writer-pdf.git#<commit>` in Writer using the full commit hash. Include both npm manifest and lockfile in the Writer change.
