export const WAITLIST_PROFILES = ['vendeur', 'acheteur', 'les-deux'] as const

/** Algerian mobile: 05, 06 or 07 (or +213), spaces, dots and dashes allowed. */
export function isAlgerianMobile(phone: string): boolean {
  return /^(\+?213|00213|0)[5-7]\d{8}$/.test(phone.replace(/[\s.-]/g, ''))
}
