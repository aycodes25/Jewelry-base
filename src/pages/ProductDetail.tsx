import React, { useState } from 'react';
import { products } from '../data/products';
import { Button } from '../components/ui/button';
import { useCart } from '../context/CartContext';
import { Heart, Star, Truck, Shield, RotateCcw, Award } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProductDetailProps {
  productId: string;
  onNavigate: (page: string, productId?: string) => void;
}

export const ProductDetail = ({ productId, onNavigate }: ProductDetailProps) => {
  const product = products.find(p => p.id === productId);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="mb-4">Product not found</h2>
        <Button onClick={() => onNavigate('shop')}>Back to Shop</Button>
      </div>
    );
  }

  const relatedProducts = products.filter(p => 
    p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleViewDetails = (product: Product) => {
    onNavigate('product', product.id);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex gap-2 text-neutral-600 mb-8">
        <button onClick={() => onNavigate('home')} className="hover:text-amber-600">Home</button>
        <span>/</span>
        <button onClick={() => onNavigate('shop')} className="hover:text-amber-600">Shop</button>
        <span>/</span>
        <span className="text-amber-600">{product.name}</span>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div>
          <div className="aspect-square rounded-lg overflow-hidden bg-neutral-100 mb-4">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden bg-neutral-100 cursor-pointer hover:opacity-75 transition-opacity">
                <ImageWithFallback
                  src={product.image}
                  alt={`${product.name} ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-neutral-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-neutral-600">({product.reviews} reviews)</span>
          </div>

          <h1 className="mb-4">{product.name}</h1>
          <p className="text-amber-600 mb-6">${product.price.toFixed(2)}</p>

          <p className="text-neutral-600 mb-6">{product.description}</p>

          {/* Product Details */}
          <div className="border-t border-b py-6 mb-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-neutral-600">Category</span>
              <span>{product.category}</span>
            </div>
            {product.material && (
              <div className="flex justify-between">
                <span className="text-neutral-600">Material</span>
                <span>{product.material}</span>
              </div>
            )}
            {product.gemstone && (
              <div className="flex justify-between">
                <span className="text-neutral-600">Gemstone</span>
                <span>{product.gemstone}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-neutral-600">Availability</span>
              <span className={product.inStock ? 'text-green-600' : 'text-red-600'}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="flex gap-4 mb-6">
            <div className="flex items-center border rounded-lg">
              <button
                className="px-4 py-2 hover:bg-neutral-100"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className="px-4 py-2 border-x">{quantity}</span>
              <button
                className="px-4 py-2 hover:bg-neutral-100"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <Button
              className="flex-1 bg-amber-600 hover:bg-amber-700"
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product);
                }
              }}
              disabled={!product.inStock}
            >
              Add to Cart
            </Button>
            <Button variant="outline" size="icon">
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex gap-3">
              <Truck className="h-5 w-5 text-amber-600 flex-shrink-0" />
              <div>
                <p>Free Shipping</p>
                <p className="text-neutral-600">On orders over $500</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Shield className="h-5 w-5 text-amber-600 flex-shrink-0" />
              <div>
                <p>Lifetime Warranty</p>
                <p className="text-neutral-600">Protected investment</p>
              </div>
            </div>
            <div className="flex gap-3">
              <RotateCcw className="h-5 w-5 text-amber-600 flex-shrink-0" />
              <div>
                <p>Easy Returns</p>
                <p className="text-neutral-600">30-day return policy</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Award className="h-5 w-5 text-amber-600 flex-shrink-0" />
              <div>
                <p>Certified</p>
                <p className="text-neutral-600">Authenticity guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
