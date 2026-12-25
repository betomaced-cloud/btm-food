// src/lib/delivery-pin.ts
/**
* Pure-JS synchronous SHA-256 (FIPS 180-4) so 4-digit delivery PIN hashing and
* offline verification work identically in every browser (HTTP/HTTPS/offline)
* without ever exposing the plaintext 4-digit code to the driver's device.
*/
var SHA256_K = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
function sha256HexSync(input) {
	const bytes = new TextEncoder().encode(input);
	const bitLen = bytes.length * 8;
	const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
	const padded = new Uint8Array(paddedLen);
	padded.set(bytes);
	padded[bytes.length] = 128;
	const view = new DataView(padded.buffer);
	view.setUint32(paddedLen - 8, Math.floor(bitLen / 4294967296), false);
	view.setUint32(paddedLen - 4, bitLen >>> 0, false);
	let h0 = 1779033703;
	let h1 = 3144134277;
	let h2 = 1013904242;
	let h3 = 2773480762;
	let h4 = 1359893119;
	let h5 = 2600822924;
	let h6 = 528734635;
	let h7 = 1541459225;
	const w = /* @__PURE__ */ new Uint32Array(64);
	for (let offset = 0; offset < paddedLen; offset += 64) {
		for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
		for (let i = 16; i < 64; i++) {
			const s0 = (w[i - 15] >>> 7 | w[i - 15] << 25) ^ (w[i - 15] >>> 18 | w[i - 15] << 14) ^ w[i - 15] >>> 3;
			const s1 = (w[i - 2] >>> 17 | w[i - 2] << 15) ^ (w[i - 2] >>> 19 | w[i - 2] << 13) ^ w[i - 2] >>> 10;
			w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
		}
		let a = h0;
		let b = h1;
		let c = h2;
		let d = h3;
		let e = h4;
		let f = h5;
		let g = h6;
		let h = h7;
		for (let i = 0; i < 64; i++) {
			const S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
			const ch = e & f ^ ~e & g;
			const temp1 = h + S1 + ch + SHA256_K[i] + w[i] >>> 0;
			const temp2 = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c) >>> 0;
			h = g;
			g = f;
			f = e;
			e = d + temp1 >>> 0;
			d = c;
			c = b;
			b = a;
			a = temp1 + temp2 >>> 0;
		}
		h0 = h0 + a >>> 0;
		h1 = h1 + b >>> 0;
		h2 = h2 + c >>> 0;
		h3 = h3 + d >>> 0;
		h4 = h4 + e >>> 0;
		h5 = h5 + f >>> 0;
		h6 = h6 + g >>> 0;
		h7 = h7 + h >>> 0;
	}
	return [
		h0,
		h1,
		h2,
		h3,
		h4,
		h5,
		h6,
		h7
	].map((n) => n.toString(16).padStart(8, "0")).join("");
}
var PIN_HASH_DOMAIN = "BTM_FOOD_DELIVERY_PIN_V1";
var SHA256_HEX_RE = /^[0-9a-f]{64}$/i;
var DELIVERY_PIN_ERROR_MSG = "Código incorreto, tente novamente";
function normalizeDeliveryPin4(raw) {
	return String(raw ?? "").replace(/\D/g, "").slice(0, 4);
}
function generateDeliveryPin4() {
	if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
		const arr = /* @__PURE__ */ new Uint32Array(1);
		crypto.getRandomValues(arr);
		const num = 1e3 + arr[0] % 9e3;
		return String(num);
	}
	return String(Math.floor(1e3 + Math.random() * 9e3));
}
function hashDeliveryPin(pedidoId, pin) {
	const cleanPin = normalizeDeliveryPin4(pin);
	if (cleanPin.length !== 4 || !Number.isFinite(Number(pedidoId))) return "";
	return sha256HexSync(`${PIN_HASH_DOMAIN}:${Number(pedidoId)}:${cleanPin}`);
}
function verifyDeliveryPinHash(pedidoId, candidatePin, expectedHash) {
	const expected = String(expectedHash ?? "").trim().toLowerCase();
	if (!SHA256_HEX_RE.test(expected)) return false;
	const computed = hashDeliveryPin(pedidoId, candidatePin);
	if (computed.length !== expected.length) return false;
	let diff = 0;
	for (let i = 0; i < computed.length; i++) diff |= computed.charCodeAt(i) ^ expected.charCodeAt(i);
	return diff === 0;
}
function extractPedidoPinHash(pedido) {
	const existingHash = String(pedido.codigoEntregaHash ?? "").trim().toLowerCase();
	if (SHA256_HEX_RE.test(existingHash)) return existingHash;
	const plain = normalizeDeliveryPin4(pedido.codigoEntrega);
	if (plain.length === 4) return hashDeliveryPin(pedido.id, plain);
	return "";
}
var DRIVER_HIDDEN_CUSTOMER_LABEL = "Nome liberado na coleta";
/**
* The driver may only see the customer's real name after arriving at the store
* pickup (chegouLojaEm) or after collecting/delivering the order.
*/
function canDriverSeeCustomerName(pedido) {
	if (!pedido) return false;
	return Boolean(pedido.chegouLojaEm || pedido.coletadoLojaEm || pedido.chegouClienteEm || pedido.entregueEm || pedido.status === "ENTREGUE" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO");
}
/**
* Strips sensitive customer fields before sending an order to the driver's
* device:
* - Never exposes the plaintext 4-digit delivery code (keeps only salted hash).
* - Hides the customer's name until the driver arrives at pickup (chegouLojaEm / coletadoLojaEm).
*/
function sanitizePedidoForDriver(pedido) {
	const hash = extractPedidoPinHash(pedido);
	const hasCode = Boolean(hash || pedido.temCodigoEntrega || normalizeDeliveryPin4(pedido.codigoEntrega).length === 4);
	const revealCustomerName = canDriverSeeCustomerName(pedido);
	return {
		...pedido,
		clienteNome: revealCustomerName ? pedido.clienteNome : "",
		codigoEntrega: "",
		codigoEntregaHash: hash,
		temCodigoEntrega: hasCode
	};
}
export { generateDeliveryPin4 as a, sanitizePedidoForDriver as c, extractPedidoPinHash as i, verifyDeliveryPinHash as l, DRIVER_HIDDEN_CUSTOMER_LABEL as n, hashDeliveryPin as o, canDriverSeeCustomerName as r, normalizeDeliveryPin4 as s, DELIVERY_PIN_ERROR_MSG as t };
