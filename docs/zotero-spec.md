# Zotero spec

How the standalone PDF app works with [Zotero](https://www.zotero.org), flow by flow. It adds to the [functional spec](./functional-spec.md). Looks are in the [design guide](./design-guide.md).

- **Covers:** the PDF app on its own, on computers, tablets and phones.
- **Leaves out:** Zotero inside Writer. Writer has spaces, this app has one library, so words such as "Removed from this space" become "Removed from this library".
- **Design reference** from 23 December 2026. These screens provide visual guidance. The shared implementation and sign-in requirements are described in [Zotero setup](https://github.com/DopaMindLabs/writer-pdf/blob/feat/zotero-integration/docs/zotero-setup.md), on the branch `feat/zotero-integration`.
- **Screen names** are links. In Storybook they open the screen. On GitHub they open its HTML.
- **Proposed** marks anything the screens don't settle.

## 1. The promise

Zotero is optional. With it off, the app is the same as before, and works offline.

1. **Zotero keeps the paper. This app keeps your work on it.** Nothing here can delete a PDF from Zotero.
2. **Saved here first, sent second.** Every mark and edit is on the device before anything goes to Zotero, so a lost connection loses nothing.
3. **Say where a change goes.** One short line under the title says it, all the time.
4. **Never guess between two versions.** If both sides changed the same thing, keep both and ask.
5. **One account at a time.** What waits for one account is never sent to another.
6. **Never ask for a Zotero password.** People sign in on zotero.org, in their own browser.

## 2. Open decisions

| # | Question | Proposal |
| --- | --- | --- |
| 1 | The code people bring back from the browser. [Zotero's guide](https://www.zotero.org/support/dev/web_api/v3/oauth) sends people back to a web address and says nothing about a code to copy | Built on `feat/zotero-integration` as a small page of our own that shows the code. The sign-in runs out after 10 minutes. It is the app's first server, and needs a client registered with Zotero. Check it with a real account before release |
| 2 | Zotero has eight highlight colours, this app has five names | Match five and keep the other three as they are. The table is in 6.2 |
| 3 | Marks on a paper that Zotero only lets the app read | They stay in this app and are never sent later by surprise. If editing is allowed later, ask once whether to send them |
| 4 | Group libraries, which Zotero users share with others | Leave out for now. My Library only |
| 5 | Does a Zotero PDF stay on the device once it has been opened? The screens say yes. The first working app fetches it each time, so it can't be read offline | Keep a copy, leave it out of backups, and show how much space it takes. Reading offline is the promise in section 1 |
| 6 | Moving a PDF that is already here into Zotero | Not by itself, ever. Add Save to Zotero to the menu of one PDF. Not drawn yet |

### Needs drawing first

- Save to Zotero in the menu of a PDF that is only in this app.
- Tablet: edit a reference, saving, and the short questions. Until then, use the computer's window with 44 px controls.
- Phone: search and filter as a sheet, notes from Zotero, and finding the PDF again.

## 3. Connecting

Screens: [Not connected](./screens/zotero-not-connected.html), [Phone](./screens/phone-zotero-not-connected.html)

Zotero is the last page in Settings. Before connecting, it says what the app reads and what it shares. There are two ways in:

| | Zotero account | Zotero Desktop |
| --- | --- | --- |
| Where | Every device | Only the installed app, on a computer that also has Zotero |
| Needs | The internet | Zotero open on the same computer |
| Files | Those stored with Zotero | Also linked files and those in **WebDAV** (Web Distributed Authoring and Versioning) storage |
| Editing | If allowed on zotero.org | Zotero 10 or later |

A web page, a tablet and a phone don't show Zotero Desktop at all.

### 3.1 Zotero account

Screens: [Step by step](./screens/connecting-step-by-step.html), [When it doesn't work](./screens/when-connecting-doesnt-work.html), [Phone](./screens/phone-bring-back-the-code.html)

1. Connect with Zotero opens the official page in the person's own browser. Never show that page inside the app.
2. The app waits, with a place for the code. Paste is a button. Open the page again covers a closed tab.
3. Finish is off until there is a code. Spaces and small letters don't matter.
4. The app checks the code, then says who it is connected to and what it may do. No paper is added by itself.

| Problem | What happens |
| --- | --- |
| Code has run out | Says so. Get a new code |
| Code is not complete | Says so under the field. What was typed stays |
| Zotero said no | Nothing is connected. Try again, or Ask to read only |
| Offline | Says that connecting needs the internet once. Try again |
| Cancel | Closes, forgets the code and changes nothing |

Leaving the app to use the browser must not lose the waiting window, on a phone too.

### 3.2 Zotero Desktop

Screens: [Use Zotero Desktop](./screens/use-zotero-desktop.html), [When it isn't ready](./screens/zotero-desktop-when-it-isnt-ready.html)

- A list of what is ready and what is still to do. Check again looks once more and moves nothing else.
- The setting in Zotero is under Settings, Advanced: "Allow other applications on this computer to communicate with Zotero".
- Allow editing makes Zotero ask its own question. **Always Allow** lets the app ask once. **Allow** is good for one change only, so the app says which to choose. **Deny** leaves the app reading.
- Later connects for reading only. Ask to edit in Settings brings the question back.

| Problem | What happens |
| --- | --- |
| Zotero isn't open | Open Zotero, or Cancel |
| Zotero is older than 10 | Read only, or Get version 10 |
| Zotero said no | Read only, or Ask again |

### 3.3 Connected

Screens: [Connected](./screens/zotero-connected.html), [Through Zotero Desktop, read only](./screens/zotero-desktop-read-only.html), [Tablet](./screens/tablet-zotero-connected.html), [Phone](./screens/phone-zotero-connected.html)

- Shows the library and account, how it is connected, what the app may do, how many changes wait, and the last sync. Sync now does it at once.
- Change opens the access page on zotero.org. Zotero, not this app, holds that choice.
- **Proposed:** sync when the app opens, when it comes back to the front, when the internet returns, and five seconds after an edit. Never while someone is dragging or typing.

### 3.4 Another account

Screens: [A different account](./screens/a-different-account.html)

- If the account is not the one from before, say so before doing anything. Name both, and say how many changes wait.
- Use the new one, and the old account's changes stay here, listed under its name. They go out only when that same account connects again.
- Papers from the old account stay, with their highlights and notes. Edits to them join the old account's list.
- Compare the account's number, not its name, since names can change.

## 4. Choosing papers

Screens: [Choose from Zotero](./screens/choose-from-zotero.html), [Search and filter](./screens/search-and-filter-zotero.html), [Two PDFs](./screens/two-pdfs-choose-one.html), [Tablet](./screens/tablet-choose-from-zotero.html), [Phone](./screens/phone-choose-from-zotero.html), [Phone, two PDFs](./screens/phone-two-pdfs-choose-one.html), [High contrast](./screens/choose-from-zotero-high-contrast-dark.html)

- Zotero is in the library's side list, under Highlights, once connected. On a phone it is behind the folder button.
- A row has the title, people, year, and what there is to open: 1 PDF, 2 PDFs, No PDF, or On another computer. A long title stops after two lines and is read out in full.
- Search looks at titles, people and years. The list can show one collection, and all papers or only those not added yet. It comes in pages, of ten on a computer and seven on a tablet or phone.
- Add puts the paper in this library and marks the row In your library. It gives a link and the details. The PDF comes when it is first opened, and stays on the device after that.
- With more than one PDF, the app asks which, by file name, pages and size.
- One PDF in Zotero can be here once. If it is here already, In your library opens it. A paper with two PDFs can be here twice, once for each file.
- A new Zotero paper has a plain cover with its title. The real cover and the words for search are made after its PDF is first opened. **Proposed.**
- Collections and tags from Zotero are kept apart from this app's own. Neither changes the other.

### 4.1 No PDF, or one that can't open

Screens: [A paper with no PDF](./screens/a-paper-with-no-pdf.html), [When a PDF can't open](./screens/when-a-zotero-pdf-cant-open.html)

- A paper without a PDF still opens. Its reference can be edited and its Zotero notes read. Attach a PDF adds one (section 5).

| Problem | What happens |
| --- | --- |
| Zotero holds only a link to a file elsewhere | Says which file. Choose the file, or open it with Zotero Desktop on that computer |
| The file is in WebDAV storage | Use Zotero Desktop |
| Not on this device yet, and offline | Try again. Once opened here, it opens offline |
| The app may not read files | Change access |
| Over 100 MB | **Proposed:** the same message as in Add PDF |

Every one of these also offers See saved highlights when there are any.

### 4.2 Busy, empty and offline

Screens: [Getting papers](./screens/getting-papers-from-zotero.html), [Offline](./screens/zotero-offline.html), [Empty](./screens/zotero-is-empty.html), [Nothing matches](./screens/nothing-in-zotero-matches.html)

- Papers show as they arrive, with a count and Stop. What has arrived can be used straight away.
- Offline, the last list stays, with its date. Papers already here open. The others say Needs the internet.
- Nothing matches offers the nearest word and Search all collections.

## 5. Adding a PDF

Screens: [Choose where](./screens/add-a-pdf-choose-where.html), [Several](./screens/add-several-pdfs-choose-where.html), [Choose the paper](./screens/choose-the-paper-it-belongs-to.html), [Tablet](./screens/tablet-choose-where-to-keep-a-pdf.html), [Phone](./screens/phone-choose-where-to-keep-a-pdf.html)

- When Zotero is connected, Add PDF asks where to keep it, before a single byte is sent. **Keep local** stays in this app. **Save to Zotero** names the account and library. The last choice is remembered. **Proposed:** the very first time, Keep local is chosen.
- Save to Zotero also asks what the PDF belongs to: a paper that looks like a match, another paper, or a new reference made from the file.
- Add several sets one place for all, and shows the paper for each file. A file can be left out.
- A file Zotero already has is linked, not sent again. The row says so.
- Files already in this app are never sent by themselves, whatever is chosen here.
- The original file is only read, never changed.

### 5.1 Saving

Screens: [Saving](./screens/saving-to-zotero.html), [When it stops](./screens/when-saving-to-zotero-stops.html), [Phone](./screens/phone-saving-to-zotero-one-stopped.html), [Saved](./screens/library-with-zotero-papers.html)

- Each file has its own progress and its own Stop. The rest carry on.
- A file says Saved only when Zotero has confirmed it. Until then it is kept here, marked as waiting, and can be read and marked.
- Carry on in the background closes the window. A short message says when each PDF is saved.
- A failure never clears the list. Each file keeps its choices and says what went wrong.

| Problem | What the row offers |
| --- | --- |
| The connection dropped | Try again |
| Zotero storage is full | Keep local, or Try again. Says how much is needed |
| This app may not add files | Keep local, or Change access |
| The paper was changed in Zotero meanwhile | **Proposed:** get the new version, then try again by itself |

## 6. Reading, marking and editing

### 6.1 Where a change goes

Screens: [Reading](./screens/reading-a-zotero-paper.html), [Phone](./screens/phone-reading-a-zotero-paper.html), [Read only](./screens/a-zotero-paper-you-can-only-read.html), [What the status says](./screens/what-the-zotero-status-says.html)

One line under the title, with an icon and words. Pressing it says more and offers the next step.

| Says | Means |
| --- | --- |
| Saves to Zotero | Everything is sent |
| Sending to Zotero | Changes are on their way. Shows only if it takes over two seconds. **Proposed** |
| 3 waiting for Zotero | Saved here, not sent yet |
| Needs a choice | Two versions differ (section 7) |
| Zotero is closed | Zotero Desktop is not open. Changes wait |
| Read only in Zotero | New marks stay in this app |
| PDF unavailable | Highlights and notes are here, the file isn't (section 8) |

A PDF that is only in this app has no line at all.

### 6.2 What goes to Zotero

| Here | In Zotero |
| --- | --- |
| Highlight, underline | The same kind, with its colour, words, page, comment and tags |
| Box a figure | A picture annotation. Changed with the Box tool only |
| Pen mark | An ink annotation. Changed with the Pen and Eraser only |
| Strike through | Stays here. Zotero has no such mark. The list says Only in this app |
| Comment | The comment on that highlight |
| Zotero note | A note under the paper |
| Private note | Stays here |
| Place, status, bookmarks, focus, this app's collections and tags | Stay here |

- Marks that are part of the PDF file itself show, but can't be changed. The same goes for text boxes made in Zotero. **Proposed.**
- Undo works on Zotero papers too. If the change was already sent, Undo sends the opposite change.

**Colours. Proposed.** Zotero's values come from its reader, so check them when building.

| Here | In Zotero | Zotero's value |
| --- | --- | --- |
| Key idea | Yellow | `#ffd400` |
| Method | Blue | `#2ea8e5` |
| Evidence | Green | `#5fb236` |
| Question | Magenta | `#e56eee` |
| To cite | Purple | `#a28ae5` |
| Shown as Red, Orange, Grey | Red, orange, grey | `#ff6666`, `#f19837`, `#aaaaaa` |

- Only the colour is sent. The names people give their colours stay here.
- A highlight that isn't one of the five keeps its own colour and Zotero's name for it. The app never recolours it.
- On screen, each uses this app's paler shade, so the words stay easy to read.

### 6.3 Comments and notes

Screens: [Comment or private note](./screens/a-comment-or-a-private-note.html), [Phone](./screens/phone-a-comment-or-a-private-note.html), [Listed](./screens/highlights-and-notes-with-zotero.html), [Zotero note](./screens/a-zotero-note.html), [Tablet](./screens/tablet-highlights-and-notes-with-zotero.html), [Phone, listed](./screens/phone-highlights-and-notes-with-zotero.html), [High contrast](./screens/highlights-and-notes-high-contrast-light.html)

Three kinds, always named:

| Kind | Belongs to | Who sees it |
| --- | --- | --- |
| Comment in Zotero | One highlight | Everyone who opens the paper in Zotero |
| Zotero note | The paper | The same |
| Private note | A highlight or the paper | Only this app |

- The note card has two fields, Comment in Zotero and Private note. Either can be empty.
- The list can show All, Marks, Zotero notes or Private.
- If saving fails, the words stay in the field. Never clear a draft that hasn't been kept.
- A Zotero note can hold bold, italic, lists, links and headings. Anything the app can't show is kept as it was when the note is saved. If it can't be kept, the note opens for reading only. **Proposed.**

### 6.4 Editing a reference

Screens: [Edit reference](./screens/edit-reference.html), [Phone](./screens/phone-edit-reference.html)

- Holds title, kind, date, people, journal, volume, issue, pages, publisher, **DOI** (Digital Object Identifier), **ISSN** (International Standard Serial Number), web address, tags and Zotero collections. The kind decides which fields show, as in Zotero.
- Each person has a role, a first name and a last name. One field for both suits an organisation. Rows can be moved by dragging, or with arrow keys on the handle.
- A paper can be in several Zotero collections. The collection in this app is a separate choice and is never sent.
- Save sends only the fields that changed. The window says that changes show everywhere the paper is used.

### 6.5 Deleting, and bringing back

Screens: [Delete a highlight or note](./screens/delete-a-highlight-or-note.html), [Phone](./screens/phone-delete-a-highlight.html), [Deleted ones](./screens/deleted-highlights-and-notes.html)

- Deleting something that is in Zotero asks first, and shows the words that will go. Cancel is always there. A mark that is only here goes at once, with Undo.
- Deleted highlights and notes stay in Recently removed for 30 days.
- Zotero can't restore the old one, so bringing it back adds a new one with the same words, colour and comment. The window says so.
- The old version stays in the list until Zotero has confirmed the new one: Adding to Zotero as new, or Not added yet.

## 7. Changes that wait

Screens: [Waiting, offline](./screens/changes-waiting-offline.html), [Everything waiting](./screens/everything-waiting-for-zotero.html), [Nothing waiting](./screens/nothing-waiting.html), [Phone](./screens/phone-waiting-for-zotero.html), [High contrast](./screens/waiting-for-zotero-high-contrast-dark.html)

- Waiting for Zotero is in the side list only while something waits. What needs a choice comes first, then what needs something fixed, then what sends by itself.
- Several changes to the same thing become one. Something made and deleted before it was sent is never sent.

| Why it waits | What the app does | What the person can do |
| --- | --- | --- |
| Offline, or Zotero is closed | Sends by itself later | Try now |
| Zotero is busy | Waits as long as Zotero asks | Nothing |
| Storage is full | Stops that file, sends the rest | Keep local, Try again |
| May not edit | Stops edits, keeps reading | Change access |
| Access was taken back on zotero.org | Stops everything | Connect again |
| Another account | Keeps them apart | Connect it |
| The file is missing | Sends details and notes, not the file | Find the PDF again |
| Both sides changed it | Keeps both | Choose |

### 7.1 Two versions

Screens: [Choose one](./screens/two-versions-choose-one.html), [Tablet](./screens/tablet-two-versions-choose-one.html), [Phone](./screens/phone-two-versions-choose-one.html), [High contrast](./screens/two-versions-high-contrast-light.html), [Deleted in Zotero, changed here](./screens/deleted-in-zotero-changed-here.html)

- Changes to different fields are joined without asking. A new tag here and a new year there both stay.
- The same field changed on both sides shows both, with where and when each was changed. Words that differ are underlined. Keep mine, or Use Zotero.
- One question at a time, with "1 of 2". Decide later closes it. The paper can still be read and marked.
- Deleted in Zotero but changed here: **Save as new** adds a new one to Zotero. **Keep archived** keeps it here and never sends it. The app never puts a deleted thing back by itself.
- Deleted in Zotero and not changed here: it goes from the page, and can be brought back for 30 days. **Proposed.**

## 8. Removing and getting back

### 8.1 A Zotero paper

Screens: [Menu](./screens/menu-of-a-zotero-paper.html), [Removed](./screens/zotero-paper-removed-with-undo.html), [Recently removed](./screens/removed-papers-zotero-and-local.html), [Its highlights](./screens/highlights-of-a-paper-you-removed.html), [Phone, removed](./screens/phone-zotero-paper-removed.html), [Phone, recently removed](./screens/phone-removed-papers.html)

- Remove from this library never asks. The message says "Removed from this library. The PDF is still in Zotero." with Undo.
- Undo stays for ten seconds. The time stops while the message is pointed at or has keyboard focus.
- The paper sits in Recently removed for 7, 30 or 90 days, as set in Library and backup. Link again brings it back with everything.
- After that, the paper leaves the list. Its highlights and notes stay in Highlights, marked "Not in your library, still in Zotero", with Link again.
- A PDF that is only here behaves as in 6.5 of the functional spec: Put back until its days run out, then it is gone.

### 8.2 Deleting saved work

Screens: [Delete for good](./screens/delete-saved-work-for-good.html)

- Always asks, names what goes and what stays, and offers Export first.
- For a Zotero paper it deletes what this app holds. The PDF and Zotero notes stay in Zotero.
- No button in this app deletes a PDF from Zotero.

### 8.3 The PDF is gone from Zotero

Screens: [Saved work kept](./screens/pdf-gone-saved-work-kept.html), [Tablet](./screens/tablet-pdf-gone-saved-work-kept.html), [Phone](./screens/phone-pdf-gone-saved-work-kept.html), [High contrast](./screens/phone-pdf-gone-high-contrast-dark.html), [Find the PDF again](./screens/find-the-pdf-again.html)

- The paper opens on its highlights, notes and reference. All of them can be read, copied and exported.
- **Find the PDF again** compares a file with the saved highlights before linking it. Nothing is sent while it looks.

| The file | What happens |
| --- | --- |
| Is the same | Links it. No highlight and no PDF is stored twice |
| Is another version | Says how many highlights line up. The others stay in the list without a place on the page |
| Looks like a different paper | Says so. Linking it is still possible |

- **Keep highlights only** stops asking for the file.
- If the app still holds its own copy of the PDF, keep showing it, and say that Zotero no longer has it. **Proposed.**

### 8.4 Disconnecting

Screens: [Disconnect](./screens/disconnect-from-zotero.html), [Disconnected](./screens/disconnected-work-kept.html), [Phone](./screens/phone-disconnect.html)

- Disconnect stops every request at once and forgets the key. Papers, highlights and notes stay.
- Save the PDFs here first gets those not on the device yet, and shows how much space they need. If one fails, nothing is disconnected until the person says so.
- Changes that wait are kept for that account.
- Connect again with the same account carries on where it stopped. Nothing is doubled.

## 9. Keyboard, focus and screen readers

### 9.1 Where focus goes

| After | Focus goes to |
| --- | --- |
| Opening any window or sheet | Its title. Then Tab goes through it in order and stays inside |
| Closing it with Escape, Close or Cancel | The button that opened it |
| Coming back from the browser | The code field |
| A wrong or old code | The message, then Tab to the field or Get a new code |
| Connected | The title "Connected to…" |
| Check again | The first thing still to do, or Done when all is ready |
| Add in the list of papers | Stays on that row, now In your library |
| Next or Previous papers | The first paper on the new page |
| Choosing a collection, or clearing the search | The list button, or the search field |
| Save to Zotero | The title of the Saving window |
| One file fails | Stays put. The failure is read out |
| Try again on one file | Stays on that row |
| Saving a comment | The highlight on the page, or its row if it was opened from the list |
| Cancel in a comment | The same |
| Taking a person, tag or collection off | The next one, or the previous, or Add if none is left |
| Moving a person | Stays on the handle |
| Deleting a highlight or note | The next row in the list, or the page if it was deleted there |
| Bringing one back | The next row, or the title of the list when it is empty |
| Keep mine, Use Zotero, Save as new, Keep archived | The next question's title. After the last, the status line |
| Remove from this library | The next cover. Undo is one Tab away, and ⌘Z or Ctrl Z works too |
| Undo | The cover that came back |
| Undo runs out | Stays where it is. If it was on Undo, the library's title |
| Link again, Put back | The next row, or the title of the list when it is empty |
| Delete for good | The same |
| Link it | The page, at the first highlight |
| Keep highlights only | The title of the paper |
| Disconnect | The title of the Zotero page in Settings |

A question that deletes something never starts on Delete. Enter does nothing until a button has focus.

### 9.2 What is read out

| When | Said | How |
| --- | --- | --- |
| The status line changes | Its words | When the reader pauses |
| Papers arrive | "120 of 214", at most every five seconds | When the reader pauses |
| Search or filter | "3 papers" | When the reader pauses |
| A file is sending | At a quarter, half and three quarters | When the reader pauses |
| A file is saved, a change is sent | "Saved in Zotero" | When the reader pauses |
| Something fails | The whole message | At once |
| Removed | The message, and that Undo is there | When the reader pauses |

Offline and online changes are said once, not each time the app tries.

### 9.3 Other ways, colour and movement

- Everything that can be dragged also has arrow keys, or a button: people in a reference, files onto the library, corners of a box.
- Every status has an icon and words. Colour only repeats them. In both high-contrast themes the status colours are plain black or white.
- Touch targets are 44 px on tablets and phones.
- With less movement on, the progress line jumps instead of sliding, and messages appear without moving.
- All four themes use the same layout.

## 10. For whoever builds it

- **Same paper, same mark.** Know a PDF by its library and attachment key, and a mark by its annotation key. This is what stops doubles after connecting again or changing from an account to Zotero Desktop.
- **The key is as good as a password.** Keep it in the device's secure store, or in browser storage on the web. Never put it in a backup, an export, a log or an address.
- **Ask for the least:** one library, notes, and editing only if chosen. No groups.
- **Security settings.** The desktop app and the web page block every outside address today. Add only Zotero's own, plus this computer's own address for Zotero Desktop.
- **Notes and details from Zotero are untrusted.** Notes are HTML. Clean them before showing, and show names and titles as plain text. A web address opens only if it starts with http or https.
- **Versions.** Send the version last seen with every change. If Zotero says it has moved on, get the new one and compare (section 7). Zotero Desktop counts versions separately from the account, so never mix the two.
- **Zotero Desktop:** port 23119, on this computer only. Reading needs no permission. Editing starts at version 10. The app must notice when Zotero restarts as a different one.
- **Being asked to slow down.** Follow the waiting time Zotero gives.
- **Sending files.** Ask Zotero whether it has the file first. Full storage, no permission and a dropped line are different answers, so keep them apart.

Sources, read on 23 December 2026: [local connection](https://www.zotero.org/support/dev/web_api/v3/local_api), [signing in](https://www.zotero.org/support/dev/web_api/v3/oauth), [sending files](https://www.zotero.org/support/dev/web_api/v3/file_upload), [Zotero 10](https://www.zotero.org/support/dev/zotero_10_for_developers), [Zotero's reader](https://www.zotero.org/support/pdf_reader).

## 11. When it is done

One walk through the whole thing, with a test account:

1. Connect, choose a paper with two PDFs, add one and highlight a sentence.
2. See the highlight in Zotero. Change its comment there. See the change here.
3. Go offline, mark something else, and see it wait. Go online and see it sent.
4. Change the title on both sides. Choose one.
5. Remove the paper here. Check that Zotero still has the PDF, then link it again.
6. Delete the PDF in Zotero. The quotation, notes and citation can still be read here.
7. Disconnect. Everything is still here. Connect the same account again.
8. Find the same PDF again. No mark and no PDF is there twice.
9. Connect a different account. Check that nothing from the first one is sent.

Do it on a computer, a tablet and a phone, with a keyboard only, with a screen reader, and in all four themes. Using one paper in two spaces belongs to Writer, so test that there.
