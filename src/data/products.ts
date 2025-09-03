import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 299,
    originalPrice: 399,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Electronics',
    description: 'Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation and 30-hour battery life.',
    rating: 4.8,
    reviews: 124,
    inStock: true,
    tags: ['wireless', 'noise-cancelling', 'premium']
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 249,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Electronics',
    description: 'Track your fitness goals with GPS, heart rate monitoring, and smart notifications in a sleek design.',
    rating: 4.6,
    reviews: 89,
    inStock: true,
    tags: ['fitness', 'smartwatch', 'gps']
  },
  {
    id: '3',
    name: 'Minimalist Leather Wallet',
    price: 79,
    image: 'https://images.pexels.com/photos/6963098/pexels-photo-6963098.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Accessories',
    description: 'Handcrafted from premium leather with RFID blocking technology and minimalist design.',
    rating: 4.9,
    reviews: 203,
    inStock: true,
    tags: ['leather', 'rfid', 'minimalist']
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    price: 45,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Clothing',
    description: 'Soft, breathable organic cotton t-shirt with a comfortable fit and sustainable production.',
    rating: 4.5,
    reviews: 156,
    inStock: true,
    tags: ['organic', 'cotton', 'sustainable']
  },
  {
    id: '5',
    name: 'Professional Camera Lens',
    price: 899,
    originalPrice: 1099,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Photography',
    description: 'Professional-grade 85mm lens with fast autofocus and exceptional image quality for portraits and landscapes.',
    rating: 4.9,
    reviews: 67,
    inStock: true,
    tags: ['photography', 'professional', 'lens']
  },
  {
    id: '6',
    name: 'Artisan Coffee Beans',
    price: 24,
    image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Food & Beverage',
    description: 'Single-origin arabica beans roasted to perfection with notes of chocolate and caramel.',
    rating: 4.7,
    reviews: 312,
    inStock: true,
    tags: ['coffee', 'artisan', 'single-origin']
  },
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    price: 399,
    image: 'https://images.pexels.com/photos/586958/pexels-photo-586958.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Furniture',
    description: 'Premium ergonomic office chair with lumbar support and adjustable height for all-day comfort.',
    rating: 4.4,
    reviews: 78,
    inStock: true,
    tags: ['ergonomic', 'office', 'comfort']
  },
  {
    id: '8',
    name: 'Wireless Charging Pad',
    price: 49,
    image: 'https://images.pexels.com/photos/4526414/pexels-photo-4526414.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Electronics',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices with LED indicator.',
    rating: 4.3,
    reviews: 145,
    inStock: true,
    tags: ['wireless', 'charging', 'qi']
  },
  {
    id: '9',
    name: 'Designer Sunglasses',
    price: 189,
    originalPrice: 249,
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Accessories',
    description: 'Premium designer sunglasses with UV protection and polarized lenses in a timeless style.',
    rating: 4.6,
    reviews: 234,
    inStock: true,
    tags: ['sunglasses', 'designer', 'uv-protection']
  },
  {
    id: '10',
    name: 'Bluetooth Speaker',
    price: 129,
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Electronics',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design for outdoor adventures.',
    rating: 4.5,
    reviews: 187,
    inStock: true,
    tags: ['bluetooth', 'waterproof', 'portable']
  },
  {
    id: '11',
    name: 'Premium Backpack',
    price: 159,
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Accessories',
    description: 'Durable travel backpack with multiple compartments and laptop sleeve for digital nomads.',
    rating: 4.7,
    reviews: 98,
    inStock: true,
    tags: ['backpack', 'travel', 'laptop']
  },
  {
    id: '12',
    name: 'Yoga Mat',
    price: 69,
    image: 'https://images.pexels.com/photos/3822356/pexels-photo-3822356.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Fitness',
    description: 'Non-slip yoga mat with extra cushioning and eco-friendly materials for your practice.',
    rating: 4.8,
    reviews: 267,
    inStock: true,
    tags: ['yoga', 'eco-friendly', 'fitness']
  }
];

export const categories = [
  'All',
  'Electronics',
  'Clothing',
  'Accessories',
  'Photography',
  'Food & Beverage',
  'Furniture',
  'Fitness'
];