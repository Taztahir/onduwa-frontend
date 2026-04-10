import React, { useState } from 'react';
import { ShoppingCart, Menu, Search, PhoneCall, ChevronDown } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import logo from '../assets/Logo.png';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = ({ onCartClick }) => {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const [isDeptOpen, setIsDeptOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm flex flex-col font-sans">
      
      {/* Top Utility Bar */}
      <div className="hidden md:block w-full bg-[#f8f8f8] border-b border-gray-200 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-xs text-gray-500">
          <p>Welcome to Onduwa Supermarket! The finest quality everyday.</p>
          <div className="flex gap-4 items-center">
            <span className="hover:text-[#fc4c00] cursor-pointer transition-colors">Store Locator</span>
            <span className="text-gray-300">|</span>
            <span className="hover:text-[#fc4c00] cursor-pointer transition-colors">Track Order</span>
            <span className="text-gray-300">|</span>
            <span className="text-[#1a1a1b] font-bold flex items-center gap-1">
              <PhoneCall className="h-3 w-3 text-[#fc4c00]" /> 0906 182 2547
            </span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <img src={logo} alt="Onduwa Logo" className="h-10 md:h-12 w-auto" />
            <span className="ml-2 text-2xl md:text-3xl font-black tracking-tighter text-[#1a1a1b]">
              ONDUWA
            </span>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-12">
            <div className="flex w-full border-2 border-[#fc4c00] rounded overflow-hidden">
              <select className="bg-gray-50 text-gray-600 text-sm px-4 py-2 border-r border-gray-200 outline-none focus:ring-0">
                <option>All Categories</option>
                <option>Fresh Produce</option>
                <option>Dairy</option>
                <option>Meat</option>
              </select>
              <input
                type="text"
                className="flex-1 px-4 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none"
                placeholder="Search for items..."
              />
              <button className="bg-[#fc4c00] px-6 text-white hover:bg-[#1a1a1b] transition-colors flex items-center justify-center">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6 text-[#1a1a1b]">
            <button
              className="group flex flex-col items-center gap-1 hover:text-[#fc4c00] transition-colors relative"
              onClick={onCartClick}
              aria-label="Open shopping cart"
            >
              <div className="relative">
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 flex items-center justify-center h-4 w-4 text-[10px] font-bold text-white bg-[#fc4c00] rounded-full border border-white">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:block">Cart</span>
            </button>

            <button className="md:hidden p-2 hover:text-[#fc4c00] transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Bottom Navigation (Desktop Only) */}
      <div className="hidden md:block w-full border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-12 relative">
          
          {/* Departments Dropdown System */}
          <div 
            className="h-full relative"
            onMouseEnter={() => setIsDeptOpen(true)}
            onMouseLeave={() => setIsDeptOpen(false)}
          >
            {/* Departments Trigger Button */}
            <div className="h-full bg-[#1a1a1b] text-white px-6 flex items-center gap-2 font-bold text-sm tracking-wider uppercase cursor-pointer hover:bg-[#fc4c00] transition-colors relative z-20">
              <Menu className="h-4 w-4" /> All Departments <ChevronDown className={`h-3 w-3 ml-2 transition-transform duration-300 ${isDeptOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Dropdown Menu Overlay */}
            <AnimatePresence>
              {isDeptOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-12 left-0 w-64 bg-white border border-gray-100 shadow-2xl z-30 flex flex-col pt-2 pb-4"
                >
                  {['Fresh Vegetables', 'Organic Fruits', 'Premium Meats', 'Dairy & Eggs', 'Bakery & Bread', 'Pantry Essentials', 'Beverages', 'Frozen Foods'].map((dept, i) => (
                    <a key={i} href="#collection" className="text-sm text-gray-600 font-bold hover:text-[#fc4c00] hover:bg-orange-50 px-6 py-2.5 transition-colors block uppercase tracking-wide">
                      {dept}
                    </a>
                  ))}
                  <div className="px-6 mt-2 pt-2 border-t border-gray-100/50">
                    <a href="#shop" className="text-[#fc4c00] text-xs font-black uppercase tracking-widest hover:text-[#1a1a1b] transition-colors">
                      View All Offers →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <nav className="flex space-x-8 text-sm font-bold text-[#1a1a1b] ml-8 z-10 relative">
            <a href="#top" className="hover:text-[#fc4c00] transition-colors flex items-center gap-1">HOME</a>
            <a href="#shop" className="hover:text-[#fc4c00] transition-colors flex items-center gap-1">SHOP</a>
            <a href="#collection" className="hover:text-[#fc4c00] transition-colors flex items-center gap-1">COLLECTION</a>
          </nav>
          
          <div className="ml-auto text-xs text-gray-500 font-medium">
            Free shipping on orders <span className="text-[#fc4c00] font-bold">₦40,000+</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
