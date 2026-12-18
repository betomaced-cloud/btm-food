import type { Pedido } from '../types/btm.ts';

/**
 * Pure-JS synchronous SHA-256 (FIPS 180-4) so 4-digit delivery PIN hashing and
 * offline verification work identically in every browser (HTTP/HTTPS/offline)
 * without ever exposing the plaintext 4-digit code to the driver's device.
 */
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
  0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
  0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256HexSync(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 =
        ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^
        ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^
        (w[i - 15] >>> 3);
      const s1 =
        ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^
        ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^
        (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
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
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((n) => n.toString(16).padStart(8, '0'))
    .join('');
}

const PIN_HASH_DOMAIN = 'BTM_FOOD_DELIVERY_PIN_V1';
const SHA256_HEX_RE = /^[0-9a-f]{64}$/i;

export const DELIVERY_PIN_ERROR_MSG = 'Código incorreto, tente novamente';

export function normalizeDeliveryPin4(raw: string | null | undefined): string {
  return String(raw ?? '')
    .replace(/\D/g, '')
    .slice(0, 4);
}

export function generateDeliveryPin4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    const num = 1000 + (arr[0] % 9000);
    return String(num);
  }
  return String(Math.floor(1000 + Math.random() * 9000));
}

export function hashDeliveryPin(pedidoId: number, pin: string): string {
  const cleanPin = normalizeDeliveryPin4(pin);
  if (cleanPin.length !== 4 || !Number.isFinite(Number(pedidoId))) {
    return '';
  }
  return sha256HexSync(`${PIN_HASH_DOMAIN}:${Number(pedidoId)}:${cleanPin}`);
}

export function verifyDeliveryPinHash(
  pedidoId: number,
  candidatePin: string,
  expectedHash: string | null | undefined
): boolean {
  const expected = String(expectedHash ?? '').trim().toLowerCase();
  if (!SHA256_HEX_RE.test(expected)) return false;
  const computed = hashDeliveryPin(pedidoId, candidatePin);
  if (computed.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < computed.length; i++) {
    diff |= computed.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

export function extractPedidoPinHash(pedido: {
  id: number;
  codigoEntrega?: string | null;
  codigoEntregaHash?: string | null;
}): string {
  const existingHash = String(pedido.codigoEntregaHash ?? '').trim().toLowerCase();
  if (SHA256_HEX_RE.test(existingHash)) {
    return existingHash;
  }
  const plain = normalizeDeliveryPin4(pedido.codigoEntrega);
  if (plain.length === 4) {
    return hashDeliveryPin(pedido.id, plain);
  }
  return '';
}

export const DRIVER_HIDDEN_CUSTOMER_LABEL = 'Nome liberado na coleta';

/**
 * The driver may only see the customer's real name after arriving at the store
 * pickup (chegouLojaEm) or after collecting/delivering the order.
 */
export function canDriverSeeCustomerName(
  pedido:
    | Pick<
        Pedido,
        | 'chegouLojaEm'
        | 'coletadoLojaEm'
        | 'chegouClienteEm'
        | 'entregueEm'
        | 'status'
      >
    | null
    | undefined
): boolean {
  if (!pedido) return false;
  return Boolean(
    pedido.chegouLojaEm ||
      pedido.coletadoLojaEm ||
      pedido.chegouClienteEm ||
      pedido.entregueEm ||
      pedido.status === 'ENTREGUE' ||
      pedido.status === 'DEVOLVIDO' ||
      pedido.status === 'NAO_DEVOLVIDO'
  );
}

/**
 * Strips sensitive customer fields before sending an order to the driver's
 * device:
 * - Never exposes the plaintext 4-digit delivery code (keeps only salted hash).
 * - Hides the customer's name until the driver arrives at pickup (chegouLojaEm / coletadoLojaEm).
 */
export function sanitizePedidoForDriver<T extends Pedido>(pedido: T): T {
  const hash = extractPedidoPinHash(pedido);
  const hasCode = Boolean(
    hash ||
      pedido.temCodigoEntrega ||
      normalizeDeliveryPin4(pedido.codigoEntrega).length === 4
  );
  const revealCustomerName = canDriverSeeCustomerName(pedido);
  return {
    ...pedido,
    clienteNome: revealCustomerName ? pedido.clienteNome : '',
    codigoEntrega: '',
    codigoEntregaHash: hash,
    temCodigoEntrega: hasCode,
  };
}
