export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: string[];
  color: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  badge?: string;
  highlighted?: boolean;
  product?: string;
  checkoutUrl?: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface AssessmentForm {
  problemType: string;
  budgetRange: string;
  timeline: string;
  message: string;
}