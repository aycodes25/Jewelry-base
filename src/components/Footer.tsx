import React from 'react';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="tracking-wider">LUMIÈRE</span>
            </div>
            <p className="text-neutral-400 mb-4">
              Exquisite jewelry crafted with passion and precision.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-neutral-800">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-neutral-800">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-neutral-800">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4">Shop</h3>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors">Rings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Necklaces</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Earrings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bracelets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Watches</a></li>
            </ul>
          </div>

          {/* Customer Care  Section*/}
          <div>
            <h3 className="mb-4">Customer Care</h3>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Care Instructions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4">Newsletter</h3>
            <p className="text-neutral-400 mb-4">
              Subscribe to receive updates and exclusive offers.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="bg-neutral-800 border-neutral-700"
              />
              <Button className="bg-amber-600 hover:bg-amber-700">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-400">
          <p>&copy; 2025 LUMIÈRE. All rights reserved. | </p><a href="https://github.com/aycodes25">Developed by Aycodes25</a>
        </div>
      </div>
    </footer>
  );
};
