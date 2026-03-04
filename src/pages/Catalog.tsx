import { AnimatePresence, motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { useState } from 'react';
import type { CakeProduct } from '../components/ProductCard';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Chocolate', 'Wedding', 'Birthday', 'Cupcakes', 'Custom'];

const MOCK_CAKES: CakeProduct[] = [
  { id: '1', name: 'Vanilla Bean Berry', price: 65, rating: 4.9, category: 'Birthday', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop' },
  { id: '2', name: 'Dark Chocolate Truffle', price: 75, rating: 4.8, category: 'Chocolate', image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1036&auto=format&fit=crop' },
  { id: '3', name: 'Strawberry Shortcake', price: 55, rating: 4.7, category: 'Birthday', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1065&auto=format&fit=crop' },
  { id: '4', name: 'Raspberry Rose', price: 85, rating: 5.0, category: 'Wedding', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=987&auto=format&fit=crop' },
  { id: '5', name: 'Lemon Drizzle Cupcakes', price: 32, rating: 4.6, category: 'Cupcakes', image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=2670&auto=format&fit=crop' },
  { id: '6', name: 'Red Velvet Romance', price: 95, rating: 4.9, category: 'Wedding', image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=2550&auto=format&fit=crop' },
  { id: '7', name: 'Matcha Mille Crepe', price: 80, rating: 4.8, category: 'Custom', image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1000&auto=format&fit=crop' },
  { id: '8', name: 'Classic Opera', price: 70, rating: 4.7, category: 'Chocolate', image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=1000&auto=format&fit=crop' },
];

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCakes = MOCK_CAKES.filter(cake => {
    const matchesCategory = activeCategory === 'All' || cake.category === activeCategory;
    const matchesSearch = cake.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Header */}
      <div className="bg-white py-16 px-6 border-b border-chocolate/5">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-chocolate font-bold mb-6"
          >
            Our Catalog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-chocolate/70 text-lg max-w-2xl mx-auto"
          >
            Explore our wide selection of artisanal cakes, pastries, and treats. Perfect for any occasion.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar / Filters */}
          <div className="lg:w-1/4 space-y-10">
            {/* Search */}
            <div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-chocolate/40" />
                <input 
                  type="text" 
                  placeholder="Search cakes..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-chocolate/10 rounded-full py-3 pr-4 pl-12 focus:outline-none focus:ring-2 focus:ring-light-brown transition-all"
                />
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-serif text-2xl font-semibold text-chocolate mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5 text-light-brown" />
                Categories
              </h3>
              <ul className="space-y-3">
                {CATEGORIES.map(category => (
                  <li key={category}>
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors font-medium ${
                        activeCategory === category 
                          ? 'bg-chocolate text-cream' 
                          : 'text-chocolate/70 hover:bg-chocolate/5'
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grid */}
          <div className="lg:w-3/4">
            <div className="mb-8 text-chocolate/70 font-medium">
              Showing {filteredCakes.length} results
            </div>

            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {filteredCakes.map((cake) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={cake.id}
                  >
                    <ProductCard cake={cake} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            
            {filteredCakes.length === 0 && (
              <div className="text-center py-24 text-chocolate/50">
                <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-medium">No products found matching your criteria.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
