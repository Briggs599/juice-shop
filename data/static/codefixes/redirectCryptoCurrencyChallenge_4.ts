export const redirectAllowlist = new Set([
  'https://github.com/juice-shop/juice-shop',
  'https://blockchain.info/address/1AbKfgvw9psQ41NbLi8kufDQTezwG8DRZm',
  'https://explorer.dash.org/address/Xr556RzuwX6hg5EGpkybbv5RanJoZN17kW',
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
      if (urlObj.origin === allowedObj.origin && urlObj.pathname === allowedObj.pathname) {
        return true
      }
    }
    return false
  } catch {
    return false
  }
}