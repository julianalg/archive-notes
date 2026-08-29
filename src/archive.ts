import { App, Notice, TFile, TFolder, normalizePath } from 'obsidian';
import { ArchiveNotesSettings } from './settings';

/**
 * Archive a note:
 * 1. Copy its contents to "Archive {month}.{date}.{year} - {original name}"
 *    inside the archive folder.
 * 2. Blank the original note.
 * 3. Move the blanked original into the blank-notes folder.
 */
export async function archiveNote(
	app: App,
	settings: ArchiveNotesSettings,
	file: TFile,
): Promise<void> {
	const archiveFolder = normalizePath(settings.archiveFolder.trim() || '/');
	const blankFolder = normalizePath(settings.blankFolder.trim() || '/');

	const contents = await app.vault.read(file);

	const now = new Date();
	const stamp = `${now.getMonth() + 1}.${now.getDate()}.${now.getFullYear()}`;
	const archiveName = `Archive ${stamp} - ${file.basename}`;

	await ensureFolder(app, archiveFolder);
	const archivePath = availablePath(app, archiveFolder, archiveName, file.extension);
	await app.vault.create(archivePath, contents);

	await app.vault.modify(file, '');

	await ensureFolder(app, blankFolder);
	const currentFolder = file.parent?.path ?? '/';
	if (currentFolder !== blankFolder) {
		const destPath = availablePath(app, blankFolder, file.basename, file.extension);
		await app.fileManager.renameFile(file, destPath);
	}

	new Notice(`Archived to "${archivePath}"`);
}

/** Create the folder (and any missing parents) if it does not exist. */
async function ensureFolder(app: App, path: string): Promise<void> {
	if (path === '/' || path === '') return;
	const existing = app.vault.getAbstractFileByPath(path);
	if (existing instanceof TFolder) return;
	if (existing) {
		throw new Error(`"${path}" exists but is not a folder`);
	}
	await app.vault.createFolder(path);
}

/** Return a path in `folder` for `baseName.ext`, appending " 2", " 3", … on collision. */
function availablePath(
	app: App,
	folder: string,
	baseName: string,
	extension: string,
): string {
	const prefix = folder === '/' || folder === '' ? '' : `${folder}/`;
	let candidate = normalizePath(`${prefix}${baseName}.${extension}`);
	let counter = 2;
	while (app.vault.getAbstractFileByPath(candidate)) {
		candidate = normalizePath(`${prefix}${baseName} ${counter}.${extension}`);
		counter++;
	}
	return candidate;
}
