export const CONTACT = {
  phoneDisplay: '+880 1877-601112',
  phoneHref: 'tel:+8801877601112',
  whatsapp: 'https://wa.me/8801877601112',
  email: 'contact@stellarox.com',
  address: 'House 3, Road 4/6, Block B, Section 12, Mirpur, Dhaka, Bangladesh',
  facebook: 'https://web.facebook.com/61591925615862/',
} as const;

export function whatsappLink(message: string) {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}
