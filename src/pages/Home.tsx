import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';

const FEATURED_CAKES = [
  {
    id: '1',
    name: 'Vanilla Bean Berry',
    price: 65.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop',
    category: 'Signature'
  },
  {
    id: '2',
    name: 'Dark Chocolate Truffle',
    price: 75.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1036&auto=format&fit=crop',
    category: 'Chocolate'
  },
  {
    id: '3',
    name: 'Strawberry Shortcake',
    price: 55.00,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1065&auto=format&fit=crop',
    category: 'Fruit'
  },
  {
    id: '4',
    name: 'Raspberry Rose',
    price: 85.00,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=987&auto=format&fit=crop',
    category: 'Wedding'
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "The Vanilla Bean Berry cake was the highlight of our anniversary. Not only was it stunningly beautiful, but it tasted incredible.",
    role: "Regular Customer"
  },
  {
    id: 2,
    name: "Michael Chen",
    text: "Lumière never disappoints. Their attention to detail and premium ingredients make every celebration extra special.",
    role: "Event Planner"
  },
  {
    id: 3,
    name: "Emma Thompson",
    text: "The best bakery in the city, hands down. The macarons and signature cakes are absolute perfection.",
    role: "Food Critic"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-cream">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=2669&auto=format&fit=crop" 
            alt="Beautiful Cake" 
            className="w-full h-full object-cover opacity-30 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/50 via-cream/30 to-cream"></div>
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-light-brown font-medium tracking-[0.2em] uppercase text-sm mb-6 block">Artisanal Bakery</span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-chocolate font-bold mb-8 leading-tight">
              Baking moments <br className="hidden md:block"/> into memories.
            </h1>
            <p className="text-chocolate/80 text-lg md:text-xl md:text-balance mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover our exquisite collection of handcrafted cakes, made with premium ingredients and unparalleled passion for the art of baking.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto">
                <Link to="/catalog">Order Your Dream Cake</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Cakes Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-chocolate font-bold mb-4">Signature Creations</h2>
            <p className="text-chocolate/70 text-lg">Our most loved cakes, crafted with signature recipes that have been perfected over the years.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/catalog" className="inline-flex items-center gap-2 text-light-brown font-medium hover:text-chocolate transition-colors group">
              View All Cakes
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_CAKES.map((cake) => (
            <ProductCard key={cake.id} cake={cake} />
          ))}
        </div>
      </section>

      {/* About Section Snippet */}
      <section className="bg-soft-pink py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-t-full overflow-hidden border-8 border-cream shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2670&auto=format&fit=crop" 
                alt="Baker working" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decoration */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cream rounded-full z-0 opacity-50 blur-3xl"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2"
          >
            <h2 className="font-serif text-4xl md:text-6xl text-chocolate font-bold mb-6">Baked with <br/> Uncompromised <br/> Passion.</h2>
            <p className="text-chocolate/80 text-lg leading-relaxed mb-8">
              At Lumière, we believe that every celebration deserves a centerpiece that is as beautiful as it is delicious. Our master bakers start each day before dawn, using only the finest Madagascar vanilla, Belgian chocolate, and seasonal local fruits.
            </p>
            <Button variant="secondary" size="lg">Read Our Story</Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-5xl text-chocolate font-bold mb-16"
        >
          Words from our guests
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-cream p-8 rounded-2xl shadow-sm border border-chocolate/5 text-left flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-light-brown text-light-brown" />)}
              </div>
              <p className="text-chocolate/80 text-lg mb-8 italic flex-grow">"{t.text}"</p>
              <div>
                <h4 className="font-bold text-chocolate">{t.name}</h4>
                <p className="text-sm text-light-brown">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
