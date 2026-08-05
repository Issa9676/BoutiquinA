export type ShopCategory =
  | 'mode'
  | 'electronique'
  | 'supermarche'
  | 'cosmetique'
  | 'pieces_auto'
  | 'quincaillerie'
  | 'general';

export interface ShopCategoryOption {
  id: ShopCategory;
  label: string;
  description: string;
  iconName: string;
  sampleProductsCount: number;
}

export interface Shop {
  id: string;
  name: string;
  slogan: string;
  category: ShopCategory;
  categoryLabel: string;
  currency: string;
  currencySymbol: string;
  country: string;
  city: string;
  phone: string;
  email: string;
  address: string;
  taxRate: number; // e.g. 18 for 18% VAT
  themeColor: 'blue' | 'indigo' | 'emerald' | 'purple' | 'amber';
  plan: 'Gratuit' | 'Pro SaaS' | 'Enterprise';
  createdAt: string;
  logoIcon: string;
  // SaaS SuperAdmin fields
  subscriptionStatus: 'trial' | 'active' | 'expired' | 'suspended';
  trialDaysLeft: number;
  trialEndDate: string;
  monthlyFee: number;
  mrr: number;
  ownerName: string;
}

export interface OnboardingFormState {
  name: string;
  slogan: string;
  category: ShopCategory;
  currency: string;
  country: string;
  city: string;
  phone: string;
  email: string;
  address: string;
  taxRate: number;
  themeColor: 'blue' | 'indigo' | 'emerald' | 'purple' | 'amber';
  generateSampleCatalog: boolean;
  acceptedTerms: boolean;
}
