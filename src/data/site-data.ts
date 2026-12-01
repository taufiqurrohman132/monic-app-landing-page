import type {
  NavItem,
  PillFeature,
  AudienceTab,
  BentoFeature,
  PersonaFeature,
  Testimonial,
  PricingPlan,
  FaqItem,
  HowItWorksStep,
  BlogPost,
  FooterLinkGroup,
  SiteMetadata,
} from '../types/landing';

export const siteMetadata: SiteMetadata = {
  name: 'Travexa',
  tagline: 'The Future of Travel Intelligence & Well-being',
  description:
    'Don’t just book your trip—quantify it. Railtable synchronizes your itinerary with your biometrics to show the true pulse of your travel.',
  year: 2026,
};

export const navItems: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'About Us', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const pillFeatures: PillFeature[] = [
  { id: 'discovery', title: 'Seamless Discovery', icon: 'discovery' },
  { id: 'impact', title: 'Live Impact Tracking', icon: 'activity' },
  { id: 'budget', title: 'Smart Budget Planner', icon: 'wallet' },
  { id: 'safety', title: 'Real-time Safety Alerts', icon: 'shield-alert' },
  { id: 'gems', title: 'Authentic Local Gems', icon: 'sparkles' },
  { id: 'maps', title: 'Offline Maps & Guides', icon: 'map' },
];

export const audienceTabs: AudienceTab[] = [
  { id: 'solo', label: 'Solo Travelers' },
  { id: 'nomads', label: 'Digital Nomads' },
  { id: 'adventure', label: 'Adventure Seekers' },
  { id: 'food', label: 'Food Explorers' },
  { id: 'hikers', label: 'Hikers' },
];

export const personaFeatures: Record<string, PersonaFeature> = {
  solo: {
    id: 'solo',
    name: 'Solo Explorers',
    description: 'Whether you are chasing sunsets or hitting business milestones, Railtable adapts to your unique rhythm and pace.',
    quote: 'For those who crave deep discovery, local authenticity, and seamless safety while on the move.',
    statValue: '94%',
    statLabel: 'Journey Satisfaction',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1600&q=80',
  },
  nomads: {
    id: 'nomads',
    name: 'Digital Nomads',
    description: 'Seamlessly shift between high-speed Wi-Fi hubs, co-working spaces, and scenic rooftop evenings.',
    quote: 'Optimized schedules that protect deep work hours and highlight vibrant after-hours community events.',
    statValue: '98%',
    statLabel: 'Work-Life Travel Sync',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80',
  },
  family: {
    id: 'family',
    name: 'Family Adventurers',
    description: 'Stress-free coordination for multi-generation trips with kid-friendly paces and safety zones.',
    quote: 'Curated itineraries that keep toddlers rested, teens engaged, and parents genuinely relaxed.',
    statValue: '91%',
    statLabel: 'Parent Peace of Mind',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80',
  },
  privacy: {
    id: 'privacy',
    name: 'Fitness Travelers',
    description: 'Pacing, recovery and elevation insights synced with your wearable on every route.',
    quote: 'Routes that respect your training load, with recovery nudges and fuel stops placed exactly where you need them.',
    statValue: '96%',
    statLabel: 'Goal Completion Rate',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
  },
};

export const bentoFeatures: BentoFeature[] = [
  {
    id: 'ai-planner',
    tag: 'AI-Powered Trip Planner',
    title: 'Smart Advice Day and Night',
    description: 'Smart advice day and night with AI that adapts seamlessly to your ongoing itinerary and energy levels.',
    badge: 'Tokyo Ready',
    variant: 'large',
  },
  {
    id: 'safety-alerts',
    tag: 'Proactive Safety Alerts',
    title: 'Instant Environmental Awareness',
    description: 'Get real-time weather, crowd levels, and safety notifications before venturing into unfamiliar territory.',
    badge: 'Real-Time',
    variant: 'card',
  },
  {
    id: 'budget-mgmt',
    tag: 'Smart Budget Management',
    title: 'Spend With Absolute Clarity',
    description: 'Set your trip limits and let Travexa optimize flights, dining, and local experiences to your wallet.',
    badge: 'Auto Sync',
    variant: 'card',
  },
  {
    id: 'emergency-hub',
    tag: '24/7 Emergency Hub',
    title: 'Always Connected to Safety',
    description: 'One-touch local emergency dispatch, Embassy contacts, and verified medical clinic coordinates offline.',
    badge: '1-Tap SOS',
    variant: 'card',
  },
];

export const travelerPhotos = [
  {
    id: '1',
    name: 'Marcus T.',
    role: 'Urban Explorer',
    location: 'Florence, Italy',
    quote: 'The AI route sync in Florence: Urban navigation feels completely seamless and effortless.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    id: '2',
    name: 'Sarah K.',
    role: 'Alpine Photographer',
    location: 'Swiss Alps',
    quote: 'Discovered hidden ridges at golden hour that aren’t mapped on regular guides.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    id: '3',
    name: 'Elena & Lucas',
    role: 'Digital Nomad Duo',
    location: 'Kyoto, Japan',
    quote: 'Found secluded tea houses and peaceful temple pathways with zero tourist crowds.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    id: '4',
    name: 'Kenji Sato',
    role: 'Culinary Explorer',
    location: 'San Sebastian, Spain',
    quote: 'Every pintxo bar recommendation was culinary perfection.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Marcus T',
    handle: 'Hiker & Cyclist',
    role: 'Hiker & Cyclist',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    title: 'The Solo Explorer',
    content:
      'Discovered breathtaking trail routes in the Alps that were completely off the grid. This app turns every journey into a personal training session.',
    rating: 5,
    date: 'March 13, 2014',
  },
  {
    id: 'rev-2',
    name: 'David K',
    handle: 'Photography Pro',
    role: 'Photography Pro',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
    title: 'The Solo Explorer',
    content:
      'The Golden Hour tracker is a game-changer. My travel photos have never looked more professional!',
    rating: 5,
    date: 'May 12, 2019',
  },
  {
    id: 'rev-3',
    name: 'Liam W.',
    handle: 'Backpacker',
    role: 'Backpacker',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
    title: 'Simply Accurate',
    content:
      'Fast, smart, and accurate. The only travel app I’ll ever need.',
    rating: 5,
    date: 'November 28, 2015',
  },
  {
    id: 'rev-4',
    name: 'Ethan H.',
    handle: 'Tech Explorer',
    role: 'Tech Explorer',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=120&q=80',
    title: 'Seamless Sync',
    content:
      'The AI route sync between my laptop and phone is flawless. Makes urban exploring so much easier.',
    rating: 5,
    date: 'November 7, 2017',
  },
  {
    id: 'rev-5',
    name: 'Ryan S.',
    handle: 'Budget Traveler',
    role: 'Budget Traveler',
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=120&q=80',
    title: 'No More Math',
    content:
      'Planning for a family of five is usually a nightmare, but the Group Mission feature made it effortless. We tracked every expense and found kid-friendly spots instantly.',
    rating: 5,
    date: 'October 24, 2018',
  },
  {
    id: 'rev-6',
    name: 'Alexander V',
    handle: 'Global Nomad',
    role: 'Global Nomad',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    title: 'Peace of Mind',
    content:
      'The Safety Shield gave me peace of mind while navigating unfamiliar cities at night. Real-time risk alerts and offline access are features I can’t live without anymore.',
    rating: 5,
    date: 'July 14, 2015',
  },
  {
    id: 'rev-7',
    name: 'Lucas F.',
    handle: 'Fitness Athlete',
    role: 'Fitness Athlete',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    title: 'Unreal Recommendations',
    content:
      'Found secluded hot springs in Hokkaido and untouched backcountry spots that made the trip historic.',
    rating: 5,
    date: 'June 2, 2016',
  },
  {
    id: 'rev-8',
    name: 'Oliver G',
    handle: 'Adventure Guide',
    role: 'Adventure Guide',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    title: 'Authentic Discovery',
    content:
      'Local insights are unmatched. It feels like having a private, deeply knowledgeable historian by your side.',
    rating: 5,
    date: 'April 9, 2018',
  },
  {
    id: 'rev-9',
    name: 'Theodore J.',
    handle: 'Tech Nomad',
    role: 'Tech Nomad',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
    title: 'Seamless Flow',
    content:
      'Ultra-clean UI and remarkably low battery consumption during long transit and airport navigation days.',
    rating: 5,
    date: 'August 21, 2017',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Essential tools for casual explorers.',
    monthlyPrice: 0,
    annualPrice: 0,
    popular: false,
    features: [
      'Unlimited Destination Search.',
      'Basic AI Itinerary (up to 3 days).',
      'Local Gems & Food Recommendations.',
      'Basic Live Impact Tracking',
      'Standard Weather Alerts.',
    ],
    ctaText: 'Get Started',
    ctaVariant: 'outline',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Built for frequent travelers.',
    monthlyPrice: 9.99,
    annualPrice: 8.49,
    popular: true,
    features: [
      'Everything in Basic.',
      'Extended AI Itinerary (Full trip duration).',
      'Offline Maps & Guides.',
      'Real-time Price Drop Alerts (Flights & Hotels).',
      'Ad-free Experience.',
    ],
    ctaText: 'Get Started',
    ctaVariant: 'primary',
  },
  {
    id: 'elite',
    name: 'Elite',
    description: 'Ultimate global power.',
    monthlyPrice: 19.99,
    annualPrice: 16.99,
    popular: false,
    features: [
      'Everything in Pro.',
      'Multi-user Collaboration',
      '24/7 Premium Human Concierge.',
      'Exclusive Hidden Gem Access (Invite only).',
      'Unlimited Trip Journal Storage (Cloud Backup).',
    ],
    ctaText: 'Get Started',
    ctaVariant: 'outline',
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: "Can I customize the AI's suggested routes?",
    answer:
      'Absolutely. You can drag and drop locations, add manual stops, or tell the AI to prioritize specific interests like "fitness trails" or "budget eats."',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    question: 'How does the AI plan my trip?',
    answer:
      'Travexa synthesizes millions of verified local data points, weather trends, transit schedules, and your biometric rhythm to construct a balanced, fatigue-free day-by-day plan.',
  },
  {
    id: 'faq-3',
    question: 'Can I use the app offline while traveling?',
    answer:
      'Yes! With Pro and Elite plans, your entire itinerary, high-resolution vector maps, tickets, and emergency contacts are downloaded locally with full offline search and GPS tracking.',
  },
  {
    id: 'faq-4',
    question: 'Is the "Hidden Gem" data really authentic?',
    answer:
      'Every recommended hidden gem undergoes double verification: verified geo-tag filtering to remove tourist traps, plus confirmation from our on-ground community of verified resident contributors.',
  },
  {
    id: 'faq-5',
    question: 'How accurate are the weather and safety alerts?',
    answer:
      'Our radar integration taps into hyperlocal meteorological services and official governmental safety feeds, refreshing every 90 seconds to alert you before bad weather strikes.',
  },
  {
    id: 'faq-6',
    question: 'Can I share my trip journal with friends?',
    answer:
      'Yes, you can generate private shared links, export visual travel maps, or invite friends to edit and vote on activities collaboratively.',
  },
  {
    id: 'faq-7',
    question: 'What exactly is the "Safety Shield" feature?',
    answer:
      'Safety Shield provides an emergency beacon with 1-tap SOS coordinates sent to loved ones, automated check-in timers when exploring alone, and instant routing to the closest verified hospital or embassy.',
  },
  {
    id: 'faq-8',
    question: 'How do I access the "Golden Hour" tracker?',
    answer:
      'The Golden Hour tool is built right into your daily view, pinpointing precise blue hour, golden hour, and twilight minutes calculated by your exact GPS elevation and horizon angle.',
  },
  {
    id: 'faq-9',
    question: 'Does the app support group currency conversion?',
    answer:
      'Yes! Travexa provides live foreign exchange calculation and automated group expense splitting with receipt scanning, working seamlessly even while offline.',
  },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: 1,
    title: 'Explore New Vibes',
    badge: '1. Explore New Vibes',
    description:
      'Select travel styles tailored to your unique personal needs.',
    details: ['Select mood & pace', 'Curated authentic routes', 'Smart hotel suggestions'],
  },
  {
    number: 2,
    title: 'Intelligent Booking Hub',
    badge: '2. Intelligent Booking Hub',
    description:
      'Manage all your reservations in one streamlined, optimized pipeline.',
    details: ['Unified reservations', 'Automatic price re-booking', 'Boarding pass wallet'],
  },
  {
    number: 3,
    title: 'Real-Time Smart Alerts',
    badge: '3. Real-Time Smart Alerts',
    description:
      'Command your path with instant flight, weather, and safety updates.',
    details: ['Hyperlocal weather radar', 'Gate & delay updates', 'Fatigue-aware adjustments'],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    category: 'Safety First',
    title: 'The Insider’s Guide to Finding Luxury Budget Retreats',
    date: 'May 22, 2025',
    readTime: '4 Min to read',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    href: '#',
  },
  {
    id: 'post-2',
    category: 'Community',
    title: 'The Best Time to Visit Top Global Destinations.',
    date: 'May 22, 2025',
    readTime: '6 Min to read',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    href: '#',
  },
  {
    id: 'post-3',
    category: 'Hidden Gems',
    title: 'Preparing Your Child for Their First Camp Adventure',
    date: 'May 22, 2025',
    readTime: '4 Min to read',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80',
    href: '#',
  },
];

export const footerLinks: FooterLinkGroup[] = [
  {
    title: 'Pages',
    links: [
      { label: 'Home', href: '#' },
      { label: 'Features', href: '#features' },
      { label: 'About Us', href: '#about' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Utility',
    links: [
      { label: 'Style Guide', href: '#' },
      { label: '404 Page', href: '#' },
      { label: 'Change Log', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
    ],
  },
];
