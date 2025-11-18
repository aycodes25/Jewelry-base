import React from 'react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <section className="relative h-[600px] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10" />
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1758995115682-1452a1a9e35b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBqZXdlbHJ5fGVufDF8fHx8MTc2MzMxNDA1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      <div className="container mx-auto px-4 z-20">
        <div className="max-w-2xl text-white">
          <p className="text-amber-400 mb-4 tracking-widest">NEW COLLECTION</p>
          <h1 className="mb-6">Timeless Elegance, Modern Design</h1>
          <p className="text-neutral-200 mb-8">
            Discover our exquisite collection of handcrafted jewelry, where every piece tells a story of luxury and craftsmanship.
          </p>
          <div className="flex gap-4">
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700"
              onClick={() => onNavigate('shop')}
            >
              Shop Now
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
