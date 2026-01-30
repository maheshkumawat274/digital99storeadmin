
import { ContactQuery, RegisteredUser, PayoutRequest, StoreSiteSettings, Category, Product, Order, Digital99StoreConfig } from '../types/types';

export const INITIAL_QUERIES: ContactQuery[] = [
  { 
    id: '3', 
    name: 'Bob Wilson', 
    email: 'bob@tech.org', 
    subject: 'Download Link Issue', 
    message: 'Store inquiry: My download link is not working for the UI Kit.', 
    date: '2024-05-13 09:15', 
    isRead: true, 
    source: 'store' 
  },
  { 
    id: '4', 
    name: 'Rahul V.', 
    email: 'rahul@mail.in', 
    subject: 'Payment Confirmation', 
    message: 'Store inquiry: I paid via UPI but order status is still pending.', 
    date: '2024-05-16 08:45', 
    isRead: false, 
    source: 'store' 
  },
  { 
    id: '5', 
    name: 'Neha Kapoor', 
    email: 'neha.k@gmail.com', 
    subject: 'Bulk Licensing', 
    message: 'I want to purchase 50+ copies of the CV Bundle for my training institute. Are there any discounts?', 
    date: '2024-05-17 14:20', 
    isRead: false, 
    source: 'store' 
  },
];

export const INITIAL_USERS: RegisteredUser[] = [
  { id: 'U-101', name: 'Aryan Khan', email: 'aryan@gmail.com', mobile: '919876543210', password: 'password123', status: 'active', joinedDate: '2024-05-10', wishlist: ['1'], cart: ['2'] },
  { id: 'U-102', name: 'Sanya Sharma', email: 'sanya.s@yahoo.com', mobile: '918877665544', password: 'securePass!', status: 'active', joinedDate: '2024-05-12', wishlist: ['2'], cart: [] },
  { id: 'U-103', name: 'Vikram Singh', email: 'vikram.tech@outlook.com', mobile: '917766554433', password: 'vikram123', status: 'blocked', joinedDate: '2024-05-14', wishlist: [], cart: ['1', '2'] },
];

export const INITIAL_PAYOUTS: PayoutRequest[] = [
  { id: 'PAY-001', userId: 'U-101', userName: 'Aryan Khan', amount: 1250, status: 'pending', riskScore: 'low', date: '2024-05-16' },
  { id: 'PAY-002', userId: 'U-103', userName: 'Vikram Singh', amount: 4500, status: 'pending', riskScore: 'high', date: '2024-05-15' },
];

export const INITIAL_SITE_SETTINGS: StoreSiteSettings = {
  header: {
    logoUrl: 'https://via.placeholder.com/150x50?text=Digital99',
    ctaText: 'Start Exploring'
  },
  footer: {
    logoUrl: 'https://via.placeholder.com/150x50?text=Digital99',
    description: 'Digital99Store is the worlds best hub for curated high-quality digital assets for creators and developers.',
    phone1: { number: '+91 98765 43210', title: 'Customer Support', isVisible: true },
    phone2: { number: '+91 88776 55443', title: 'Technical Help', isVisible: true },
    email: 'hello@digital99.com',
    address: 'Nexus Tech Park, Suite 404, Cyber City, Hyderabad',
    socials: [
      { id: 'f1', platform: 'Instagram', url: 'https://instagram.com/digital99', isVisible: true },
      { id: 'f2', platform: 'Facebook', url: 'https://facebook.com/digital99', isVisible: true },
      { id: 'f3', platform: 'YouTube', url: 'https://youtube.com/digital99', isVisible: true }
    ]
  },
  contactPage: {
    phone1: { number: '+91 98765 43210', title: 'Support Line 01', isVisible: true },
    phone2: { number: '+91 88776 55443', title: 'Support Line 02', isVisible: true },
    email: 'support@digital99.com',
    address: 'Corporate HQ, Block B, Innovation Drive, Bangalore',
    socialTitle: 'Connect with our Community',
    socials: [
      { id: 'c1', platform: 'LinkedIn', url: 'https://linkedin.com/company/digital99', isVisible: true },
      { id: 'c2', platform: 'X (Twitter)', url: 'https://x.com/digital99', isVisible: true }
    ]
  },
  emailTemplates: {
    success: {
      subject: 'Payment Successful - Order {ORDER_ID}',
      body: 'Hi {USER_NAME},\n\nYour payment for {PRODUCT_NAME} has been confirmed. You can now access your product from your User Dashboard.\n\nThank you for choosing Digital99Store!'
    },
    failed: {
      subject: 'Payment Failed - Order {ORDER_ID}',
      body: 'Hi {USER_NAME},\n\nWe were unable to process your payment for {PRODUCT_NAME}. Please try again or contact our support team if you need assistance.\n\nSupport Email: support@digital99.com'
    },
    pending: {
      subject: 'Payment Pending - Order {ORDER_ID}',
      body: 'Hi {USER_NAME},\n\nYour payment for {PRODUCT_NAME} is currently being processed. We will notify you once it is confirmed.\n\nThank you for your patience!'
    }
  }
};

export const INITIAL_CATEGORIES: Category[] = [
  'AI Chatbot', 'AI Prompts', 'Article', 'Business', 'Canva', 
  'ChatGPT', 'CV / Resume', 'e-Book', 'Email', 'Graphics', 
  'HTML', 'Info', 'Quotes Images', 'Short Videos', 'Stock Image', 
  'Tools', 'Training', 'WordPress'
].map((name, index) => ({ id: String(index + 1), name }));

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Modern AI Chatbot Template',
    description: 'A fully responsive AI chatbot UI with dark mode support.',
    price: 99,
    category: 'AI Chatbot',
    thumbnail: 'https://picsum.photos/seed/ai1/600/400',
    rating: 4.8,
    sales: 120,
    isBestSeller: true,
    driveLink: 'https://drive.google.com/chatbot-v1'
  },
  {
    id: '2',
    title: 'Ultimate ChatGPT Prompt Pack',
    description: '1000+ expert-crafted prompts for marketing and SEO.',
    price: 99,
    category: 'ChatGPT',
    thumbnail: 'https://picsum.photos/seed/chat/600/400',
    rating: 4.9,
    sales: 850,
    isTrending: true,
    driveLink: 'https://drive.google.com/prompts-v1'
  },
  {
    id: '3',
    title: 'Canva Social Media Kit',
    description: '500+ templates for Instagram, LinkedIn, and Twitter.',
    price: 99,
    category: 'Canva',
    thumbnail: 'https://picsum.photos/seed/canva/600/400',
    rating: 4.7,
    sales: 320,
    isTrending: true,
    driveLink: 'https://drive.google.com/canva-kit'
  },
  {
    id: '4',
    title: 'Professional CV Bundle',
    description: '10 ATS-friendly resume templates for tech professionals.',
    price: 99,
    category: 'CV / Resume',
    thumbnail: 'https://picsum.photos/seed/cv/600/400',
    rating: 4.5,
    sales: 210,
    driveLink: 'https://drive.google.com/cv-bundle'
  },
  {
    id: '5',
    title: 'Digital Marketing Mastery e-Book',
    description: 'The ultimate guide to scaling your online presence.',
    price: 99,
    category: 'e-Book',
    thumbnail: 'https://picsum.photos/seed/ebook/600/400',
    rating: 5.0,
    sales: 540,
    isBestSeller: true,
    driveLink: 'https://drive.google.com/marketing-mastery'
  },
  {
    id: '6',
    title: 'WordPress SaaS Landing Page',
    description: 'High-conversion Elementor template for SaaS products.',
    price: 99,
    category: 'WordPress',
    thumbnail: 'https://picsum.photos/seed/wp/600/400',
    rating: 4.6,
    sales: 88,
    driveLink: 'https://drive.google.com/wp-saas'
  },
  {
    id: '7',
    title: 'Premium Stock Photo Bundle',
    description: '100+ high-res nature and business stock images.',
    price: 99,
    category: 'Stock Image',
    thumbnail: 'https://picsum.photos/seed/stock/600/400',
    rating: 4.9,
    sales: 150,
    isTrending: true,
    driveLink: 'https://drive.google.com/stock-photos'
  },
  {
    id: '8',
    title: 'Email Marketing Sequences',
    description: 'Proven cold email and newsletter templates.',
    price: 99,
    category: 'Email',
    thumbnail: 'https://picsum.photos/seed/email/600/400',
    rating: 4.4,
    sales: 430,
    driveLink: 'https://drive.google.com/email-sequences'
  }
];

export const INITIAL_ORDERS: Order[] = [
  { id: 'ORD-101', customerName: 'Rohan Sharma', customerEmail: 'rohan@gmail.com', productId: '1', productTitle: 'Modern AI Chatbot Template', amount: 99, status: 'success', date: '2024-05-16 11:00' },
  { id: 'ORD-102', customerName: 'Sneha Patil', customerEmail: 'sneha@yahoo.com', productId: '2', productTitle: 'Ultimate ChatGPT Prompt Pack', amount: 99, status: 'pending', date: '2024-05-16 12:30' },
];

export const INITIAL_STORE_CONFIG: Digital99StoreConfig = {
  hero: { topText: "Digital 99 Store Premium", title: "Best Digital Products at 99/- Only", description: "High-quality digital assets.", btnText: "Start Exploring", features: ["Instant Delivery", "Lifetime Access"] },
  browse: { title: "Browse Collections", description: "Categories tailored for creators.", btnText: "View All Products" },
  whyChoose: { title: "Why Trust Us", description: "We provide value.", cards: [{ id: '1', title: "Reliability", description: "10k+ users.", icon: "Shield" }] },
  newsletter: { title: "Join VIP Circle", description: "Get weekly updates.", btn1Text: "Subscribe", btn2Text: "WhatsApp" },
  categories: INITIAL_CATEGORIES,
  products: INITIAL_PRODUCTS,
  orders: INITIAL_ORDERS,
  payouts: INITIAL_PAYOUTS,
  emailLogs: [],
  settings: INITIAL_SITE_SETTINGS
};
