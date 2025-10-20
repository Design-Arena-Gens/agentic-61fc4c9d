export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
  prime: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Apple AirPods Pro (2nd Generation)",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.7,
    reviews: 45823,
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio with dynamic head tracking",
    inStock: true,
    prime: true
  },
  {
    id: "2",
    name: "Samsung 55-Inch 4K Smart TV",
    price: 497.99,
    originalPrice: 699.99,
    rating: 4.5,
    reviews: 12456,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "Crystal UHD 4K Smart TV with Alexa Built-in, HDR, PurColor, Motion Xcelerator",
    inStock: true,
    prime: true
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 348.00,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 8934,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "Industry Leading Noise Canceling Bluetooth Headphones with Alexa Voice Control",
    inStock: true,
    prime: true
  },
  {
    id: "4",
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.6,
    reviews: 156789,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=500&fit=crop",
    category: "Home & Kitchen",
    description: "7-in-1 functionality: pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and warmer",
    inStock: true,
    prime: true
  },
  {
    id: "5",
    name: "Kindle Paperwhite (16 GB)",
    price: 139.99,
    rating: 4.7,
    reviews: 34567,
    image: "https://images.unsplash.com/photo-1592422746942-e6d895e6d7c7?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "6.8 display with adjustable warm light, up to 10 weeks battery life, waterproof",
    inStock: true,
    prime: true
  },
  {
    id: "6",
    name: "Levi's Men's 501 Original Fit Jeans",
    price: 59.50,
    originalPrice: 69.50,
    rating: 4.4,
    reviews: 23456,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
    category: "Fashion",
    description: "Classic straight fit jeans with button fly, sits at waist",
    inStock: true,
    prime: true
  },
  {
    id: "7",
    name: "Ninja Professional Blender",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviews: 67890,
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&h=500&fit=crop",
    category: "Home & Kitchen",
    description: "1000-Watt Base, 72 Oz Total Crushing Pitcher, Professional Blender for Shakes and Smoothies",
    inStock: true,
    prime: true
  },
  {
    id: "8",
    name: "Apple Watch Series 9 GPS",
    price: 399.00,
    rating: 4.8,
    reviews: 15678,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "45mm Midnight Aluminum Case with Midnight Sport Band, Fitness Tracker, Blood Oxygen & ECG apps",
    inStock: true,
    prime: true
  },
  {
    id: "9",
    name: "The North Face Borealis Backpack",
    price: 99.00,
    rating: 4.6,
    reviews: 8901,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    category: "Sports & Outdoors",
    description: "28L capacity, padded laptop sleeve, FlexVent suspension system for all-day comfort",
    inStock: true,
    prime: true
  },
  {
    id: "10",
    name: "Dyson V11 Torque Drive Cordless Vacuum",
    price: 569.99,
    originalPrice: 699.99,
    rating: 4.5,
    reviews: 12345,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&h=500&fit=crop",
    category: "Home & Kitchen",
    description: "High Torque cleaner head, intelligent cleaning modes, up to 60 minutes of run time",
    inStock: true,
    prime: true
  },
  {
    id: "11",
    name: "Fitbit Charge 6 Fitness Tracker",
    price: 159.95,
    rating: 4.4,
    reviews: 9876,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "Built-in GPS, Heart Rate Monitor, Sleep Tracking, 7+ Days Battery Life",
    inStock: true,
    prime: true
  },
  {
    id: "12",
    name: "Cuisinart Coffee Maker 14-Cup",
    price: 99.95,
    originalPrice: 129.95,
    rating: 4.5,
    reviews: 34567,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
    category: "Home & Kitchen",
    description: "Programmable, Glass Carafe, Brew Strength Control, Self Clean Function",
    inStock: true,
    prime: true
  },
  {
    id: "13",
    name: "Nike Air Max 270 Running Shoes",
    price: 150.00,
    rating: 4.6,
    reviews: 5678,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    category: "Fashion",
    description: "Men's Running Shoes with Max Air cushioning unit, breathable mesh upper",
    inStock: true,
    prime: true
  },
  {
    id: "14",
    name: "Canon EOS Rebel T7 DSLR Camera",
    price: 479.00,
    originalPrice: 549.99,
    rating: 4.7,
    reviews: 7890,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "24.1 Megapixel CMOS Sensor, Built-in Wi-Fi and NFC, Full HD videos",
    inStock: true,
    prime: true
  },
  {
    id: "15",
    name: "Anker PowerCore 20000mAh Power Bank",
    price: 49.99,
    rating: 4.7,
    reviews: 89012,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
    category: "Electronics",
    description: "Ultra-High Capacity Portable Charger, PowerIQ Technology, Fast Charging",
    inStock: true,
    prime: true
  },
  {
    id: "16",
    name: "Lodge Cast Iron Skillet 12-Inch",
    price: 34.90,
    rating: 4.8,
    reviews: 45678,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop",
    category: "Home & Kitchen",
    description: "Pre-Seasoned Cast Iron Skillet, Oven Safe Cookware, Even Heat Distribution",
    inStock: true,
    prime: true
  }
];

export const categories = [
  "All",
  "Electronics",
  "Home & Kitchen",
  "Fashion",
  "Sports & Outdoors"
];
