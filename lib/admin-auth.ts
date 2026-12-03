// Edge- and Node-compatible admin session helpers (Web Crypto only).
// Session = "<expiresAtMs>.<hex HMAC-SHA256(expiresAtMs, ADMIN_SESSION_SECRET)>"
// stored in an httpOnly, Secure, SameSite=Strict cookie.

export const ADMIN_COOKIE = 'admin_session'
const SESSION_TTL_MS = 8 * 60 * 60 * 1000 // 8 hours

const encoder = new TextEncoder()

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET
  return secret && secret.length >= 32 ? secret : null
}

async function hmacHex(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/** Constant-time string comparison. */
export function safeEqual(a: string, b: string): boolean {
  const ab = encoder.encode(a)
  const bb = encoder.encode(b)
  let diff = ab.length ^ bb.length
  const len = Math.max(ab.length, bb.length)
  for (let i = 0; i < len; i++) diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0)
  return diff === 0
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && getSecret())
}

export async function createSessionToken(): Promise<{ token: string; maxAge: number } | null> {
  const secret = getSecret()
  if (!secret) return null
  const expires = String(Date.now() + SESSION_TTL_MS)
  return { token: `${expires}.${await hmacHex(expires, secret)}`, maxAge: SESSION_TTL_MS / 1000 }
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const secret = getSecret()
  if (!secret || !token) return false
  const [expires, sig] = token.split('.')
  if (!expires || !sig || !/^\d+$/.test(expires)) return false
  if (Number(expires) < Date.now()) return false
  return safeEqual(sig, await hmacHex(expires, secret))
}
