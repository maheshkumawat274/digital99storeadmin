
export interface ContactQuery {
  id: string;
  name: string;
  email: string;
  subject?: string;
  mobile?: string;
  message: string;
  date: string;
  isRead: boolean;
  source: 'main' | 'store';
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  mobile: string;
  password?: string;
  status: 'active' | 'blocked';
  joinedDate: string;
  wishlist: string[];
  cart: string[];
}

export interface PayoutRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  riskScore: 'low' | 'medium' | 'high';
  date: string;
}

export interface EmailLog {
  id: string;
  orderId: string;
  recipientEmail: string;
  recipientName: string;
  type: 'success' | 'failed' | 'pending';
  timestamp: string;
  subject: string;
  content: string;
}

export interface EmailTemplate {
  subject: string;
  body: string;
}

export interface StoreSiteSettings {
  header: {
    logoUrl: string;
    ctaText: string;
  };
  footer: {
    logoUrl: string;
    description: string;
    phone1: PhoneSetting;
    phone2: PhoneSetting;
    email: string;
    address: string;
    socials: SocialMediaLink[];
  };
  contactPage: {
    phone1: PhoneSetting;
    phone2: PhoneSetting;
    email: string;
    address: string;
    socialTitle: string;
    socials: SocialMediaLink[];
  };
  emailTemplates: {
    success: EmailTemplate;
    failed: EmailTemplate;
    pending: EmailTemplate;
  };
}

export interface PhoneSetting {
  number: string;
  title: string;
  isVisible: boolean;
}

export interface SocialMediaLink {
  id: string;
  platform: string;
  url: string;
  isVisible: boolean;
}

export interface StoreHeroConfig {
  topText: string;
  title: string;
  description: string;
  btnText: string;
  features: string[];
}

export interface StoreBrowseConfig {
  title: string;
  description: string;
  btnText: string;
}

export interface WhyChooseCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface StoreWhyChooseConfig {
  title: string;
  description: string;
  cards: WhyChooseCard[];
}

export interface StoreNewsletterConfig {
  title: string;
  description: string;
  btn1Text: string;
  btn2Text: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
  sales: number;
  isBestSeller?: boolean;
  isTrending?: boolean;
  driveLink?: string;
}

export type PaymentStatus = 'success' | 'pending' | 'failed' | 'refunded';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  productId: string;
  productTitle: string;
  amount: number;
  status: PaymentStatus;
  date: string;
}

export interface Digital99StoreConfig {
  hero: StoreHeroConfig;
  browse: StoreBrowseConfig;
  whyChoose: StoreWhyChooseConfig;
  newsletter: StoreNewsletterConfig;
  categories: Category[];
  products: Product[];
  orders: Order[];
  payouts: PayoutRequest[];
  emailLogs: EmailLog[];
  settings: StoreSiteSettings;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  cartCount: number;
  wishlistCount: number;
  downloadCount: number;
  mobile?: string;
}

export interface AppSettings {
  contactTitle: string;
  phoneNumber: string;
  email: string;
  address: string;
}
