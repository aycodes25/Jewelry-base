import React from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard = ({ product, onViewDetails }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-4 aspect-square bg-neutral-100">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onClick={() => onViewDetails(product)}
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="icon" variant="secondary" className="rounded-full">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white px-4 py-2 bg-black/70 rounded">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div onClick={() => onViewDetails(product)}>
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(product.rating)
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-neutral-300'
              }`}
            />
          ))}
          <span className="text-neutral-500 ml-2">({product.reviews})</span>
        </div>
        
        <h3 className="mb-2 group-hover:text-amber-600 transition-colors">{product.name}</h3>
        <p className="text-neutral-500 mb-3">{product.category}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-amber-600">${product.price.toFixed(2)}</span>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            disabled={!product.inStock}
            className="bg-amber-600 hover:bg-amber-700"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};
