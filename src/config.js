export const DEFAULT_PORT = 123

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the Widget Designer computer',
			width: 6,
			default: '192.168.0.1',
			minLength: 1,
		},
		{ type: 'number', id: 'port', label: 'Port', width: 3, default: DEFAULT_PORT, min: 1, max: 65535 },
		{
			type: 'dropdown',
			id: 'prot',
			label: 'Protocol',
			width: 3,
			default: 'tcp',
			choices: [
				{ id: 'tcp', label: 'TCP' },
				{ id: 'udp', label: 'UDP' },
			],
		},
	]
}
