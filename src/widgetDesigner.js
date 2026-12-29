import { InstanceStatus, TCPHelper, UDPHelper } from '@companion-module/base'

export class WidgetDesigner {
	#socket
	#events
	#lineEnd

	/**
	 * @param {{ host: string, port: number, protocol: 'tcp' | 'udp' }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port, protocol }, events) {
		this.#events = events
		this.#lineEnd = protocol === 'udp' ? '' : '\r\n'
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the Widget Designer computer')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#socket = protocol === 'udp' ? new UDPHelper(host, port) : new TCPHelper(host, port)
		this.#socket.on('status_change', (status, message) => events.onStatus(status, message))
		this.#socket.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
		this.#socket.on('data', (data) => events.onLog('debug', `Received: ${data}`))
	}

	destroy() {
		this.#socket?.destroy()
	}

	send(command) {
		if (!command) return
		if (!this.#socket || (this.#socket instanceof TCPHelper && !this.#socket.isConnected)) {
			this.#events.onLog('warn', `Not connected, so this was not sent: ${command}`)
			return
		}
		this.#socket
			.sendAsync(`{${command}}${this.#lineEnd}`)
			.catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}
}
