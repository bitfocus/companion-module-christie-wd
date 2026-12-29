import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_PORT, getConfigFields } from './config.js'
import { UpgradeScripts } from './upgrades.js'
import { WidgetDesigner } from './widgetDesigner.js'

export { UpgradeScripts }

export default class WidgetDesignerInstance extends InstanceBase {
	/** @type {WidgetDesigner | undefined} */
	device

	async init(config) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new WidgetDesigner(
			{ host: config.host, port: config.port || DEFAULT_PORT, protocol: config.prot },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
