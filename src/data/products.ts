export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  material?: string;
  gemstone?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Elegant Gold Necklace',
    price: 899.99,
    description: 'Stunning 18K gold necklace with intricate design, perfect for special occasions.',
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1602752250055-5ebb552fc3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2V8ZW58MXx8fHwxNzYzMzA1MjU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    reviews: 124,
    inStock: true,
    material: '18K Gold',
  },
  {
    id: '2',
    name: 'Diamond Solitaire Ring',
    price: 1299.99,
    description: 'Classic diamond solitaire ring with brilliant cut diamond, set in platinum.',
    category: 'Rings',
    image: 'https://images.unsplash.com/photo-1629201688905-697730d24490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcmluZyUyMGpld2Vscnl8ZW58MXx8fHwxNzYzMjg2OTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    reviews: 203,
    inStock: true,
    material: 'Platinum',
    gemstone: 'Diamond',
  },
  {
    id: '3',
    name: 'Silver Chain Bracelet',
    price: 249.99,
    description: 'Elegant sterling silver bracelet with delicate chain links.',
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1676291055501-286c48bb186f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBicmFjZWxldHxlbnwxfHx8fDE3NjMzNzEyNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    reviews: 89,
    inStock: true,
    material: 'Sterling Silver',
  },
  {
    id: '4',
    name: 'Pearl Drop Earrings',
    price: 349.99,
    description: 'Timeless pearl earrings with gold accents, perfect for any occasion.',
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1704957205218-d436eac4c607?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFybCUyMGVhcnJpbmdzfGVufDF8fHx8MTc2MzMxNDkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    reviews: 156,
    inStock: true,
    material: '14K Gold',
    gemstone: 'Pearl',
  },
  {
    id: '5',
    name: 'Luxury Rose Gold Watch',
    price: 1899.99,
    description: 'Premium rose gold watch with diamond-studded bezel and leather strap.',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NjMyODk1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    reviews: 78,
    inStock: true,
    material: 'Rose Gold',
  },
  {
    id: '6',
    name: 'Emerald Pendant Necklace',
    price: 749.99,
    description: 'Beautiful emerald pendant on a delicate gold chain.',
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1758995116142-c626a962a682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwamV3ZWxyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzYzMzIyMDkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    reviews: 92,
    inStock: true,
    material: '14K Gold',
    gemstone: 'Emerald',
  },
  {
    id: '7',
    name: 'Sapphire Stud Earrings',
    price: 599.99,
    description: 'Brilliant blue sapphire studs set in white gold.',
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1653190262923-fa971c552377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW1zdG9uZSUyMGpld2Vscnl8ZW58MXx8fHwxNzYzMzUxNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    reviews: 67,
    inStock: true,
    material: 'White Gold',
    gemstone: 'Sapphire',
  },
  {
    id: '8',
    name: 'Gold Tennis Bracelet',
    price: 1099.99,
    description: 'Classic tennis bracelet featuring diamonds in yellow gold setting.',
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1676291055501-286c48bb186f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBicmFjZWxldHxlbnwxfHx8fDE3NjMzNzEyNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    reviews: 145,
    inStock: true,
    material: '18K Gold',
    gemstone: 'Diamond',
  },
];

export const categories = [
  { name: 'Rings', image: 'https://images.unsplash.com/photo-1629201688905-697730d24490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcmluZyUyMGpld2Vscnl8ZW58MXx8fHwxNzYzMjg2OTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1602752250055-5ebb552fc3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2V8ZW58MXx8fHwxNzYzMzA1MjU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  { name: 'Earrings', image: 'https://images.unsplash.com/photo-1704957205218-d436eac4c607?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFybCUyMGVhcnJpbmdzfGVufDF8fHx8MTc2MzMxNDkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1676291055501-286c48bb186f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBicmFjZWxldHxlbnwxfHx8fDE3NjMzNzEyNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaHxlbnwxfHx8fDE3NjMyODk1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
];
