const PORT = 9999
const OUTPUT_DIR = 'webhooks'

await Bun.$`mkdir -p ${OUTPUT_DIR}`

const server = Bun.serve({
	port: PORT,
	async fetch(req) {
		if (req.method !== 'POST') {
			return new Response('Method Not Allowed', { status: 405 })
		}

		let body: unknown
		try {
			body = await req.json()
		} catch {
			return new Response('Invalid JSON', { status: 400 })
		}

		const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
		const filename = `${OUTPUT_DIR}/${timestamp}.json`
		await Bun.write(filename, JSON.stringify(body, null, 2))

		console.log(`[${new Date().toISOString()}] Saved → ${filename}`)
		return new Response('OK', { status: 200 })
	},
})

console.log(`Webhook server listening on http://localhost:${PORT}`)
console.log(`Writing payloads to ./${OUTPUT_DIR}/`)
