
import { Service, Package, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Massage Therapy',
    description: 'Ancient techniques blended with modern science to release deep-seated tension and restore flow.',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800',
    duration: '60 - 90 min',
    price: '$180'
  },
  {
    id: '2',
    title: 'Yoga & Mindfulness',
    description: 'Guided sessions in our panoramic pavilion to align breath, body, and spirit.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    duration: '75 min',
    price: '$65'
  },
  {
    id: '3',
    title: 'Detox Rituals',
    description: 'Full-body exfoliation and mineral-rich wraps to cleanse and rejuvenate your vitality.',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=800',
    duration: '120 min',
    price: '$250'
  },
  {
    id: '4',
    title: 'Facial & Skin Care',
    description: 'Organic botanical extracts and advanced hydration for a luminous, youthful glow.',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    duration: '60 min',
    price: '$150'
  }
];

export const PACKAGES: Package[] = [
  {
    id: '1',
    title: 'Weekend Escape',
    description: 'A focused retreat to hit the reset button and return to your center.',
    benefits: ['2 Nights Luxury Stay', 'Full Board Wellness Menu', '2 Signature Massages', 'Unlimited Yoga'],
    price: '$1,200',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '2',
    title: 'Rejuvenation Week',
    description: 'Our signature 7-day program for profound transformation and healing.',
    benefits: ['6 Nights Stay', 'Personal Health Consultation', 'Daily Spa Treatments', 'Meditation Workshops'],
    price: '$3,800',
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '3',
    title: 'Couples Sanctuary',
    description: 'Deepen your connection in a private oasis designed for two.',
    benefits: ['Private Suite', 'Champagne Wellness Brunch', 'Dual Massage Ritual', 'Starlit Bath Experience'],
    price: '$1,500 / night',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1000'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Elena Richardson',
    role: 'Wellness Enthusiast',
    quote: 'Aura is more than a spa; it\'s a portal to a better version of yourself. I left feeling lighter than air.',
    avatar: 'https://i.pravatar.cc/150?u=elena'
  },
  {
    id: '2',
    name: 'James Mercer',
    role: 'Creative Director',
    quote: 'The attention to detail and the sheer tranquility of the mountain setting is unparalleled.',
    avatar: 'https://i.pravatar.cc/150?u=james'
  },
  {
    id: '3',
    name: 'Sophie Chen',
    role: 'Yoga Instructor',
    quote: 'As a professional, I have high standards. Aura exceeded every single one of them.',
    avatar: 'https://i.pravatar.cc/150?u=sophie'
  }
];
