import { App, PluginSettingTab, Setting } from 'obsidian';
import ArchiveNotesPlugin from './main';

export interface ArchiveNotesSettings {
	/** Vault folder where archived copies are created. */
	archiveFolder: string;
	/** Vault folder where the blanked original note is moved. */
	blankFolder: string;
}

export const DEFAULT_SETTINGS: ArchiveNotesSettings = {
	archiveFolder: 'Archive',
	blankFolder: 'Blank',
};

export class ArchiveNotesSettingTab extends PluginSettingTab {
	plugin: ArchiveNotesPlugin;

	constructor(app: App, plugin: ArchiveNotesPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Archive folder')
			.setDesc(
				'Vault folder where archived copies are saved. Created automatically if it does not exist.',
			)
			.addText((text) =>
				text
					.setPlaceholder('Archive')
					.setValue(this.plugin.settings.archiveFolder)
					.onChange(async (value) => {
						this.plugin.settings.archiveFolder = value;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName('Blank notes folder')
			.setDesc(
				'Folder where the emptied original note is moved after archiving. Created automatically if it does not exist.',
			)
			.addText((text) =>
				text
					.setPlaceholder('Blank')
					.setValue(this.plugin.settings.blankFolder)
					.onChange(async (value) => {
						this.plugin.settings.blankFolder = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
