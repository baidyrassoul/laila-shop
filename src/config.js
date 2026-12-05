export const shop = {
  name: 'Laïla Shop',
  city: 'Dakar, Sénégal',
  email: 'bonjour@lailashop.sn',
  whatsapp: '221786832453',
  whatsappDisplay: '+221 78 683 24 53',
}

export const whatsappHref = (message = '') => {
  const number = shop.whatsapp.replace(/\D/g, '')
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}
