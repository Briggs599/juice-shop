export const redirectAllowlist = new Set([
  'https://github.com/juice-shop/juice-shop',
  'http://shop.spreadshirt.com/juiceshop',
  'http://shop.spreadshirt.de/juiceshop',
  'https://www.stickeryou.com/products/owasp-juice-shop/794',
  'http://leanpub.com/juice-shop'
])

export const isRedirectAllowed = (url: string) => {
  try {
    const urlObj = new URL(url)
    for (const allowedUrl of redirectAllowlist) {
      const allowedObj = new URL(allowedUrl)
      if (urlObj.origin === allowedObj.origin) {
        return true
      }
    }
  } catch {
    return false
  }
  return false
}