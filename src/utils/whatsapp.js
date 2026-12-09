import { clientConfig } from '../config/clientConfig';

export function buildWhatsAppUrl(customMessage) {
  const cleanPhone = clientConfig.brand.whatsappNumber.replace(/\D/g, '');
  const text = customMessage || clientConfig.brand.defaultWhatsappMessage;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
