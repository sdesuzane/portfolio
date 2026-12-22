const FORMAT = /^[^\s@]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i

async function dns(domain, type) {
  const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=${type}`, {
    signal: AbortSignal.timeout(4000),
  })
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

export async function isValidEmail(email) {
  if (!FORMAT.test(email)) return false
  const domain = email.split('@')[1]
  try {
    const mx = await dns(domain, 'MX')
    if (mx.Status === 3) return false
    if (mx.Status !== 0) return true
    const records = (mx.Answer || []).filter((r) => r.type === 15)
    if (records.length) return records.some((r) => r.data !== '0 .')
    const a = await dns(domain, 'A')
    return a.Status !== 0 || (a.Answer || []).some((r) => r.type === 1)
  } catch {
    return true
  }
}
