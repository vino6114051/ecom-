export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export const users: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    password: 'demo123',
    name: 'Demo User'
  },
  {
    id: '2',
    email: 'john@example.com',
    password: 'john123',
    name: 'John Doe'
  }
];

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'home',
    name: 'Home & Living',
    image: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    image: 'https://images.pexels.com/photos/2291004/pexels-photo-2291004.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'books',
    name: 'Books',
    image: 'https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'beauty',
    name: 'Beauty & Personal Care',
    image: 'https://images.pexels.com/photos/3373725/pexels-photo-3373725.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.',
    price: 199.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'electronics',
    stock: 45,
    rating: 4.5
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor, GPS, and water resistance. Track your health 24/7.',
    price: 299.99,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'electronics',
    stock: 32,
    rating: 4.7
  },
  {
    id: '3',
    name: '4K Camera',
    description: 'Professional mirrorless camera with 4K video recording and advanced autofocus system.',
    price: 1299.99,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'electronics',
    stock: 15,
    rating: 4.8
  },
  {
    id: '4',
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof speaker with 360-degree sound and 12-hour battery life.',
    price: 79.99,
    image: 'https://images.pexels.com/photos/8000621/pexels-photo-8000621.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'electronics',
    stock: 68,
    rating: 4.3
  },
  {
    id: '5',
    name: 'Leather Jacket',
    description: 'Genuine leather jacket with classic design. Perfect for any season and occasion.',
    price: 249.99,
    image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'fashion',
    stock: 25,
    rating: 4.6
  },
  {
    id: '6',
    name: 'Designer Sunglasses',
    description: 'UV protection sunglasses with polarized lenses and stylish frame design.',
    price: 159.99,
    image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'fashion',
    stock: 50,
    rating: 4.4
  },
  {
    id: '7',
    name: 'Running Shoes',
    description: 'Lightweight athletic shoes with superior cushioning and breathable mesh design.',
    price: 129.99,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'fashion',
    stock: 73,
    rating: 4.5
  },
  {
    id: '8',
    name: 'Canvas Backpack',
    description: 'Durable canvas backpack with laptop compartment and multiple pockets.',
    price: 59.99,
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'fashion',
    stock: 41,
    rating: 4.2
  },
  {
    id: '9',
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and auto-brew feature.',
    price: 89.99,
    image: 'https://images.pexels.com/photos/6266295/pexels-photo-6266295.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'home',
    stock: 35,
    rating: 4.4
  },
  {
    id: '10',
    name: 'Throw Pillows Set',
    description: 'Set of 4 decorative throw pillows with premium covers in modern designs.',
    price: 49.99,
    image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'home',
    stock: 92,
    rating: 4.1
  },
  {
    id: '11',
    name: 'Table Lamp',
    description: 'Modern LED table lamp with adjustable brightness and USB charging port.',
    price: 39.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'home',
    stock: 55,
    rating: 4.3
  },
  {
    id: '12',
    name: 'Area Rug',
    description: 'Soft plush area rug available in multiple sizes. Machine washable and stain resistant.',
    price: 149.99,
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'home',
    stock: 28,
    rating: 4.6
  },
  {
    id: '13',
    name: 'Yoga Mat',
    description: 'Extra thick exercise mat with carrying strap. Non-slip surface for all yoga practices.',
    price: 34.99,
    image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sports',
    stock: 67,
    rating: 4.5
  },
  {
    id: '14',
    name: 'Camping Tent',
    description: 'Waterproof 4-person tent with easy setup and excellent ventilation.',
    price: 179.99,
    image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sports',
    stock: 19,
    rating: 4.7
  },
  {
    id: '15',
    name: 'Dumbbell Set',
    description: 'Adjustable dumbbell set with weight range from 5-52.5 lbs per dumbbell.',
    price: 299.99,
    image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sports',
    stock: 23,
    rating: 4.8
  },
  {
    id: '16',
    name: 'Mountain Bike',
    description: '21-speed mountain bike with aluminum frame and front suspension.',
    price: 449.99,
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sports',
    stock: 12,
    rating: 4.6
  },
  {
    id: '17',
    name: 'Fiction Novel Set',
    description: 'Bestselling fiction trilogy in hardcover with beautiful dust jackets.',
    price: 54.99,
    image: 'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'books',
    stock: 38,
    rating: 4.7
  },
  {
    id: '18',
    name: 'Cookbook Collection',
    description: 'Set of 3 award-winning cookbooks featuring recipes from around the world.',
    price: 44.99,
    image: 'https://images.pexels.com/photos/4226881/pexels-photo-4226881.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'books',
    stock: 45,
    rating: 4.5
  },
  {
    id: '19',
    name: 'Self-Help Book',
    description: 'Transformative guide to personal development and achieving your goals.',
    price: 24.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAyj6ZVWbzlffOWIpG2Ld2Ud0ajBWHuF1g0A&s',
    category: 'books',
    stock: 87,
    rating: 4.4
  },
  {
    id: '20',
    name: 'Skincare Set',
    description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer.',
    price: 89.99,
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'beauty',
    stock: 52,
    rating: 4.6
  },
  {
    id: '21',
    name: 'Hair Dryer',
    description: 'Professional ionic hair dryer with multiple heat settings and cool shot button.',
    price: 69.99,
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'beauty',
    stock: 31,
    rating: 4.3
  },
  {
    id: '22',
    name: 'Makeup Brush Set',
    description: 'Professional 12-piece makeup brush set with premium synthetic bristles.',
    price: 39.99,
    image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'beauty',
    stock: 64,
    rating: 4.5
  }
];
