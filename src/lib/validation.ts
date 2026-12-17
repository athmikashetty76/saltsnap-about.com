export type EnquiryKind = "contact" | "collaborate";

export type Enquiry = {
  kind: EnquiryKind;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  /** honeypot — must stay empty */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s-]{7,15}$/;

/** Shared by the browser form and the API route. */
export function validateEnquiry(e: Partial<Enquiry>): FieldErrors {
  const errors: FieldErrors = {};
  if (!e.name || e.name.trim().length < 2) errors.name = "Please tell us your name.";
  else if (e.name.length > 100) errors.name = "That name is a little long.";
  if (!e.email || e.email.length > 254 || !EMAIL.test(e.email.trim())) errors.email = "Please enter a valid email address.";
  if (e.phone && !PHONE.test(e.phone.trim())) errors.phone = "Please enter a valid phone number.";
  if (e.company && e.company.length > 150) errors.company = "Please keep the company name under 150 characters.";
  if (e.budget && e.budget.length > 100) errors.budget = "Invalid budget.";
  if (e.service && e.service.length > 150) errors.service = "Invalid service.";
  if (!e.message || e.message.trim().length < 10) errors.message = "A few more words, please (10+ characters).";
  else if (e.message.length > 3000) errors.message = "Please keep it under 3000 characters.";
  return errors;
}
