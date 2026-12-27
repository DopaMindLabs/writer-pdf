# Writer PDF

Standalone PDF library and reader built with React, TypeScript, Vite and Tauri 2.
Local reading works independently of Writer. Connect an optional personal library
under **Settings → Zotero**. See [Zotero setup](docs/zotero-setup.md) and the
[design brief](docs/zotero-functional-spec.md).

## Use as a package

`@dopamindlabs/writer-pdf` is a React 19 ESM package for Vite hosts. The standalone
app imports the same public entry points as Writer. To install from Git, use
`git+https://github.com/DopaMindLabs/writer-pdf.git#<commit>` as the dependency
and replace `<commit>` with the full commit hash. Run `npm install` and commit
both npm manifests. npm runs `prepare` to build the library and declarations.

Run `npm pack` to build a versioned archive. It includes the restricted Zotero
desktop bridge and the web sign-in handler. Each app owns its library and host
controls.

| Import | Purpose |
| --- | --- |
| `@dopamindlabs/writer-pdf` | `PdfViewer`, document and page components |
| `@dopamindlabs/writer-pdf/annotations` | Selection, geometry, annotation layer, list and editing controls |
| `@dopamindlabs/writer-pdf/viewport` | Page and zoom state |
| `@dopamindlabs/writer-pdf/scroll` | Continuous scroll synchronisation |
| `@dopamindlabs/writer-pdf/document` | Blob loading and reload state |
| `@dopamindlabs/writer-pdf/bytes` | Signature check, byte cloning and page counting |
| `@dopamindlabs/writer-pdf/adapter` | React-PDF components, styles and PDF.js |
| `@dopamindlabs/writer-pdf/library` | Local and linked paper types, recovery and reconciliation |
| `@dopamindlabs/writer-pdf/zotero` | Account, API, transfer and two-way sync logic |
| `@dopamindlabs/writer-pdf/zotero-ui` | Connect, browse, link, review and resolve changes |
| `@dopamindlabs/writer-pdf/broker` | Server-only OAuth function |
| `@dopamindlabs/writer-pdf/inspection`, `/search` | Pages, outline, thumbnail and text search |
| `@dopamindlabs/writer-pdf/citations` | Reference formatting, exports and Writer hand-off |
| `@dopamindlabs/writer-pdf/worker` | Bundled worker setup and optional host override |

Pass a Blob, title and loading/error Status component to PdfViewer. Use
`pageLabel` and `motionReduced` for host preferences. Continuous scrolling is
the default. Set `singlePage` for paged reading. The host owns the library,
annotation persistence, localisation and surrounding reader controls.
See `src/Reader.tsx` for a working host.

Vite processes the worker asset via `?url`. Exclude the package from dependency
pre-bundling in development. For Tailwind, scan the installed package's
`lib` directory and supply the paper, ink, rule and highlight colour tokens.
The standalone host provides its own CSS. The worker must be allowed by the
host's content security policy.

## Run

Use Node.js 24, npm and Git. Run `npm ci` with lifecycle scripts enabled, then choose a command.
The standalone app and Storybook use [Writer UI](https://github.com/DopaMindLabs/writer-ui)
for controls, icons and themes. The build reads the page mark from its web and desktop
icon folders. Keep Writer UI pinned to a full commit in both npm manifests as a development
dependency. Hosts that embed the viewer supply their own UI and styles.

| Command | Result |
| --- | --- |
| `npm run dev` | Browser app at http://127.0.0.1:1421 |
| `npm run build` | Type-checked web bundle in `dist/` |
| `npm run desktop:dev` | Native window with hot reload |
| `npm run desktop:build` | Native application and platform bundles in `desktop/target/release/` |

For desktop, install stable Rust and the [Tauri platform prerequisites](https://v2.tauri.app/start/prerequisites/).
Build on the target OS. Distribution signing and notarization are separate steps.
The desktop app has its own identifier, `com.dopamindlabs.writerpdf`, and uses
the WebView file picker and HTML drag and drop. No native filesystem permissions
are requested.

## Storybook

Storybook shows reusable library, reading and settings components in light, dark
and both high-contrast themes. The app supplies their data and behaviour.
The screen mockups provide visual guidance.

| Command | Result |
| --- | --- |
| `npm run storybook` | Storybook at http://localhost:6006 |
| `npm run build-storybook` | Static copy in `storybook-static/` |
| `npm run test:storybook` | Opens every screen and part, then checks errors, links and accessibility |

The group **Screens** shows all 146 designed screens, for desktop, tablet and phone, as plain
HTML. The files are in `docs/screens` and also open straight in a browser after `npm ci`. They
are drawings to build from, not app code: links between screens work, other controls do not.
For looks, follow the screen. For accessibility, follow the part, because parts are tested.

The group **Guides** holds the [design guide](docs/design-guide.md), the
[functional spec](docs/functional-spec.md) for the whole app and the
[Zotero spec](docs/zotero-spec.md). Both specs open with the decisions still to be made.

Parts live in `src/ui`, `src/shelf`, `src/reading` and `src/settings`, each with its story
beside it. Vite compiles the reader’s [SCSS tokens](src/ui/tokens.scss) for both the app and Storybook.
Fixed previews and colour swatches use Writer UI’s Sass maps. [Tailwind mappings](src/ui/tokens.css)
stay in CSS. The group **Shared with Writer** shows the
package components as they look today.

## Vercel

Keep `main` as the production branch. Pushes to `main` deploy to production
and pushes to every other branch create a preview. The public `app` service builds
the reader in `dist/` and serves it at `/`. Run `vercel dev --local` to
build and check the route locally. Use `npm run dev` for hot reload.

The PDF.js worker runs in the browser and the library uses IndexedDB.
No service bindings are needed. Build the Tauri desktop window separately.

### Preview smoke tests

[E2E smoke (Vercel preview)](.github/workflows/e2e-preview.yml) runs Chromium
against successful previews. It checks the empty library, opens the local
two-page test PDF and verifies rendering and navigation. Browser content
security policy violations fail the run. `npm test` still uses the local build.

Set `VERCEL_AUTOMATION_BYPASS_SECRET` in GitHub Actions using this project's
Vercel **Protection Bypass for Automation** value. The workflow reports a
skip if it is missing. Only a validated PDF preview receives the initial
request header. The temporary cookie file is removed after the run.

GitHub delivers deployment events to the workflow on `develop`, the default
branch. The smoke tests use the code on `develop` to check the deployed preview.

To retest, use **Run workflow** with the full HTTPS preview origin. Locally,
install Chromium and set the automation secret in your environment for a
protected preview, then run
`E2E_BASE_URL=https://writer-pdf-git-develop-shavindra.vercel.app npm run test:preview`.

## Library

Open or drop PDFs up to 100 MiB. Review files individually or in a batch.
Search, read, compare two papers and save marks. Text selection requires a text layer.
The original file stays unchanged. Local PDFs live in the app profile. A linked PDF
loads on demand. Saved quotations and notes remain available when its source goes away.

Use Recently removed to recover papers within 7, 30 or 90 days. After that, local
copies and marks expire and linked research stays archived. Export a backup from
Settings before clearing site data. Restore it into an empty library.

## Verification

Run `npx playwright install chromium` then `npm test`. To use installed Chromium,
set `CHROMIUM_PATH` to its executable. Tests serve the production bundle under
the desktop content security policy. They cover file validation, navigation,
zoom, persistent highlights, offline reopening and removal.

## Contributing

Target `develop` for feature and fix PRs. Keep `main` for production and release
PRs. After a release or a direct fix on `main`, merge `main` back into `develop`
with a merge commit to preserve the published revisions.

Follow [Writer’s coding standards](./CODING_STANDARDS.md), kept in sync with Writer develop.
Run `npm run lint` to check the project. The pre-commit hook checks staged files and CI checks the full project.

To check for upstream changes after fetching Writer, run
`git -C ../writer show origin/develop:CODING_STANDARDS.md | cmp - CODING_STANDARDS.md`.

Run `npm ci` with Node.js 24 to install the Husky commit hook. Use
`npm run commit` for a guided prompt or write a [Conventional Commit](https://www.conventionalcommits.org/en/v1.0.0/).
CI checks the commit range and the PR title, including title edits. Use the same
format for the squash commit.

| Example | Release from 0.1.1 |
| --- | --- |
| `fix(selection): align the highlight with the text` | 0.1.2 |
| `feat(reader): add bookmarks` | 0.2.0 |
| `feat!: change the annotation API` | 1.0.0 |
| `ci: update the desktop runner` | No release on its own |

A `BREAKING CHANGE:` footer also signals a major change. The highest applicable
increment wins. The version in the release manifest is the starting point.

## Releasing

The [checks workflow](.github/workflows/check.yml) tests the production reader,
checks the npm archive and builds a Linux Debian package, an Apple Silicon app
and a Windows installer. Run `npm run check:release`, `npm test` and
`npm run check:package` to check a local build. The archive is in `release-assets/`.

On a push to `main`, [Release Please](.github/workflows/release.yml) runs after
these checks. It opens or updates a release PR with the changelog and versions
in the npm, Cargo and Release Please files. Tauri reads the version from
`package.json`. Review the generated PR and merge it to create the Git tag
and [GitHub release](https://github.com/DopaMindLabs/writer-pdf/releases).
The release contains the tested npm package, web build, unsigned desktop
builds and `SHA256SUMS`. To retry delivery, run **Release** from the existing
version tag. The workflow verifies the tag against the tested commit.

Run `npm run check:git-install` to verify that a fresh consumer can install
the current Git commit and resolve the viewer, annotations, Zotero modules,
worker and styles.

### Repository setup

- Enable GitHub Actions and allow Actions to create pull requests in the
  repository's workflow permissions. The default token can create release
  PRs. If branch protection requires automatic PR checks on those PRs,
  provide `RELEASE_PLEASE_TOKEN` with repository contents and pull request
  write access so those events can start workflows.
- To deploy the standalone site, set the Pages source to **GitHub Actions**
  and the repository variable `DEPLOY_PAGES` to `true`.
- To publish to the public npm registry, ensure the `@dopamindlabs` scope
  owns the package. Configure [trusted publishing](https://docs.npmjs.com/trusted-publishers/)
  for `DopaMindLabs/writer-pdf`, workflow `release.yml`, environment `npm`,
  then set the repository variable `PUBLISH_NPM` to `true`. Bootstrap the
  package on npm first if required. The job publishes the tested tarball
  with provenance and needs no stored npm token.

The GitHub release works independently of the two optional deployment jobs.

## Licence

Writer PDF uses the same [PolyForm Noncommercial License 1.0.0](LICENSE) as
LIpsum Writer. The repository is public. The licence governs use and distribution.

## Source

The continuous viewer, annotation layer, PDF helpers and test fixtures
come from DopaMindLabs/writer at 1e2c99626652a9e055fc39659c8158bb25cd216f.
See LICENSE. Keep pdfjs-dist aligned with react-pdf when upgrading so the
bundled worker matches the renderer.
