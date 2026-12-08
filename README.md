# ICOR Connect

**Beta.** ICOR for Life 3.0 is in beta: it shows how the ICOR methodology works in Obsidian, and it will change as we learn. An update can bring breaking changes; before a breaking update touches your notes, ICOR for Life tells you what changes, makes a backup and waits for your OK.

**Works best with the ICOR for Life folder.** ICOR Connect is part of the ICOR for Life suite, and it is built for the free ICOR for Life folder: the scaffold with the folders, the schema, the templates and the AI instructions the plugins share. Get it at [myicor.com/obsidian](https://myicor.com/obsidian). In a vault without that folder, some features won't find what they expect, and things may not work as this README describes.

**Your myICOR membership, next to your notes.**

Connect once and your ICOR Journey, your Growth Assignments, your courses and
the Inner Circle knowledge base sit inside your vault instead of behind a
browser tab.

Part of the [ICOR for Life](https://myicor.com/obsidian) suite. Needs a myICOR account.

## What it is for

The method and the notes belong together. When the course is in one window
and your vault is in another, you learn a thing in the first and then have to
carry it by hand into the second.

With this, the lesson and the note you are writing about it are in the same
place. Search the knowledge base without leaving what you are working on. See
where you actually are on the Journey without opening a browser.

## Getting started

1. Enable the plugin on desktop.
2. Click the **myICOR** button at the bottom of the file explorer and connect
   your account. The dot next to the button shows the connection state.

That is the setup. Your dashboard opens from the same button, or from the
gauge icon in the ribbon on the left (move or hide it in Settings,
Appearance, Ribbon menu).

Connect makes no notes or canvases of its own: a quick note is ICOR
Scratchpad's (or Obsidian's Unique note), a new canvas ICOR Canvases' (or
Obsidian's Create new canvas), and Collapse all folders ICOR Interface's (or
the file explorer's own button).

## What you get

**Your myICOR Home, inside the vault.** The Home of app.myicor.com: where you
left off, the newest videos, articles and podcasts from Tom and Paco, and one
card for each part of the roadmap (ICOR Kickstart, ICOR Journey, ICOR Teams,
ICOR AI, ICOR Coaching and ICOR Build) with your progress where myICOR can
share it. Your mentions, events and the week's poll open on app.myicor.com.

**Knowledge-base search.** The Inner Circle library, searchable from inside
the vault.

**Your reflections as notes.** They sync into your vault as ordinary notes
that you own, in `04 Notes/ICOR Journey Notes`.

**A dashboard for every folder.** Hover a folder and click the gauge. Each
dashboard counts what is in the folder, computed live from the vault, and
opens with your folders grouped by ICOR stage: Input (`00 Inbox`,
`01 Daily Notes`, `02 Journal`), Control (`03 My Life`, `04 Notes`, `05 Contacts`,
`06 Sources`, `10 Files`, `11 Databases`), Output (`07 Planner`,
`08 Workbench`) and Refine (`09 AI`), by the names your schema gives them (the
daily notes where Obsidian's Daily notes setting says). The stages and their
colours come from your schema (`_System/schema.json`), and each note in a list shows a dot in
its type's colour: goals and projects purple, habits pink, journal entries
blue.

**Courses and lessons**, reachable without a browser tab.

Colours follow the INKLINE theme, so light and dark both look right.

## Connecting

Open Connect's settings and press **Connect to myICOR** under "Start here".
Your browser opens so you can sign in; once you are back, the block says who
is connected and when your reflections last synced. **What syncs** lists what
Connect brings into the vault, and **Disconnect** (quiet, at the foot of the
block) asks before it forgets the keys.

## Where your keys live

One setting decides whether the connection stays on this device or follows
the vault to every device you sync. It is one setting for every ICOR plugin
(Connect, Planner and the others read the same choice), shown in each plugin's
settings under Advanced. When it changes, Connect moves its own keys to the
new place, the copy first, so nothing is lost on the way.

If you choose the file, it is `.icor-for-life/.env`, in the vault's hidden
system folder, the same file ICOR Planner and ICOR Agents use. Obsidian's
file list does not show that folder. A vault that still keeps the file in its
old place stays connected: Connect reads it there, and offers once to copy it
to the new place. The old file stays until you remove it.

## What it touches

- **Talks to app.myicor.com** to fetch your own membership data. That is the
  point of the plugin, and it is the only place it connects to.
- **Opens your browser to sign in, on the desktop.** On a Mac it runs the
  system's own `open` command (`/usr/bin/open`, through Node's
  `child_process`) with the myICOR sign-in page's address as its one
  argument, never through a shell, because Electron's own way of opening a
  browser there can bring the browser forward without the page. Elsewhere it
  asks Electron to open the page. It runs no other program.
- **Listens on your own computer while you sign in.** A small local server on
  `127.0.0.1` waits for the browser to hand back the sign-in and closes when
  the sign-in is done (after five minutes at most). Nothing outside your
  computer can reach it.
- **Writes your reflections into your vault** as notes you own, in
  `04 Notes/ICOR Journey Notes`. Nothing else.
- **Stores your connection keys** where the setting above says.
- **Keeps a short summary of your journey** (your stage, the lesson up next
  and your growth assignment, with their links) in its settings, so ICOR
  Focus can show it after a restart. Disconnecting removes it.
- **Adds myICOR to `.mcp.json`** at the top of your vault when you connect
  your AI, so the AI in this vault can search myICOR too. Your
  other servers in that file stay as they are; a file that is not valid JSON
  is left alone and Connect says so.
- **Lists its settings file in `.gitignore`** at the top of your vault (and
  the env file, while your keys live there), creating `.gitignore` if the
  vault has none, so a vault kept in git never carries a key.

## Good to know

- **Connect on desktop first.** Mobile uses the connection you made there.
- **A myICOR account is required.** Without one the plugin has nothing to
  show.
- **One way to read the vault.** Connect reads your schema, folders, colours
  and daily notes folder through the ICOR kit, the same small piece every ICOR
  for Life plugin carries a copy of (it sits inside `main.js`, between
  `ICOR kit: BEGIN` and `ICOR kit: END`). It needs no other plugin.
- **Your journey on ICOR Focus's front page.** Other plugins can ask Connect
  for your ICOR Journey (your stage, the lesson up next, your growth
  assignment) and open the myICOR dashboard. Connect answers from what it
  already has from its last visit to app.myicor.com and never goes online
  just for that; signed out, it has nothing to tell.
- **Beta.** In daily use in a real vault, and you will find rough edges. If
  something looks off, open an issue.

## Support

What myICOR supports: the plugin as published in a tagged release, on the
current version, installed from that release. Bugs go to this repo's issues,
security reports to the process in `SECURITY.md`.

What the community maintains: anything marked community-maintained, including
community source adapters. We review it before it is merged. We do not support
it, we cannot promise it keeps working, and it can be disabled or removed in
any release.

What is yours: your own changes, your fork, your local patch. Please reproduce
the problem on a clean install of the current release before reporting it.

## Part of the ICOR for Life suite

ICOR Connect is one of the plugins of [ICOR for Life](https://myicor.com/obsidian): your life and work in Obsidian as plain markdown, organised by ICOR (Input, Control, Output, Refine). Each plugin works on its own. Together they work best, because they share one structure for your notes, one look and one place for your AI.

- [ICOR Objects](https://github.com/myICOR/icor-for-life-objects): your notes as connected objects, each of the right type in its folder.
- [ICOR Journal](https://github.com/myICOR/icor-for-life-journal): your journal entries as a calm journal you can browse.
- [ICOR Planner](https://community.obsidian.md/plugins/icor-for-life-planner): your week on one board, with tasks, starred email and calendars.
- [ICOR Agents](https://community.obsidian.md/plugins/icor-for-life-chat): a chat panel and bots that work from your vault.
- **ICOR Connect** (this plugin): your myICOR membership inside your vault.
- [ICOR Canvases](https://community.obsidian.md/plugins/icor-for-life-canvases): ink, nested canvases, and where every note sits on them.
- [ICOR Focus](https://community.obsidian.md/plugins/icor-for-life-focus): a map of where your attention goes.
- [ICOR Outliner](https://community.obsidian.md/plugins/icor-for-life-outliner): lists that behave like an outline.
- [ICOR PDF Annotation](https://community.obsidian.md/plugins/icor-for-life-pdf-annotation): highlights on a PDF as notes in your vault.
- [ICOR Scratchpad](https://community.obsidian.md/plugins/icor-for-life-scratchpad): a floating scratchpad behind a shortcut you pick.
- [ICOR SQLite Viewer](https://github.com/myICOR/icor-for-life-sqlite-viewer): the SQLite databases in your vault, read-only, with dashboards.
- [ICOR Terminal](https://community.obsidian.md/plugins/icor-for-life-terminal): a real terminal inside your vault.
- [ICOR Interface](https://community.obsidian.md/plugins/icor-for-life-interface): the vault's look in one place, drawn by the INKLINE theme.

They are made for the ICOR for Life vault, which sets up the folders, the note types and the AI they share. Get it, and learn the ICOR way, at [myicor.com/obsidian](https://myicor.com/obsidian).

## Licence

Source available, not open source: this plugin is under the [PolyForm Shield License 1.0.0](LICENSE), held by Paperless Movement, S.L. (myICOR).

In plain words:

- **Use it for anything**: privately, at work, in your business, free of charge.
- **Change it** for your own use, and share your changes with the people you help.
- **Don't build a competing product or service on it**: no plugin, app, suite, course or coaching service, free or paid, that does what ICOR for Life or myICOR does. Coaching and setting up ICOR for Life for others is part of the myICOR membership.

Versions released before 0.19.1 stay under the MIT License, as they were published.
Releases before 0.16.0 stay under the ICOR for Life Source-Available License (Code) v1.0 they were published with.
Changes contributed from outside before 0.19.1 keep their MIT notice; see `NOTICE-mit.md`.

The licence covers the code only. "ICOR", "ICOR for Life", "myICOR" and
"Paperless Movement" are trademarks of Paperless Movement, S.L.; a fork needs
its own plugin id and name. See `TRADEMARK.md`.

Contributions are welcome as pull requests under the same terms as the
project, the PolyForm Shield License 1.0.0, with a DCO sign-off on every
commit. See `CONTRIBUTING.md`.

Bundled third-party components keep their own licences; see
`THIRD-PARTY-NOTICES.md`.
