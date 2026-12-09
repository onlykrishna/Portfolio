const USER_CODES = [107, 114, 105, 115, 104, 110, 97, 109, 97, 117, 114, 121, 97, 50, 50, 48, 52];
const DOMAIN_CODES = [103, 109, 97, 105, 108, 46, 99, 111, 109];

function fromCodes(codes: number[]): string {
  return String.fromCharCode(...codes);
}

export function getContactEmailParts(): { user: string; domain: string } {
  return {
    user: fromCodes(USER_CODES),
    domain: fromCodes(DOMAIN_CODES),
  };
}

export function getContactEmail(): string {
  const { user, domain } = getContactEmailParts();
  return `${user}@${domain}`;
}

export function getMailtoHref(subject?: string, body?: string): string {
  const email = getContactEmail();
  if (!subject && !body) return `mailto:${email}`;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${email}?${params.toString()}`;
}
