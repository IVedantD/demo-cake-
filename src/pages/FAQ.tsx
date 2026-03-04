import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    category: "Ordering & Customization",
    questions: [
      {
        q: "How far in advance should I place a custom order?",
        a: "For custom cakes, we recommend placing your order at least 2 weeks in advance. For wedding cakes, we require a minimum of 2 months' notice. Standard signature cakes can be ordered with 48 hours' notice."
      },
      {
        q: "Do you offer vegan or gluten-free options?",
        a: "Yes! We have a dedicated selection of vegan and gluten-free cakes. Please note that while we take strict precautions, our kitchen does handle nuts, dairy, and gluten, so we cannot guarantee a 100% allergen-free environment for severe allergies."
      },
      {
        q: "Can I customize the flavor of a signature cake?",
        a: "Our signature cakes are crafted with specific flavor profiles in mind, but we do offer slight modifications. Contact us directly if you'd like to make adjustments to the fillings or frostings."
      }
    ]
  },
  {
    category: "Delivery & Pickup",
    questions: [
      {
        q: "Do you deliver?",
        a: "Yes, we offer local delivery within a 20-mile radius of our bakery. Delivery fees are calculated based on distance and order size. Wedding cakes include mandatory delivery and setup."
      },
      {
        q: "How should I transport my cake if I pick it up?",
        a: "Cakes should be transported on a flat surface, such as the floorboard or trunk of your car (not the seat). Make sure your car is heavily air-conditioned, especially during summer months. Drive carefully and avoid sudden stops."
      }
    ]
  },
  {
    category: "Care & Storage",
    questions: [
      {
        q: "How should I store my cake before serving?",
        a: "Keep your cake refrigerated until 1-2 hours before serving. Buttercream and sponge taste best at room temperature. Do not leave the cake in direct sunlight or in a hot car."
      },
      {
        q: "How long does the cake stay fresh?",
        a: "Our cakes are best enjoyed within 3 days of pickup/delivery when properly stored in an airtight container in the refrigerator."
      }
    ]
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-cream pb-24">
      <div className="bg-white py-20 px-6 border-b border-chocolate/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-chocolate font-bold mb-6"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-chocolate/70 text-lg max-w-2xl mx-auto"
          >
            Everything you need to know about ordering, delivery, and caring for your Lumière creations.
          </motion.p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 mt-16 space-y-16">
        {FAQS.map((category, catIdx) => (
          <div key={category.category}>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl font-bold text-chocolate mb-8 pb-4 border-b border-chocolate/10"
            >
              {category.category}
            </motion.h2>
            
            <div className="space-y-4">
              {category.questions.map((faq, qIdx) => {
                const id = `${catIdx}-${qIdx}`;
                const isOpen = openItems.includes(id);

                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: qIdx * 0.1 }}
                    key={id} 
                    className="bg-white rounded-2xl border border-chocolate/5 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleItem(id)}
                      className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:bg-light-brown/5"
                    >
                      <span className="font-semibold text-chocolate pr-8">{faq.q}</span>
                      <div className={`shrink-0 w-8 h-8 rounded-full bg-light-brown/10 flex items-center justify-center text-light-brown transition-transform duration-300 ${isOpen ? 'rotate-45 bg-light-brown text-white' : ''}`}>
                        <Plus className="w-5 h-5" />
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="p-6 pt-0 text-chocolate/70 leading-relaxed border-t border-chocolate/5 mt-2">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
