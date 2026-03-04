import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import type { CakeProduct } from '../components/ProductCard';

// Reusing mock data for simplicity
const MOCK_CAKE: CakeProduct = { 
  id: '1', 
  name: 'Vanilla Bean Berry', 
  price: 65, 
  rating: 4.9, 
  category: 'Birthday', 
  image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop' 
};

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('6" (Serves 6-8)');
  const [message, setMessage] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  // In a real app we'd fetch by ID via useParams() here

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Breadcrumb */}
      <div className="pt-8 pb-4 px-6 max-w-7xl mx-auto">
        <Link to="/catalog" className="inline-flex items-center text-sm font-medium text-chocolate/60 hover:text-chocolate transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Catalog
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Image Gallery */}
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="aspect-[4/5] rounded-3xl overflow-hidden bg-white shadow-sm border border-chocolate/5 relative group cursor-zoom-in"
            >
              <img 
                src={MOCK_CAKE.image} 
                alt={MOCK_CAKE.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
            
            {/* Thumbnails placeholder */}
            <div className="flex gap-4 mt-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-24 h-24 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-light-brown transition-colors">
                  <img src={MOCK_CAKE.image} className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-light-brown uppercase tracking-widest mb-4">
                {MOCK_CAKE.category}
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-chocolate font-bold mb-4 leading-tight">
                {MOCK_CAKE.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 fill-light-brown text-light-brown ${i === 4 ? 'opacity-50' : ''}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-chocolate/60">(128 Reviews)</span>
              </div>

              <div className="text-3xl font-medium text-chocolate mb-8">
                ${MOCK_CAKE.price.toFixed(2)}
              </div>

              <p className="text-chocolate/80 text-lg leading-relaxed mb-10">
                A delicate vanilla bean sponge wrapped in Madagascar vanilla buttercream, topped with fresh seasonal berries. The perfect centerpiece for a joyous celebration, blending lightness with the perfect amount of sweetness.
              </p>

              <hr className="border-chocolate/10 mb-10" />

              {/* Options Form */}
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-chocolate mb-3 uppercase tracking-wider">Select Size</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['6" (Serves 6-8)', '8" (Serves 12-16)', '10" (Serves 20-25)'].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`py-3 px-4 border rounded-xl text-sm font-medium transition-all ${
                          size === s 
                            ? 'border-light-brown bg-light-brown/5 text-chocolate' 
                            : 'border-chocolate/20 text-chocolate/70 hover:border-chocolate/40'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-chocolate mb-3 uppercase tracking-wider">Custom Message (Optional)</label>
                  <input 
                    type="text" 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Happy Birthday Sarah!" 
                    maxLength={30}
                    className="w-full bg-white border border-chocolate/20 rounded-xl py-4 px-5 focus:outline-none focus:ring-2 focus:ring-light-brown focus:border-transparent transition-all"
                  />
                  <div className="text-right text-xs text-chocolate/50 mt-2">{message.length}/30 characters</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Quantity selector */}
                  <div className="flex items-center justify-between border border-chocolate/20 rounded-xl px-4 py-2 w-full sm:w-32 shrink-0 bg-white">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-chocolate/50 hover:text-chocolate transition-colors"><Minus className="w-4 h-4" /></button>
                    <span className="font-semibold text-chocolate w-8 text-center">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-2 text-chocolate/50 hover:text-chocolate transition-colors"><Plus className="w-4 h-4" /></button>
                  </div>

                  {/* Add to Cart */}
                  <Button 
                    size="lg" 
                    className="w-full relative overflow-hidden group"
                    onClick={handleAddToCart}
                  >
                    <AnimatePresence mode="wait">
                      {isAdded ? (
                        <motion.div
                          key="added"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="w-5 h-5" /> Added to Cart
                        </motion.div>
                      ) : (
                        <motion.div
                          key="add"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" /> 
                          Add to Cart - ${(MOCK_CAKE.price * quantity).toFixed(2)}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>
              </div>

              {/* Accordions Placeholder */}
              <div className="mt-12 space-y-4 border-t border-chocolate/10 pt-8">
                <details className="group cursor-pointer">
                  <summary className="font-serif text-lg font-semibold text-chocolate flex justify-between items-center outline-none">
                    Ingredients & Allergens
                    <Plus className="w-5 h-5 group-open:rotate-45 transition-transform text-light-brown" />
                  </summary>
                  <p className="pt-4 text-chocolate/70 leading-relaxed">
                    Flour, Sugar, Butter, Eggs, Madagascar Vanilla Bean, Fresh Berries, Baking Powder, Salt. <br/>
                    <strong className="text-chocolate">Allergens:</strong> Dairy, Eggs, Gluten. Made in a facility that processes nuts.
                  </p>
                </details>
                <hr className="border-chocolate/10" />
                <details className="group cursor-pointer">
                  <summary className="font-serif text-lg font-semibold text-chocolate flex justify-between items-center outline-none">
                    Care Instructions
                    <Plus className="w-5 h-5 group-open:rotate-45 transition-transform text-light-brown" />
                  </summary>
                  <p className="pt-4 text-chocolate/70 leading-relaxed">
                    Keep refrigerated until 1 hour before serving. For best texture and flavor, allow to come to room temperature. Consume within 3 days.
                  </p>
                </details>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
