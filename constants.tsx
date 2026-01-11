
import React from 'react';
import { 
  Utensils, Bus, ShoppingBag, Receipt, HeartPulse, 
  GraduationCap, Ticket, LayoutGrid, Coffee, Home, 
  Smartphone, Car, Briefcase, Gift, Heart, Plane,
  Camera, Zap, Monitor, Dumbbell
} from 'lucide-react';

export const ICON_LIBRARY: Record<string, any> = {
  Utensils, Bus, ShoppingBag, Receipt, HeartPulse, 
  GraduationCap, Ticket, LayoutGrid, Coffee, Home, 
  Smartphone, Car, Briefcase, Gift, Heart, Plane,
  Camera, Zap, Monitor, Dumbbell
};

export const DEFAULT_CATEGORIES = [
  { id: '1', label: 'খাদ্য', iconName: 'Utensils', color: '#f97316' },
  { id: '2', label: 'যাতায়াত', iconName: 'Bus', color: '#0ea5e9' },
  { id: '3', label: 'কেনাকাটা', iconName: 'ShoppingBag', color: '#f43f5e' },
  { id: '4', label: 'বিল', iconName: 'Receipt', color: '#10b981' },
  { id: '5', label: 'চিকিৎসা', iconName: 'HeartPulse', color: '#ef4444' },
];

export const DEFAULT_PROFILE = {
  name: 'ব্যবহারকারী',
  monthlyIncome: 50000,
  monthlyBudget: 35000,
  currency: '৳',
  categories: DEFAULT_CATEGORIES
};

export const CURRENCIES = ['৳', '$', '€', '£', '₹'];
