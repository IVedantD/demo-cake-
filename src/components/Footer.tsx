import { Cake, Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-chocolate text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group inline-flex">
              <Cake className="w-8 h-8 text-light-brown" />
              <span className="font-serif text-3xl font-bold tracking-tight text-cream">LUMIÈRE</span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed">
              Crafting unforgettable moments through artisanal cakes and pastries. Baked with love, designed with elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-light-brown transition-colors">
                <Instagram className="w-5 h-5 text-cream" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-light-brown transition-colors">
                <Facebook className="w-5 h-5 text-cream" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-light-brown transition-colors">
                <Twitter className="w-5 h-5 text-cream" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['About Us', 'Our Catalog', 'Special Offers', 'Testimonials', 'FAQ'].map((link) => (
                <li key={link}>
                  <Link to="#" className="text-cream/70 hover:text-light-brown transition-colors text-sm hover:underline underline-offset-4">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-cream/70 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-light-brown shrink-0" />
                <span>123 Bakery Lane, <br />Sweet District, NY 10001</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-light-brown shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-light-brown shrink-0" />
                <span>hello@lumierebakery.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6">Newsletter</h3>
            <p className="text-cream/70 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-cream text-sm focus:outline-none focus:border-light-brown focus:ring-1 focus:ring-light-brown transition-all"
              />
              <button 
                type="button" 
                className="bg-light-brown text-white py-3 rounded-lg font-medium text-sm hover:bg-light-brown/90 transition-colors"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream/50">
          <p>© {new Date().getFullYear()} Lumière Bakery. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-cream transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
