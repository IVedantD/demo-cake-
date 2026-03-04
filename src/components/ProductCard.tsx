import { motion } from 'framer-motion';
import { ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface CakeProduct {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
}

export default function ProductCard({ cake }: { cake: CakeProduct }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:luxury-shadow transition-all duration-300 border border-chocolate/5"
    >
      <Link to={`/product/${cake.id}`} className="block relative aspect-[4/5] overflow-hidden bg-cream">
        <motion.img 
          initial={false}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={cake.image} 
          alt={cake.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-chocolate uppercase tracking-wider">
          {cake.category}
        </div>
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-chocolate/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault(); // Prevent navigating to product details
              console.log('Added to cart:', cake.name);
            }}
            className="bg-white text-chocolate px-6 py-3 rounded-full font-medium flex items-center gap-2 shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <ShoppingBag className="w-5 h-5" />
            Quick Add
          </motion.button>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${cake.id}`}>
            <h3 className="font-serif text-xl font-semibold text-chocolate group-hover:text-light-brown transition-colors">
              {cake.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 bg-cream px-2 py-1 rounded-md">
            <Star className="w-3.5 h-3.5 fill-light-brown text-light-brown" />
            <span className="text-xs font-semibold text-chocolate">{cake.rating}</span>
          </div>
        </div>
        <div className="text-light-brown font-medium text-lg">
          ${cake.price.toFixed(2)}
        </div>
      </div>
    </motion.div>
  );
}
