import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import Button from './Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  // Mock cart data
  const CART_ITEMS = [
    { id: 1, name: 'Vanilla Bean Berry', price: 65, quantity: 1, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=100&auto=format&fit=crop' },
    { id: 2, name: 'Lemon Drizzle Cupcakes', price: 32, quantity: 2, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=100&auto=format&fit=crop' }
  ];

  const subtotal = CART_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-chocolate/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-chocolate/5">
              <h2 className="font-serif text-2xl font-bold text-chocolate flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-light-brown" />
                Your Cart
              </h2>
              <button 
                onClick={onClose}
                className="p-2 text-chocolate/50 hover:text-chocolate hover:bg-chocolate/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {CART_ITEMS.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl border border-chocolate/5">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-chocolate text-sm leading-tight">{item.name}</h4>
                      <button className="text-chocolate/40 hover:text-red-500 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-3 border border-chocolate/10 rounded-lg px-2 py-1">
                        <button className="text-chocolate/50 hover:text-chocolate"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-semibold text-chocolate w-4 text-center">{item.quantity}</span>
                        <button className="text-chocolate/50 hover:text-chocolate"><Plus className="w-3 h-3" /></button>
                      </div>
                      <span className="font-semibold text-chocolate">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer / Summary */}
            <div className="p-6 bg-white border-t border-chocolate/5 mt-auto">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-chocolate/70 text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-chocolate/70 text-sm">
                  <span>Taxes & Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-chocolate font-bold text-lg pt-3 border-t border-chocolate/5">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <Button size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
