# Zotero in Writer PDF and Writer

## Design brief

People should be able to write beside a paper, mark a passage and find it again even if the PDF disappears. Use Storybook for visual guidance. This brief defines the product behaviour and the states to design. Writer uses its own Library, Split view, Citations and Settings. Use each app’s existing controls and voice.

Design the flows below for computer, tablet and phone. Include the planned iOS and Android versions of Writer PDF. The desktop connection is available only in the installed desktop apps. The first release connects one personal library per app profile. A Writer space contains papers someone picked. The standalone app has one library.

### 1. Connect

- In Writer, start in the global **Settings → Writing → Zotero** section. Writer PDF has its own **Settings → Zotero**. When off, ordinary reading works offline. Explain what data will be read and that shared edits affect Zotero and other linked spaces.
- **Connect with Zotero** opens the official authorisation page in the system browser. The user returns with a temporary code. Include waiting, paste code, finish, cancel, expiry, retry and permission denied. Never ask for a Zotero password.
- **Use Zotero Desktop** requires the desktop application open, local API enabled and Zotero 10 or later for edits. Show how to enable it. Allow reading without write access, or request write permission through Zotero.
- The connected state shows library, connection method, granted access, outstanding changes, last successful sync, **Sync now** and **Disconnect**. Keep device sync in Writer separate.
- A disconnected account or a different account cannot receive outstanding changes from the previous one.

### 2. Choose papers

- From Library → Zotero, browse personal references, search, filter by collection and page through results. Show title, creators and year. A paper with several PDF attachments offers a choice by filename. Indicate papers already linked. Link each attachment at most once per space.
- Selecting a reference makes its details, Zotero child notes and highlights available to the app. A linked PDF opens on demand. A paper without a PDF can still have an editable reference. Offer **Attach PDF** when permitted.
- Deal with an empty library, no matches, missing permission and a file unavailable on this device. A linked or WebDAV file outside Zotero Storage requires desktop access. Keep the saved research readable.

### 3. Add a PDF

- With Zotero enabled, choosing or dropping files shows **Keep local** and **Save to Zotero** before sending any bytes. Include file name, destination, optional parent reference and duplicate information. Allow choosing an existing paper or creating one.
- Show a progress state per file. Complete the link only after Zotero confirms the file. On quota, interruption or permission failure keep the selection and offer retry. Reuse an existing upload when retrying the same file.
- Never transfer older local files automatically. Keep originals untouched. A local search index and cover preview may be rebuilt after opening.

### 4. Read, mark and edit

- Preserve the existing reader. A short status identifies where edits go. Display native highlights, underlines, colours, annotations and tags. Strikethrough stays in the app. Images and ink require their own reader tools. Respect read-only and externally embedded marks.
- Distinguish an annotation comment, a Zotero child note, and private Writer notes. Editing the first two changes Zotero. Private notes stay with the app.
- **Edit reference** supports title, date, structured creators, publication, volume, issue, pages, publisher, identifiers, URL, tags and collection membership. Show multiple Zotero collections independently of the local shelf. Editing a shared reference affects its other links.
- A confirmed delete of one synced annotation or child note removes it from Zotero. Name the affected entry, include Cancel and offer recovery for 30 days. A deleted item can be recreated as a new entry. Keep the former version in recovery while its replacement is pending.

### 5. Pending changes and conflicts

- Save edits on the originating device. Show pending when offline and retry when connectivity returns. A failure keeps the draft. Separate temporary network, quota, account and authorisation problems from a missing file.
- Merge edits to unrelated fields automatically. For a conflicting field, show both values with their source and offer **Keep mine** or **Use Zotero**. If the remote item was removed, offer **Save as new** or **Keep archived**. Never silently resurrect a deleted original.
- The paper stays usable while choices are outstanding. In Writer, receiving another device's saved research never sends a second Zotero edit.

### 6. Remove and recover

| Event | Visible result | Recovery |
| --- | --- | --- |
| Remove linked paper | “Removed from this space. The PDF is still in Zotero.” | Undo, Recently removed, or relink from saved research |
| Remove local PDF | Moves the app copy and marks to Recently removed | Undo or Put back within 7, 30 or 90 days |
| Zotero parent or file removed | “PDF unavailable. Your saved highlights and notes are here.” | Relink a matching PDF or keep research only |
| Disconnect | Stop all requests and retain links, edits and research | Reconnect the same account or explicitly download local copies before disconnecting |

Undo lasts ten seconds and pauses on focus or hover. The default removal period is 30 days. After that period, a linked paper’s saved research stays accessible in Highlights. A local copy can be deleted for good. Confirm permanent removal, describe what will go, and offer an export. Neither removal action may delete a Zotero attachment.

### 7. States to supply

For each flow include the starting, busy, empty, successful, denied, offline and recoverable failure states where applicable. Include a long reference, a paper with two attachments, a missing source with saved work, an unresolved change and an account switch. Specify where focus moves after each action. Provide a keyboard alternative to drag or touch, explicit text alongside colour, screen-reader status announcements, reduced motion and both high-contrast themes. Use the existing four themes and 44 px touch targets.

## Acceptance walkthrough

Link one paper in two spaces. Highlight a sentence in the first. Change its comment in Zotero and check it in both spaces. Unlink it in one space and verify the source and second space are intact. Remove the attachment in Zotero. The original quotation, notes and citation remain readable. Disconnect, reconnect and relink the same file. Verify that no duplicate marks or stored PDFs were created.
