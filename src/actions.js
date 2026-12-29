const text = (id, label, defaultValue = '') => ({
	type: 'textinput',
	id,
	label,
	default: defaultValue,
	useVariables: true,
})

export function getActions(instance) {
	return {
		command: {
			name: 'WD Command',
			description: 'Any Widget Designer command, without the curly brackets',
			options: [text('command', 'Command')],
			callback: ({ options }) => instance.device?.send(options.command),
		},
		customscriptclick: {
			name: 'CustomScript Click',
			options: [text('csid', 'CustomScript ID')],
			callback: ({ options }) => instance.device?.send(`WDCustomScriptClick(${options.csid})`),
		},
		fadetovalue: {
			name: 'Fade to Value',
			options: [text('faderid', 'Fader ID'), text('fadetime', 'Time (seconds)', '2.0'), text('value', 'Value', '1.0')],
			callback: ({ options }) =>
				instance.device?.send(`WDFadeToValue(${options.faderid},${options.fadetime},${options.value})`),
		},
	}
}
