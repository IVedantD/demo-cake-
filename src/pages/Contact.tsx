import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/Button';

export default function Contact() {
  return (
    <div className="min-h-screen bg-cream pb-24">
      <div className="bg-white py-20 px-6 border-b border-chocolate/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-chocolate font-bold mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-chocolate/70 text-lg max-w-2xl mx-auto"
          >
            Whether it's a custom wedding cake inquiry or just a question about our menu, we'd love to hear from you.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 flex flex-col lg:flex-row gap-16">
        
        {/* Contact Info */}
        <div className="lg:w-1/3 space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-4"
          >
            <div className="bg-light-brown/10 p-4 rounded-full text-light-brown shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-chocolate mb-2">Visit Us</h3>
              <p className="text-chocolate/70 leading-relaxed">
                123 Bakery Lane, <br />
                Sweet District, NY 10001
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-start gap-4"
          >
            <div className="bg-light-brown/10 p-4 rounded-full text-light-brown shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-chocolate mb-2">Opening Hours</h3>
              <p className="text-chocolate/70 leading-relaxed">
                Tuesday - Saturday: 8am - 6pm <br />
                Sunday: 9am - 4pm <br />
                Monday: Closed
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-start gap-4"
          >
            <div className="bg-light-brown/10 p-4 rounded-full text-light-brown shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-chocolate mb-2">Call Us</h3>
              <p className="text-chocolate/70 leading-relaxed">
                +1 (555) 123-4567 <br />
                For urgent custom orders only.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-start gap-4"
          >
            <div className="bg-light-brown/10 p-4 rounded-full text-light-brown shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-chocolate mb-2">Email Us</h3>
              <p className="text-chocolate/70 leading-relaxed">
                hello@lumierebakery.com
              </p>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-2/3 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-chocolate/5"
        >
          <h2 className="font-serif text-3xl font-bold text-chocolate mb-8">Send a Message</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-chocolate mb-2 uppercase tracking-wide">First Name</label>
                <input type="text" className="w-full bg-cream border border-chocolate/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-light-brown transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-chocolate mb-2 uppercase tracking-wide">Last Name</label>
                <input type="text" className="w-full bg-cream border border-chocolate/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-light-brown transition-all" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-chocolate mb-2 uppercase tracking-wide">Email Address</label>
              <input type="email" className="w-full bg-cream border border-chocolate/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-light-brown transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-chocolate mb-2 uppercase tracking-wide">Inquiry Type</label>
              <select className="w-full bg-cream border border-chocolate/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-light-brown transition-all text-chocolate/80">
                <option>General Support</option>
                <option>Custom Cake Inquiry</option>
                <option>Wedding Tasting</option>
                <option>Corporate Events</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-chocolate mb-2 uppercase tracking-wide">Message</label>
              <textarea rows={5} className="w-full bg-cream border border-chocolate/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-light-brown transition-all resize-none"></textarea>
            </div>

            <Button size="lg" className="w-full sm:w-auto">
              Send Message
            </Button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
