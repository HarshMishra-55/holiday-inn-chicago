
import React from 'react';
import { 
  Wifi, 
  ParkingCircle, 
  Waves, 
  Dumbbell, 
  Coffee, 
  ShieldCheck, 
  Utensils, 
  Briefcase 
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Rooms & Suites', path: '/rooms' },
  { label: 'Amenities', path: '/amenities' },
  { label: 'Dining', path: '/dining' },
  { label: 'Offers', path: '/offers' },
  { label: 'Meetings & Events', path: '/meetings' },
  { label: 'Local Area', path: '/local-area' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const TRUST_FEATURES = [
  { label: 'IHG One Rewards', icon: <ShieldCheck className="w-6 h-6" /> },
  { label: 'Free Parking', icon: <ParkingCircle className="w-6 h-6" /> },
  { label: 'Free Wi-Fi', icon: <Wifi className="w-6 h-6" /> },
  { label: 'Indoor Pool', icon: <Waves className="w-6 h-6" /> },
  { label: 'Fitness Center', icon: <Dumbbell className="w-6 h-6" /> },
];

export const ROOMS_DATA = [
  {
    id: 'standard-king',
    name: 'Standard Room – King Bed',
    description: 'A spacious haven designed for restful nights and productive days.',
    size: '315–350 sq ft',
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1200',
    features: ['Plush King Bed', 'Work Desk', 'HDTV', 'Mini-fridge', 'Coffee Maker']
  },
  {
    id: 'standard-queen',
    name: 'Standard Room – Two Queen Beds',
    description: 'Perfect for families or groups, featuring two plush queen beds and premium linens.',
    size: '350–380 sq ft',
    imageUrl: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&q=80&w=1200',
    features: ['Two Queen Beds', 'Blackout Curtains', 'Ergonomic Chair', 'In-room Safe', 'HDTV']
  },
  {
    id: 'suites',
    name: 'Executive Suites',
    description: 'Elevate your stay with extra living space and premium amenities for a luxury experience.',
    size: '535 sq ft',
    imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200',
    features: ['Separate Living Area', 'Sofa Bed', 'Wet Bar', 'Luxury Bath Amenities', 'Enhanced Privacy']
  }
];

export const AMENITIES_LIST = [
  {
    title: 'Recreation',
    items: [
      { name: 'Indoor Heated Pool', detail: '6 AM – 10 PM daily access', icon: <Waves /> },
      { name: '24-Hour Fitness Center', detail: 'Treadmills, ellipticals, free weights', icon: <Dumbbell /> }
    ]
  },
  {
    title: 'Services',
    items: [
      { name: 'High-Speed Wi-Fi', detail: 'Complimentary across the hotel', icon: <Wifi /> },
      { name: 'Self-Parking', detail: 'Free on-site parking for all guests', icon: <ParkingCircle /> },
      { name: 'Laundry Facilities', detail: 'Same-day dry cleaning available', icon: <Briefcase /> }
    ]
  },
  {
    title: 'Business',
    items: [
      { name: 'Business Center', detail: '24-hour printing and copying', icon: <Briefcase /> },
      { name: 'Event Support', detail: 'On-site A/V and technical assistance', icon: <ShieldCheck /> }
    ]
  }
];
