import assert from 'node:assert/strict'
import dgram from 'node:dgram'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'
import { WidgetDesigner } from '../src/widgetDesigner.js'

const events = { onStatus: () => {}, onLog: () => {} }

test('sends commands in curly brackets over TCP and UDP', async (t) => {
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	const tcp = new WidgetDesigner({ host: '127.0.0.1', port: server.address().port, protocol: 'tcp' }, events)
	const receiver = dgram.createSocket('udp4').bind(0, '127.0.0.1')
	await once(receiver, 'listening')
	const udp = new WidgetDesigner({ host: '127.0.0.1', port: receiver.address().port, protocol: 'udp' }, events)
	t.after(() => {
		tcp.destroy()
		udp.destroy()
		server.close()
		receiver.close()
	})

	const [socket] = await once(server, 'connection')
	tcp.send('WDFaderUp(1,2)')
	assert.equal(String(await once(socket, 'data')), '{WDFaderUp(1,2)}\r\n')
	udp.send('WDFaderUp(1,2)')
	const [message] = await once(receiver, 'message')
	assert.equal(message.toString(), '{WDFaderUp(1,2)}')
})

test('the port becomes a number', () => {
	const upgrade = (port) =>
		UpgradeScripts[0]({ currentConfig: {} }, { config: { port }, actions: [], feedbacks: [] }).updatedConfig?.port
	assert.equal(upgrade('5000'), 5000)
	assert.equal(upgrade(''), 1234)
	assert.equal(upgrade(5000), undefined)
})
