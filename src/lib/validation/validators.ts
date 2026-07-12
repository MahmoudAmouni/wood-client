const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^(https?:\/\/|\/)\S+$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

export function minLength(min: number) {
  return (value: string): boolean => value.trim().length >= min;
}

export function isUrl(value: string): boolean {
  return URL_PATTERN.test(value);
}

export const validationMessages = {
  required: "This field is required",
  email: "Enter a valid email address",
  minLength: (min: number) => `Must be at least ${min} characters`,
  url: "Enter a valid URL",
} as const;
