# Archive Notes

An Obsidian plugin that archives a note in one command:

1. Copies the note's contents to a new note named `Archive {month}.{date}.{year} - {original note name}` inside your archive folder.
2. Blanks the original note.
3. Moves the blanked original into your blank-notes folder.

## Usage

Open the command palette (`Cmd/Ctrl+P`) and run **Archive current note**. The command is available whenever a file is open.

For example, running the command on a note called `Meeting notes.md` on August 28, 2026 creates `Archive 8.28.2026 - Meeting notes.md` in the archive folder with the original contents, and moves the now-empty `Meeting notes.md` into the blank-notes folder.

If a file with the same name already exists at either destination, a numeric suffix (` 2`, ` 3`, …) is appended instead of overwriting.

## Settings

Open **Settings → Archive Notes**:

- **Archive folder** — vault folder where archived copies are saved (default: `Archive`).
- **Blank notes folder** — vault folder where the emptied original is moved (default: `Blank`).

Both folders are created automatically if they don't exist. Nested paths like `Meta/Archive` work.

## Installation (manual)

1. Run `npm install` and `npm run build` to produce `main.js`.
2. Copy `main.js` and `manifest.json` into `<Vault>/.obsidian/plugins/archive-notes/`.
3. Reload Obsidian and enable **Archive Notes** under **Settings → Community plugins**.

## Development

```bash
npm install
npm run dev    # watch mode
npm run build  # production build
npm run lint
```
