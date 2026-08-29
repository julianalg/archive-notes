import { Notice, Plugin } from 'obsidian';
import { archiveNote } from './archive';
import {
	ArchiveNotesSettings,
	ArchiveNotesSettingTab,
	DEFAULT_SETTINGS,
} from './settings';

export default class ArchiveNotesPlugin extends Plugin {
	settings!: ArchiveNotesSettings;

	async onload() {
		await this.loadSettings();

		this.addCommand({
			id: 'archive-current-note',
			name: 'Archive current note',
			checkCallback: (checking: boolean) => {
				const file = this.app.workspace.getActiveFile();
				if (!file) return false;
				if (!checking) {
					archiveNote(this.app, this.settings, file).catch(
						(error: unknown) => {
							console.error('Archive Notes:', error);
							new Notice(
								`Failed to archive note: ${error instanceof Error ? error.message : String(error)}`,
							);
						},
					);
				}
				return true;
			},
		});

		this.addSettingTab(new ArchiveNotesSettingTab(this.app, this));
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<ArchiveNotesSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
