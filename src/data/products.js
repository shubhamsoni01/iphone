import { CATALOG } from '../../server/catalog.js';

export const PRODUCTS = CATALOG;

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const SPECIAL_OFFERS = [
  {
    id: 'bank-cashback',
    badge: 'Bank Offer',
    title: 'Instant ₹5,000 Cashback',
    description: 'Available on eligible HDFC, ICICI, and Axis Bank cards at checkout.',
    highlight: 'Valid on iPhone 17 & 16 Series',
  },
  {
    id: 'no-cost-emi',
    badge: 'Flexible EMI',
    title: 'No-Cost EMI up to 12 Months',
    description: 'Split your purchase into effortless monthly instalments via Razorpay.',
    highlight: '0% Interest • Instant Approval',
  },
  {
    id: 'free-delivery',
    badge: 'Express Shipping',
    title: 'Complimentary Insured Delivery',
    description: 'Tamper-proof, insured doorstep delivery across major Indian cities.',
    highlight: 'Dispatched within 24 hours',
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: 'Ananya Deshmukh',
    city: 'Pune',
    model: 'iPhone 17 Pro Max (256GB)',
    rating: 5,
    comment:
      'Cleanest buying experience. Ordered in the morning, received a sealed unit with proper GST invoice the next day.',
  },
  {
    id: 2,
    name: 'Vikramaditya Rao',
    city: 'Hyderabad',
    model: 'iPhone 17 Pro (256GB)',
    rating: 5,
    comment:
      'The transparent pricing and instant Razorpay UPI checkout made it effortless. Packaging was spotless.',
  },
  {
    id: 3,
    name: 'Neha Kulkarni',
    city: 'Bengaluru',
    model: 'iPhone 16 Pro Max (256GB)',
    rating: 5,
    comment:
      'Saved ₹20,000 on the iPhone 16 Pro Max compared to launch MRP. Genuine product and great support.',
  },
];

export const FAQS = [
  {
    q: 'Are all iPhones brand new and factory sealed?',
    a: 'Yes. Every device sold at iPhone Store is 100% brand new, factory sealed, and includes a valid GST tax invoice.',
  },
  {
    q: 'What payment methods are supported at checkout?',
    a: 'We use Razorpay secure checkout supporting UPI (Google Pay, PhonePe, Paytm), Credit & Debit Cards, Net Banking, and EMI options.',
  },
  {
    q: 'How long does delivery take in India?',
    a: 'Orders placed before 4:00 PM IST are dispatched the same day. Metro deliveries typically arrive within 1–2 business days.',
  },
  {
    q: 'Can I change storage or color after adding to cart?',
    a: 'Yes, you can adjust quantity or remove and re-add configurations directly in the slide-over cart drawer before checkout.',
  },
];
