import { contacts, email } from 'src/config/contact';

export interface Contact {
  name: string;
  whatsapp: string;
}

const DEFAULT_SUBJECT = 'Anfrage über lumiakreativ.de';

/** Öffnet eine E-Mail an die gemeinsame Adresse, Begrüßung an beide. */
export function openMail(message = '', subject = DEFAULT_SUBJECT) {
  const names = contacts.map((c) => c.name).join(' und ');
  const body = encodeURIComponent(`Hallo ${names},\n${message}`);
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
}

/** Öffnet WhatsApp mit "Hey <Name>," – ohne gültige Nummer wird auf E-Mail ausgewichen. */
export function openWhatsapp(contact: Contact, message = '', subject = DEFAULT_SUBJECT) {
  if (!/^\d{8,15}$/.test(contact.whatsapp)) {
    openMail(message, subject);
    return;
  }
  const text = encodeURIComponent(`Hey ${contact.name},\n${message}`);
  window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, '_blank', 'noopener');
}
