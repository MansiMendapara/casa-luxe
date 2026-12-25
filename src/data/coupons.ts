import type { Coupon } from '@/types';

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'CASALUXE10',
    description: '10% off demonstration orders above ₹25,000',
    type: 'percentage',
    value: 10,
    minSubtotal: 25000,
    active: true,
  },
  {
    code: 'WELCOME2500',
    description: '₹2,500 off orders above ₹15,000',
    type: 'fixed',
    value: 2500,
    minSubtotal: 15000,
    active: true,
  },
  {
    code: 'ROOM15',
    description: '15% off curated room investments above ₹80,000',
    type: 'percentage',
    value: 15,
    minSubtotal: 80000,
    active: true,
  },
];
