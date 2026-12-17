export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface QuoteFormData extends ContactFormData {
  phone: string;
  selectedServices?: string[];
  timeline?: string;
  estimatedBudget?: number;
  projectName?: string;
  projectCategory?: string;
} 