import { ServiceCategory, PricingTier, StatItem, FAQItem, SocialLink } from '../types';

export const CANONICAL_URL = 'https://www.dronebugtech.shop';
export const SHARE_URL = CANONICAL_URL;

export const BRAND = {
  name: 'DroneBug Technologies & Services',
  shortName: 'DroneBug',
  email: 'dronebugtechnologies@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=dronebugtechnologies@gmail.com&su=DroneBug%20Sales%20Enquiry',
  logoUrl: '/logo-small.webp',
  logoRemoteUrl: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/0c4da263-4d37-4170-af3f-87521929e9a2/1787687568457_Dronebug_2026_rebranded_logo.png',
  smedanCertUrl: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/0c4da263-4d37-4170-af3f-87521929e9a2/1787687601669_DroneBug_SMEDAN_CERTIFICATE.pdf',
  shareUrl: SHARE_URL,
  canonicalUrl: CANONICAL_URL,
  domain: 'www.dronebugtech.shop',
};

export const SALES_WHATSAPP_NUMBER = '2347035716349';
export const SALES_EMAIL = 'dronebugtechnologies@gmail.com';

export function salesWhatsappUrl(message: string): string {
  return `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function salesGmailUrl(subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SALES_EMAIL,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function salesMessage(tierName: string, price: string): string {
  return `Hello DroneBug, I would like to order ${tierName} at ${price}. Please send me the next steps.`;
}

export const WHATSAPP_URL = salesWhatsappUrl('Hello DroneBug, I would like to speak with your sales team.');

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'WhatsApp', url: salesWhatsappUrl('Hello DroneBug, I would like to speak with your sales team.'), icon: 'WhatsApp' },
  { name: 'Gmail', url: BRAND.gmailComposeUrl, icon: 'Gmail' },
  { name: 'GitHub', url: 'https://github.com/ABugDrone', icon: 'GithubLogo' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100085447531492', icon: 'FacebookLogo' },
];

export const STATS: StatItem[] = [
  { value: '10+', label: 'Years Engineering Experience', icon: 'ClockCounterClockwise' },
  { value: '5,000+', label: 'Satisfied Clients Supported', icon: 'UsersThree' },
  { value: '99.99%', label: 'Resolved Tech Problems', icon: 'CheckCircle' },
  { value: '40%+', label: 'Avg Client Cost Reduction', icon: 'TrendUp' },
];

export const SERVICES: ServiceCategory[] = [
  {
    id: 'desktop',
    name: 'Desktop Applications',
    icon: 'Monitor',
    description: 'Lightweight, cost-cutting desktop tools built for speed and reliability.',
    features: ['Rapid utility tools', 'Offline-first architecture', 'Minimal resource footprint', 'Cross-platform support'],
    color: 'from-sky-500 to-cyan-400',
  },
  {
    id: 'ai',
    name: 'AI & ML Solutions',
    icon: 'Brain',
    description: 'Custom AI models and smart automation — online and fully offline inference.',
    features: ['Local offline inference', 'Smart workflow automation', 'Custom model training', 'API integration'],
    color: 'from-violet-500 to-purple-400',
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    icon: 'DeviceMobileCamera',
    description: 'Native and cross-platform mobile apps designed for performance.',
    features: ['React Native / Flutter', 'Push notifications', 'Offline sync', 'App store deployment'],
    color: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'web',
    name: 'Fullstack Web',
    icon: 'GlobeHemisphereEastern',
    description: 'Modern web applications with responsive design and real-time capabilities.',
    features: ['React / Next.js', 'Real-time data', 'Responsive design', 'SEO optimized'],
    color: 'from-amber-500 to-orange-400',
  },
  {
    id: 'branding',
    name: 'Branding & Design',
    icon: 'PenNib',
    description: 'Complete brand identity, UI/UX design, and visual storytelling.',
    features: ['Logo & identity design', 'UI/UX prototyping', 'Brand guidelines', 'Marketing collateral'],
    color: 'from-rose-500 to-pink-400',
  },
  {
    id: 'education',
    name: 'Tech Education',
    icon: 'GraduationCap',
    description: 'Contract AI/ML and software engineering training programs.',
    features: ['Hands-on workshops', 'Corporate training', 'Curriculum design', 'Mentorship programs'],
    color: 'from-indigo-500 to-blue-400',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'dirms-starter',
    product: 'DIRMS Storebox',
    name: 'Starter',
    price: '₦30,000 - ₦60,000',
    period: 'one-time',
    badge: 'Fully offline',
    description:
      'One-time depending on business and use case. Technical support may or may not be included. All cloud services are additional fees to the Starter.',
    features: [
      'Fully offline, with no cloud backup',
      'Set up with your business name, receipts, reports and daily workflows',
      'Technical support may or may not be included',
      'Request extra offline features or workflows for your business',
      'Multi-branch use: each branch exports its daily report and sends it by WhatsApp or Gmail',
      'The main branch imports those reports to see all the information',
      'All cloud services are additional fees to the Starter',
    ],
  },
  {
    id: 'dirms-professional',
    product: 'DIRMS Storebox',
    name: 'Professional',
    price: '₦50,000',
    period: 'per year',
    badge: 'Cloud connected',
    highlighted: true,
    description: 'One business with cloud sync and a single admin phone that monitors the app from anywhere.',
    features: [
      'One business',
      'Cloud sync',
      'Monitor from one admin phone, anywhere',
    ],
  },
  {
    id: 'dirms-ultimate',
    product: 'DIRMS Storebox',
    name: 'Ultimate',
    price: '₦75,000',
    period: 'per year',
    badge: 'Cloud connected',
    description: 'Two to five business branches with cloud sync and one admin phone for monitoring from anywhere.',
    features: [
      'Two to five business branches',
      'Cloud sync',
      'Monitor from one mobile app, anywhere',
    ],
  },
  {
    id: 'dirms-royal-elite',
    product: 'DIRMS Storebox',
    name: 'Royal Elite',
    price: '₦100,000',
    period: 'per year',
    badge: 'Cloud connected',
    description: 'Six to ten business branches with cloud sync and one admin phone for monitoring from anywhere.',
    features: [
      'Six to ten business branches',
      'Cloud sync',
      'Monitor from one admin phone, anywhere',
    ],
  },
];

export const MYPETTY_PRICING: PricingTier[] = [
  {
    id: 'mypettytrading',
    product: 'MyPettyTrading',
    name: 'One business',
    price: '₦3,000',
    period: 'one-time',
    description: 'One business, completely offline on an Android phone.',
    features: [],
  },
  {
    id: 'mypettytrading-multi-user',
    product: 'MyPettyTrading',
    name: 'Multi-user unlock',
    price: '₦10,000',
    period: 'one-time addition',
    description: 'Add extra users in one store. Added to the MyPettyTrading licence.',
    features: [],
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do branches share information on the Starter plan?',
    answer: 'Starter works completely offline. Each branch exports its daily report and sends the file to the main branch through WhatsApp or Gmail. The main branch imports those reports and sees all the information in one place.',
  },
  {
    question: 'Which DIRMS Storebox plans include cloud sync?',
    answer: 'Professional covers one business, Ultimate covers two to five branches, and Royal Elite covers six to ten branches. All three include cloud sync and monitoring from one admin phone, anywhere.',
  },
  {
    question: 'Can you build offline software for a specific workflow?',
    answer: 'Yes. We build lightweight tools that run on the hardware a business already owns. Starter can be customised with your business name, receipts, reports and the offline workflows you use.',
  },
  {
    question: 'Is DroneBug officially registered?',
    answer: 'Yes. DroneBug Technologies is a verified micro-enterprise registered with SMEDAN (Small and Medium Enterprises Development Agency of Nigeria). You can view our official certificate below.',
  },
  {
    question: 'How do I place an order?',
    answer: 'Choose a plan and use the message icons on the pricing page to tell us what you need. We confirm the order and send you the next steps.',
  },
];