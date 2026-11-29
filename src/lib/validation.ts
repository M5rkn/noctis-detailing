import { serviceOptions } from "./data";

export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()./-]{7,20}$/;

const serviceValues = new Set<string>(serviceOptions.map((option) => option.value));

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  data: ContactPayload;
  errors: ContactErrors;
} {
  const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");

  const data: ContactPayload = {
    name: str(input.name),
    phone: str(input.phone),
    email: str(input.email),
    service: str(input.service),
    message: str(input.message),
  };

  const errors: ContactErrors = {};

  if (data.name.length < 2) errors.name = "Please enter your name.";
  else if (data.name.length > 80) errors.name = "Name is too long.";

  const digits = data.phone.replace(/\D/g, "");
  if (!data.phone) errors.phone = "Please enter a phone number.";
  else if (!PHONE_RE.test(data.phone) || digits.length < 7)
    errors.phone = "Enter a valid phone number, e.g. +49 30 1234 5678.";

  if (!data.email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(data.email) || data.email.length > 120)
    errors.email = "Enter a valid email address.";

  if (!data.service) errors.service = "Choose a service.";
  else if (!serviceValues.has(data.service)) errors.service = "Choose a service from the list.";

  if (data.message.length > 0 && data.message.length < 10)
    errors.message = "Tell us a little more (at least 10 characters).";
  else if (data.message.length > 1500) errors.message = "Message is too long (max 1500 characters).";

  return { data, errors };
}
