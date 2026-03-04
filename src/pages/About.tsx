import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen bg-cream pb-24">
      <div className="bg-white py-20 px-6 border-b border-chocolate/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-light-brown font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
          >
            Our Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-chocolate font-bold mb-6"
          >
            A Legacy of Sweetness
          </motion.h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-16 space-y-24">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 aspect-square rounded-full overflow-hidden border-8 border-white shadow-xl"
          >
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2670&auto=format&fit=crop" alt="Baker" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h2 className="font-serif text-3xl font-bold text-chocolate mb-4">How It Began</h2>
            <p className="text-chocolate/80 leading-relaxed mb-4">
              Founded in 1995 from a small apartment kitchen, Lumière started with a simple belief: the best celebrations deserve the best cakes. Our founder, Chef Elara, brought her Parisian culinary training back home, blending classic French techniques with nostalgic, comforting flavors.
            </p>
            <p className="text-chocolate/80 leading-relaxed">
              Today, while our kitchen has grown, our commitment to small-batch, artisanal baking remains unchanged. Everything is still made from scratch daily.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-xl"
          >
            <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop" alt="Ingredients" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h2 className="font-serif text-3xl font-bold text-chocolate mb-4">Quality Uncompromised</h2>
            <p className="text-chocolate/80 leading-relaxed mb-4">
              We source our ingredients meticulously. Madagascar vanilla beans, fine Belgian chocolate, European-style high-fat butter, and locally sourced organic fruits form the foundation of our creations.
            </p>
            <p className="text-chocolate/80 leading-relaxed">
              We never use artificial preservatives, shortenings, or synthetic flavorings. You taste the authentic, pure ingredients in every bite.
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
