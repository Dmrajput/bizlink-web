import type { IconType } from 'react-icons';
import {
  HiOutlineChartBar,
  HiOutlineDevicePhoneMobile,
  HiOutlineTruck,
  HiOutlineUserGroup,
  HiOutlineCube,
  HiOutlineShieldCheck,
  HiOutlineReceiptPercent,
  HiOutlineUsers,
  HiOutlineDocumentText,
  HiOutlineMegaphone,
  HiOutlinePresentationChartLine,
  HiOutlineClock,
  HiOutlineSparkles,
} from 'react-icons/hi2';

export type Feature = {
  title: string;
  description: string;
  icon: IconType;
};

export type PricingPlan = {
  name: string;
  price: string;
  tagline: string;
  cta: string;
  popular?: boolean;
  features: string[];
};

export type Screenshot = {
  title: string;
  description: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  rating: string;
};

export type ComparisonRow = {
  label: string;
  traditional: string;
  bizlink: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navigation = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const heroBadges = ['Easy To Use', 'Mobile Friendly', 'Affordable Pricing'];

export const stats = [
  { label: 'Monthly active shops', value: 500, suffix: '+' },
  { label: 'Faster billing time', value: 68, suffix: '%' },
  { label: 'Reports saved daily', value: 24, suffix: '/7' },
];

export const features: Feature[] = [
  {
    title: 'Inventory Management',
    description: 'Track stock levels, alerts, and fast restocking from one clean dashboard.',
    icon: HiOutlineCube,
  },
  {
    title: 'Fast Billing',
    description: 'Create bills quickly with a mobile-friendly workflow that feels effortless.',
    icon: HiOutlineReceiptPercent,
  },
  {
    title: 'Sales Reports',
    description: 'See revenue patterns and daily trends with clear, simple analytics.',
    icon: HiOutlineChartBar,
  },
  {
    title: 'Customer Records',
    description: 'Keep customer histories, notes, and repeat order details organized.',
    icon: HiOutlineUserGroup,
  },
  {
    title: 'Multi Staff Access',
    description: 'Assign roles for team members and keep operations controlled.',
    icon: HiOutlineUsers,
  },
  {
    title: 'Order Tracking',
    description: 'Follow incoming and outgoing orders without messy manual tracking.',
    icon: HiOutlineTruck,
  },
  {
    title: 'Business Analytics',
    description: 'Turn everyday activity into useful insights for better decisions.',
    icon: HiOutlinePresentationChartLine,
  },
  {
    title: 'Daily Reports',
    description: 'Generate quick summaries for sales, stock, and customer movement.',
    icon: HiOutlineDocumentText,
  },
  {
    title: 'Mobile Access',
    description: 'Run the business from your phone with smooth, responsive controls.',
    icon: HiOutlineDevicePhoneMobile,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter Plan',
    price: '₹99/month',
    tagline: 'For shop owners starting with smart digital control.',
    cta: 'Start Starter',
    features: ['Stock Management', 'Sales Tracking', 'Basic Reports', 'Mobile Access'],
  },
  {
    name: 'Growth Plan',
    price: '₹299/month',
    tagline: 'The most popular choice for growing retail businesses.',
    cta: 'Choose Growth',
    popular: true,
    features: ['Everything in Starter', 'Advanced Reports', 'Multi Staff Access', 'Order Tracking', 'WhatsApp Support'],
  },
  {
    name: 'Premium Plan',
    price: '₹499/month',
    tagline: 'Best for multi-location businesses that want more control.',
    cta: 'Go Premium',
    features: ['Everything in Growth', 'Multi Shop Support', 'Priority Support', 'Backup & Restore', 'Future AI Features'],
  },
];

export const screenshots: Screenshot[] = [
  {
    title: 'Dashboard',
    description: 'Live business overview with sales and stock widgets.',
    image: 'https://placehold.co/1200x800/e8f1ff/0f3d7a?text=BizLink+Dashboard',
  },
  {
    title: 'Stock screen',
    description: 'Clear stock layout for rapid updates and tracking.',
    image: 'https://placehold.co/1200x800/f0f7ff/123a73?text=Stock+Screen',
  },
  {
    title: 'Billing screen',
    description: 'Fast billing UI for quick checkout and effortless receipts.',
    image: 'https://placehold.co/1200x800/eefbf6/0f766e?text=Billing+Screen',
  },
  {
    title: 'Reports screen',
    description: 'Easy-to-read charts that show daily and monthly performance.',
    image: 'https://placehold.co/1200x800/f8fbff/1d4ed8?text=Reports+Screen',
  },
  {
    title: 'Customer management',
    description: 'Store contact details, history, and repeat order notes safely.',
    image: 'https://placehold.co/1200x800/f4f7ff/1e3a8a?text=Customer+Management',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: 'BizLink made my business management simple.',
    name: 'Rajesh Patel',
    business: 'Grocery Store Owner',
    rating: '5.0',
  },
  {
    quote: 'Very affordable and easy to use.',
    name: 'Nirali Shah',
    business: 'Fashion Retail Shop',
    rating: '5.0',
  },
  {
    quote: 'Stock tracking became very fast.',
    name: 'Mukesh Soni',
    business: 'Wholesale Distributor',
    rating: '5.0',
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    label: 'Time saving',
    traditional: 'Manual entry slows the team down',
    bizlink: 'One-tap workflows speed up daily work',
  },
  {
    label: 'Less manual work',
    traditional: 'Paper notes and repeated updates',
    bizlink: 'Everything stays in one app',
  },
  {
    label: 'Accurate stock',
    traditional: 'Mismatch risk and forgotten counts',
    bizlink: 'Live stock visibility with clear alerts',
  },
  {
    label: 'Better reports',
    traditional: 'Difficult to calculate performance',
    bizlink: 'Simple dashboards with clear insights',
  },
  {
    label: 'Mobile access',
    traditional: 'You must stay at the counter',
    bizlink: 'Manage the business from anywhere',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'Is BizLink easy to use?',
    answer: 'Yes. The app is designed for shop owners who want a clear, fast, and simple workflow from day one.',
  },
  {
    question: 'Can I use it on mobile?',
    answer: 'Absolutely. BizLink is fully mobile-friendly and works smoothly on phones and tablets.',
  },
  {
    question: 'Is demo available?',
    answer: 'Yes. You can book a free demo and see how BizLink fits your store before you subscribe.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes. You can stop or change your plan whenever you need.',
  },
  {
    question: 'Is internet required?',
    answer: 'An internet connection is recommended for syncing data and backups, especially across devices.',
  },
];

export const quickLinks = navigation;

export const footerHighlights = [
  { label: 'WhatsApp Support', icon: HiOutlineMegaphone },
  { label: 'Daily Reports', icon: HiOutlineClock },
  { label: 'Easy Setup', icon: HiOutlineSparkles },
  { label: 'Secure Backups', icon: HiOutlineShieldCheck },
];

export const heroActions = {
  primary: 'Start Free Demo',
  secondary: 'Contact on WhatsApp',
};

export const whatsappLink = 'https://wa.me/917600829332?text=Hi%20BizLink%2C%20I%20want%20a%20free%20demo';
export const phoneNumber = '7600829332';
