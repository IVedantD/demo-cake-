import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import CartDrawer from '../components/CartDrawer';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col pt-20"> {/* pt-20 to account for fixed navbar height spacing */}
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
