import { motion } from 'framer-motion';
import { CheckCircle, Package, PackageOpen, Truck } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button';

export default function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if(orderId.trim()) {
      setIsTracking(true);
    }
  };

  const steps = [
    { title: "Order Confirmed", date: "Oct 24, 09:30 AM", icon: Package, completed: true },
    { title: "Baking in Progress", date: "Oct 25, 06:00 AM", icon: PackageOpen, completed: true },
    { title: "Out for Delivery", date: "Oct 25, 02:30 PM", icon: Truck, completed: true, current: true },
    { title: "Delivered", date: "Estimated 04:00 PM", icon: CheckCircle, completed: false }
  ];

  return (
    <div className="min-h-screen bg-cream pb-24">
      <div className="bg-white py-20 px-6 border-b border-chocolate/5">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl text-chocolate font-bold mb-6"
          >
            Track Your Order
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-chocolate/70 text-lg"
          >
            Enter your order number to see the status of your handcrafted creation.
          </motion.p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 mt-16">
        <form onSubmit={handleTrack} className="flex gap-4 max-w-xl mx-auto mb-16 relative">
          <input 
            type="text" 
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. LUM-84920" 
            className="flex-grow bg-white border border-chocolate/20 rounded-xl py-4 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-light-brown transition-all shadow-sm"
          />
          <Button type="submit" size="lg" className="shrink-0 px-8">
            Track
          </Button>
        </form>

        {isTracking && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-chocolate/5"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 pb-8 border-b border-chocolate/5 gap-4">
              <div>
                <h3 className="font-bold text-chocolate text-xl mb-1">Order #{orderId.toUpperCase()}</h3>
                <p className="text-chocolate/60 font-medium">Placed on Oct 24, 2023</p>
              </div>
              <div className="bg-light-brown/10 text-light-brown px-4 py-2 rounded-full font-bold text-sm tracking-wide">
                ARRIVING TODAY
              </div>
            </div>

            {/* Stepper */}
            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute top-8 left-8 bottom-8 w-0.5 bg-chocolate/5 md:top-1/2 md:left-8 md:right-8 md:h-0.5 md:w-auto md:-translate-y-1/2 rounded-full"></div>
              
              <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4 relative z-10">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="flex md:flex-col items-center gap-6 md:gap-4 flex-1 md:text-center">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 border-4 transition-colors duration-500
                        ${step.completed ? 'bg-light-brown border-white shadow-xl text-white' : 'bg-cream border-cream text-chocolate/30'}
                        ${step.current ? 'ring-4 ring-light-brown/20' : ''}
                      `}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className={`font-bold mb-1 ${step.completed ? 'text-chocolate' : 'text-chocolate/50'}`}>
                          {step.title}
                        </h4>
                        <p className={`text-sm ${step.completed ? 'text-chocolate/70' : 'text-chocolate/40'}`}>
                          {step.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>
        )}
      </div>
    </div>
  );
}
