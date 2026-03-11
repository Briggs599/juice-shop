export const redirectAllowlist = new Set([
  'https://github.com/juice-shop/juice-shop',
  'http://shop.spreadshirt.com/juiceshop',
  'http://shop.spreadshirt.de/juiceshop',
  'https://www.stickeryou.com/products/owasp-juice-shop/794',
  'http://leanpub.com/juice-shop'
])

export const isRedirectAllowed = (url: string) => {
  let allowed = false
  try {
    const parsedUrl = new URL(url)
    for (const allowedUrl of redirectAllowlist) {
      const parsedAllowedUrl = new URL(allowedUrl)
      allowed = allowed || parsedUrl.origin === parsedAllowedUrl.origin
    }
  } catch {
    allowed = false
  }
  return allowed
}