// Version 1 used this port for TCP when the setting was empty
const FALLBACK_PORT = 1234

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port was text
	(_context, { config }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (typeof config?.port === 'string') {
			config.port = Number(config.port) || FALLBACK_PORT
			result.updatedConfig = config
		}
		return result
	},
]
