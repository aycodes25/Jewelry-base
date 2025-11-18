import React from 'react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { products, categories } from '../data/products';
import { Product } from '../data/products';
import { Sparkles, Shield, Truck, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface HomeProps {
  onNavigate: (page: string, productId?: string) => void;
}

export const Home = ({ onNavigate }: HomeProps) => {
  const featuredProducts = products.slice(0, 4);

  const handleViewDetails = (product: Product) => {
    onNavigate('product', product.id);
  };

  return (
    <div>
      <Hero onNavigate={onNavigate} />

      {/* Features */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="mb-2">Premium Quality</h3>
              <p className="text-neutral-600">Finest materials and craftsmanship</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="mb-2">Lifetime Warranty</h3>
              <p className="text-neutral-600">Your investment is protected</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="mb-2">Free Shipping</h3>
              <p className="text-neutral-600">On all orders over $500</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="mb-2">Certified Authentic</h3>
              <p className="text-neutral-600">Every piece comes with certification</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category) => (
              <div
                key={category.name}
                className="group cursor-pointer"
                onClick={() => onNavigate('shop')}
              >
                <div className="relative overflow-hidden rounded-lg aspect-square mb-4">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white tracking-wider">{category.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Featured Collection</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Explore our handpicked selection of exquisite jewelry pieces
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('shop')}
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-neutral-50 p-8 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, index) => (
                    <span key={index} className="text-amber-400">★</span>
                  ))}
                </div>
                <p className="text-neutral-600 mb-4">
                  "Absolutely stunning quality! The craftsmanship is impeccable and the design is timeless. I couldn't be happier with my purchase."
                </p>
                <div>
                  <p>Sarah Johnson</p>
                  <p className="text-neutral-500">Verified Buyer</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
