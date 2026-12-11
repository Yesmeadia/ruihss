export interface ContactFormValues {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field for spam protection
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  errors?: Partial<Record<keyof ContactFormValues, string>>;
}
