export const DEFAULT_CAKE_WHATSAPP_MESSAGE =
  'Bonjour Sweet Atelier Agadir, je suis intéressé(e) par ce modèle de gâteau. Je souhaite connaître le prix et les disponibilités.';

export const DEFAULT_CUSTOM_WHATSAPP_MESSAGE =
  "Bonjour, je souhaite commander un gâteau personnalisé. Je voudrais vous envoyer une photo d'inspiration et discuter de mon projet.";

export function normalizeWhatsappDigits(phoneOrDigits: string): string {
  const cleaned = phoneOrDigits.replace(/\D/g, '');
  return cleaned || '212762370399';
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = normalizeWhatsappDigits(whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildCakeOrderWhatsAppUrl(
  whatsappNumber: string,
  cakeTitle?: string,
  categoryLabel?: string
): string {
  if (!cakeTitle) {
    return buildWhatsAppUrl(whatsappNumber, DEFAULT_CAKE_WHATSAPP_MESSAGE);
  }
  const details = categoryLabel ? `${cakeTitle} (${categoryLabel})` : cakeTitle;
  return buildWhatsAppUrl(
    whatsappNumber,
    `${DEFAULT_CAKE_WHATSAPP_MESSAGE}\n\nModèle sélectionné : ${details}`
  );
}

export function buildCustomOrderWhatsAppUrl(
  whatsappNumber: string,
  options?: {
    theme?: string;
    nameOrAge?: string;
    colors?: string;
    eventDate?: string;
    notes?: string;
  }
): string {
  if (!options) {
    return buildWhatsAppUrl(whatsappNumber, DEFAULT_CUSTOM_WHATSAPP_MESSAGE);
  }
  const parts: string[] = [DEFAULT_CUSTOM_WHATSAPP_MESSAGE];
  const details: string[] = [];
  if (options.theme?.trim()) details.push(`Thème / Forme : ${options.theme.trim()}`);
  if (options.nameOrAge?.trim()) details.push(`Prénom / Âge : ${options.nameOrAge.trim()}`);
  if (options.colors?.trim()) details.push(`Couleurs : ${options.colors.trim()}`);
  if (options.eventDate?.trim()) details.push(`Date souhaitée : ${options.eventDate.trim()}`);
  if (options.notes?.trim()) details.push(`Précisions : ${options.notes.trim()}`);

  if (details.length > 0) {
    parts.push(details.join('\n'));
  }
  return buildWhatsAppUrl(whatsappNumber, parts.join('\n\n'));
}
