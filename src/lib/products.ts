
import { PlaceHolderImages } from './placeholder-images';

export type Product = {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  rating: number;
  category: string;
  image: string;
  description: string;
  affiliateUrl: string;
  specs: string[];
};

export const CATEGORIES = ['Tech', 'Home', 'Fashion', 'Health'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Precision ANC Wireless Headphones',
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    category: 'Tech',
    image: PlaceHolderImages.find(img => img.id === 'prod-1')?.imageUrl || '',
    description: 'Experience unparalleled sound quality with our flagship noise-canceling headphones. Perfect for deep focus or immersive travel.',
    affiliateUrl: 'https://amazon.com/dp/placeholder1',
    specs: ['40h Battery Life', 'Active Noise Cancellation', 'Hi-Res Audio', 'Bluetooth 5.3']
  },
  {
    id: '2',
    title: 'Titanium Series Smartwatch Gen 5',
    price: 189.00,
    originalPrice: 220.00,
    rating: 4.5,
    category: 'Tech',
    image: PlaceHolderImages.find(img => img.id === 'prod-2')?.imageUrl || '',
    description: 'A masterpiece of engineering and style. Track your health, notifications, and goals with a stunning AMOLED display.',
    affiliateUrl: 'https://amazon.com/dp/placeholder2',
    specs: ['Always-On Display', 'Waterproof 50m', 'Sleep Tracking', 'GPS Integrated']
  },
  {
    id: '3',
    title: 'Artisan Mechanical Keyboard',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.9,
    category: 'Tech',
    image: PlaceHolderImages.find(img => img.id === 'prod-3')?.imageUrl || '',
    description: 'Designed for enthusiasts who demand tactile feedback and minimalist aesthetics. Hot-swappable switches included.',
    affiliateUrl: 'https://amazon.com/dp/placeholder3',
    specs: ['RGB Lighting', 'Aluminum Frame', 'USB-C Charging', 'Wireless/Wired Mode']
  },
  {
    id: '4',
    title: 'Minimalist LED Desk Luminaire',
    price: 75.00,
    originalPrice: 99.00,
    rating: 4.7,
    category: 'Home',
    image: PlaceHolderImages.find(img => img.id === 'prod-4')?.imageUrl || '',
    description: 'Elegant lighting for the modern home office. Adjustable temperature and brightness to reduce eye strain.',
    affiliateUrl: 'https://amazon.com/dp/placeholder4',
    specs: ['Touch Controls', '5 Color Modes', 'Timer Function', 'Dimmable']
  }
];
