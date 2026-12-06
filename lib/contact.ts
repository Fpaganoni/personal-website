export const CONTACT_EMAIL = "francopaganoni.fullstack@gmail.com";

export function buildInquiryMailto(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
