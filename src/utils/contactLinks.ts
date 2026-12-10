export function createTelegramInquiryUrl(telegramHref: string, message: string): string {
  const url = new URL(telegramHref)
  url.searchParams.set('text', message)
  return url.href
}
