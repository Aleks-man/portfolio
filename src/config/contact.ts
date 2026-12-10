const phoneNumber = '+79780110617'
const emailAddress = 'manuylovaleks@icloud.com'

export const contactDetails = {
  email: "Email",
  emailAddress,
  emailHref: 'mailto:' + emailAddress,
  phone: "+7 (978) 011-06-17",
  phoneHref: 'tel:' + phoneNumber,
  telegram: "Telegram",
  telegramHref: "https://t.me/Aleks_Manuilov",
  whatsappHref: 'https://wa.me/' + phoneNumber.slice(1),
  viberHref: 'viber://chat?number=' + encodeURIComponent(phoneNumber),
} as const
