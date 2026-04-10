import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ScrollToTop from './components/ScrollToTop';
import { Instagram, Facebook, Twitter, Mail, Send, PhoneCall } from 'lucide-react';
import logo from './assets/Logo.png';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [settings, setSettings] = useState({
    address: "Victoria Island, Lagos, Nigeria",
    phone: "0906 182 2547",
    email: "hello@onduwa.com",
    facebook_url: "#",
    twitter_url: "#",
    instagram_url: "#",
    whatsapp_number: "2349061822547"
  });

  React.useEffect(() => {
    const fetchSettings = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        const response = await fetch(`${apiUrl}/api/settings/`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.phone) {
            setSettings(data);
          }
        }
      } catch (err) {
        console.warn("Settings fetch failed, using default info.", err);
      }
    };
    fetchSettings();
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#fc4c00] selection:text-white font-sans text-gray-800 bg-white">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      
      <main id="top" className="flex-grow pt-24 md:pt-36">
        <Hero />
        <ProductList onAddToCart={() => setIsCartOpen(true)} />
      </main>

      {/* Cart Sidebar */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Scroll to Top Button */}
      <ScrollToTop />

      {/* Newsletter Pre-Footer Strip */}
      <section className="border-t border-gray-100 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            
            {/* Newsletter Column */}
            <div className="flex-1 w-full flex items-center gap-6">
              <Mail className="h-10 w-10 md:h-12 md:w-12 text-[#fc4c00] hidden sm:block" strokeWidth={1.5} />
              <div>
                <h3 className="text-xl md:text-2xl font-black text-[#1a1a1b] mb-2 uppercase tracking-tight">Join Onduwa Community</h3>
                <p className="text-sm text-gray-500 mb-4 max-w-md">Get instant WhatsApp alerts on fresh arrivals, special weekend discounts, and premium bundles.</p>
                <div className="flex border-2 border-gray-200 rounded max-w-md overflow-hidden focus-within:border-[#fc4c00] transition-colors">
                  <input type="email" placeholder="Enter your email address..." className="w-full px-4 outline-none text-sm text-[#1a1a1b]" />
                  <button className="bg-[#fc4c00] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#1a1a1b] transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile App Download Column */}
            <div className="flex-1 w-full lg:w-auto lg:max-w-sm flex items-center justify-start lg:justify-end gap-6 border-t pt-8 lg:pt-0 lg:border-t-0 lg:border-l border-gray-200 lg:pl-12">
              <PhoneCall className="h-10 w-10 md:h-12 md:w-12 text-[#fc4c00] hidden sm:block" strokeWidth={1.5} />
              <div>
                <h3 className="text-sm font-bold text-[#1a1a1b] uppercase tracking-wider mb-3">Download App</h3>
                <div className="flex gap-2">
                  <a href="#" className="flex items-center gap-2 bg-[#1a1a1b] px-4 py-2 rounded text-white group hover:bg-[#fc4c00] transition-colors">
                    <div className="flex flex-col leading-tight">
                      <span className="text-[8px] uppercase tracking-widest text-[#fc4c00] group-hover:text-white">Get it on</span>
                      <strong className="text-xs font-bold">Google Play</strong>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-2 bg-[#1a1a1b] px-4 py-2 rounded text-white group hover:bg-[#fc4c00] transition-colors">
                    <div className="flex flex-col leading-tight">
                      <span className="text-[8px] uppercase tracking-widest text-[#fc4c00] group-hover:text-white">Download on the</span>
                      <strong className="text-xs font-bold">App Store</strong>
                    </div>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main WordPress Style Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16 border-b border-gray-100 pb-16">
            
            {/* Logo / Company Identity */}
            <div className="lg:col-span-2 text-sm pr-4">
              <div className="flex items-center mb-6">
                <img src={logo} alt="Onduwa Logo" className="h-10 w-auto" />
                <span className="ml-2 text-2xl font-black tracking-tighter text-[#1a1a1b]">
                  ONDUWA
                </span>
              </div>
              <p className="text-gray-500 leading-relaxed mb-6">
                Your neighborhood supermarket, reimagined for unprecedented convenience. We guarantee premium quality, farm-freshness, and rapid door-to-door speed for every household.
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex gap-2">
                  <span className="font-bold text-[#1a1a1b] uppercase tracking-wider text-[10px] w-20">Address:</span> 
                  <span className="text-gray-500 text-xs">{settings.address}</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-[#1a1a1b] uppercase tracking-wider text-[10px] w-20">Phone:</span> 
                  <span className="text-[#fc4c00] text-xs font-bold">{settings.phone}</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-[#1a1a1b] uppercase tracking-wider text-[10px] w-20">Email:</span> 
                  <span className="text-gray-500 text-xs">{settings.email}</span>
                </li>
              </ul>
              
              {/* Social Links */}
              <div className="flex items-center space-x-3">
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-200 rounded text-gray-500 hover:text-white hover:bg-[#fc4c00] hover:border-[#fc4c00] transition-colors"><Facebook className="h-4 w-4" /></a>
                <a href={settings.twitter_url} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-200 rounded text-gray-500 hover:text-white hover:bg-[#fc4c00] hover:border-[#fc4c00] transition-colors"><Twitter className="h-4 w-4" /></a>
                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-200 rounded text-gray-500 hover:text-white hover:bg-[#fc4c00] hover:border-[#fc4c00] transition-colors"><Instagram className="h-4 w-4" /></a>
                <a href={`https://wa.me/${settings.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-200 rounded text-gray-500 hover:text-white hover:bg-[#fc4c00] hover:border-[#fc4c00] transition-colors"><Send className="h-4 w-4" /></a>
              </div>
            </div>

            {/* My Account */}
            <div>
              <h3 className="text-sm font-bold text-[#1a1a1b] uppercase tracking-widest mb-6">My Account</h3>
              <ul className="space-y-4 text-xs font-medium text-gray-500">
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">My Profile</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Order History</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Wish List</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Delivery Options</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm font-bold text-[#1a1a1b] uppercase tracking-widest mb-6">Support</h3>
              <ul className="space-y-4 text-xs font-medium text-gray-500">
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">24/7 Help Center</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Return Policy</a></li>
                <li><a href="#" className="hover:text-[#fc4c00] transition-colors">Site Map</a></li>
              </ul>
            </div>

            {/* Top Categories */}
            <div>
              <h3 className="text-sm font-bold text-[#1a1a1b] uppercase tracking-widest mb-6">Categories</h3>
              <ul className="space-y-4 text-xs font-medium text-gray-500">
                <li><a href="#collection" className="hover:text-[#fc4c00] transition-colors">Fresh Vegetables</a></li>
                <li><a href="#collection" className="hover:text-[#fc4c00] transition-colors">Organic Fruits</a></li>
                <li><a href="#collection" className="hover:text-[#fc4c00] transition-colors">Premium Meats</a></li>
                <li><a href="#collection" className="hover:text-[#fc4c00] transition-colors">Dairy & Eggs</a></li>
                <li><a href="#collection" className="hover:text-[#fc4c00] transition-colors">Everyday Pantry</a></li>
              </ul>
            </div>

          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-medium tracking-wide">
            <p>© 2026 Onduwa Supermarket. Designed with React & Tailwind.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
               <span className="hover:text-[#1a1a1b] cursor-pointer transition-colors">Payment Secure</span>
               <span className="hover:text-[#1a1a1b] cursor-pointer transition-colors">Privacy</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;
