import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Search, Heart, Truck, ShieldCheck, Headset, RefreshCcw } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { PRODUCTS as MOCK_PRODUCTS } from '../assets/data';




// Product Card Component (WordPress Style)
const WPProductCard = ({ product, onAddToCart }) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product);
    if (onAddToCart) onAddToCart();
  };

  return (
    <article className="group bg-white rounded-lg border border-gray-100 p-4 transition-all hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex flex-col items-center relative overflow-hidden text-center cursor-pointer">
      {/* Hover Action Buttons */}
      <div className="absolute right-4 top-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 translate-x-4 group-hover:translate-x-0">
        <button className="w-8 h-8 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#fc4c00] hover:text-white transition-colors"><Search className="h-3 w-3" /></button>
        <button className="w-8 h-8 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#fc4c00] hover:text-white transition-colors"><Heart className="h-3 w-3" /></button>
      </div>

      <div className="w-full h-40 mb-4 flex justify-center items-center overflow-hidden">
        <img src={product.image} alt={product.name} className="h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
      </div>

      <h4 className="text-sm font-bold text-[#1a1a1b] mb-1 group-hover:text-[#fc4c00] transition-colors">{product.name}</h4>
      <div className="text-[#fc4c00] font-black text-lg mb-2">₦{product.price.toLocaleString()}</div>

      <div className="flex gap-1 text-[#fc4c00] mb-4">
        <Star className="h-3 w-3 fill-current" />
        <Star className="h-3 w-3 fill-current" />
        <Star className="h-3 w-3 fill-current" />
        <Star className="h-3 w-3 fill-current" />
        <Star className="h-3 w-3 text-gray-300" />
      </div>

      <button onClick={handleAddToCart} className="w-full py-2 border-2 border-transparent bg-gray-50 text-[#1a1a1b] font-bold text-xs uppercase tracking-widest rounded flex justify-center items-center gap-2 group-hover:bg-[#fc4c00] group-hover:text-white transition-colors">
        <ShoppingCart className="h-4 w-4" /> Add to cart
      </button>
    </article>
  );
};


const ProductList = ({ onAddToCart }) => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [categories, setCategories] = useState(['Vegetables', 'Fruits', 'Grains', 'Meats', 'Spices', 'Dairy']);
  const [testimonials, setTestimonials] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';

      try {
        // Fetch Products
        const prodRes = await fetch(`${apiUrl}/api/products/`);
        if (prodRes.ok) {
          const prodData = await prodRes.json();
          setProducts(prodData.map(p => ({
            ...p,
            price: parseFloat(p.price),
            image: p.image_url || p.image // Support both snake_case and camelCase
          })));
        }

        // Fetch Categories
        const catRes = await fetch(`${apiUrl}/api/categories/`);
        if (catRes.ok) {
          const catData = await catRes.json();
          if (catData.length > 0) setCategories(catData.map(c => c.name));
        }

        // Fetch Testimonials
        const testRes = await fetch(`${apiUrl}/api/testimonials/`);
        if (testRes.ok) {
          const testData = await testRes.json();
          if (testData.length > 0) setTestimonials(testData);
        }

      } catch (err) {
        console.warn("CMS Data fetch failed, using fallback content.", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const displayedProducts = showAll ? products : products.slice(0, 4);

  return (
    <div className="bg-[#fafafa] w-full pb-20 font-sans">

      {/* Shop By Category */}
      <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center text-3xl font-black text-[#1a1a1b] mb-10 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gray-300 block"></span>
          Shop by <span className="text-gray-400 font-light">category</span>
          <span className="h-px w-12 bg-gray-300 block"></span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <a key={cat} href="#shop" className="flex flex-col items-center p-6 bg-white border border-gray-100 hover:border-[#fc4c00] hover:shadow-lg transition-all rounded-lg group">
              <div className="w-16 h-16 rounded-full bg-orange-50 mb-4 flex items-center justify-center text-2xl group-hover:bg-[#fc4c00] transition-colors">
                <span className="group-hover:text-white transition-colors text-[#fc4c00] font-bold">0{i + 1}</span>
              </div>
              <span className="text-sm font-bold text-[#1a1a1b] uppercase tracking-wider">{cat}</span>
              {/* <span className="text-[10px] text-gray-400 mt-1">10+ items</span> */}
            </a>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-center text-3xl font-black text-[#1a1a1b] mb-10 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gray-300 block"></span>
          Trending <span className="border-b-2 border-[#fc4c00] pb-1">products</span>
          <span className="h-px w-12 bg-gray-300 block"></span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {displayedProducts.map(product => <WPProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
        </div>

        <div className="text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-block bg-[#fc4c00] text-white px-8 py-3 rounded-md text-sm font-bold tracking-widest uppercase hover:bg-[#1a1a1b] transition-colors"
          >
            {showAll ? 'Show Less' : 'All Products'} <span>{showAll ? '▲' : '▼'}</span>
          </button>
        </div>
      </section>

      {/* Middle Dark Promotional Banner */}
      <section className="w-full bg-[#1a1a1b] mt-20 mb-16 py-16 relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-1/2">
            <span className="bg-[#fc4c00] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm mb-6 inline-block">100% Organic</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 font-serif italic">
              The originally<br />grocery store !
            </h2>
            <p className="text-gray-400 text-sm mb-8 max-w-md">Experience the purest, freshest ingredients curated directly from local farmers to your kitchen table.</p>
            <a href="#shop" className="inline-block border-2 border-[#fc4c00] bg-transparent text-[#fc4c00] px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#fc4c00] hover:text-white transition-colors">
              Discover ►
            </a>
          </div>
          <div className="w-full md:w-1/2 flex justify-center relative">
            {/* Split imagery style from reference */}
            <div className="w-72 h-72 rounded-full border-[12px] border-[#252525] overflow-hidden flex shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1601000938259-9e92002320b2?auto=format&fit=crop&q=80&w=400" alt="Snacks" className="w-1/2 h-full object-cover" />
              <img src="https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=400" alt="Nuts" className="w-1/2 h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Features Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-gray-200 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Truck className="h-8 w-8 text-[#fc4c00]" />, title: "Free delivery", desc: "For orders over ₦40,000" },
            { icon: <RefreshCcw className="h-8 w-8 text-[#fc4c00]" />, title: "15 Days return", desc: "If goods have problems" },
            { icon: <ShieldCheck className="h-8 w-8 text-[#fc4c00]" />, title: "Secure payment", desc: "100% secure checkout" },
            { icon: <Headset className="h-8 w-8 text-[#fc4c00]" />, title: "24/7 Support", desc: "Dedicated support team" }
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 group">
              <div className="p-3 bg-white rounded-full shadow-sm group-hover:-translate-y-1 transition-transform">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-[#1a1a1b] font-bold text-sm uppercase tracking-wider">{feature.title}</h4>
                <p className="text-gray-400 text-xs mt-1">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        <h2 className="text-center text-3xl font-black text-[#1a1a1b] mb-12 flex items-center justify-center gap-4">
          Happy clients <span className="border-b-2 border-[#1a1a1b] pb-1">love</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <div key={test.id || i} className="bg-white p-8 border border-gray-100 rounded-xl relative hover:border-[#fc4c00]/30 transition-colors">
              <div className="text-4xl text-[#fc4c00] font-serif absolute top-4 left-6">"</div>
              <div className="flex gap-1 text-[#fc4c00] mb-4 mt-6">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className={`h-3 w-3 ${s <= (test.rating || 5) ? 'fill-current' : 'text-gray-200'}`} />)}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 italic">
                "{test.content || "The finest groceries I've ever ordered. Produce arrived fresh and exactly on time."}"
              </p>
              <div className="flex items-center gap-4 border-t border-gray-50 pt-4">
                <img src={test.avatar_url || `https://i.pravatar.cc/100?img=${i + 15}`} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-[#fc4c00]" />
                <div>
                  <h5 className="text-[#1a1a1b] font-bold text-sm uppercase">{test.customer_name || "Sarah Miller"}</h5>
                  <span className="text-gray-400 text-[10px] uppercase">{test.designation || "Loyal Customer"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Logo Ribbon (Brands) */}
      <section className="bg-white py-12 border-y border-gray-100 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500 gap-8">
          <span className="font-serif italic text-2xl font-black text-gray-800">Nestle</span>
          <span className="font-serif italic text-2xl font-black text-gray-800">Knorr</span>
          <span className="font-serif italic text-2xl font-black text-gray-800">Kellogg's</span>
          <span className="font-serif italic text-2xl font-black text-gray-800">Maggi</span>
          <span className="font-serif italic text-2xl font-black text-gray-800">Lipton</span>
        </div>
      </section>



    </div>
  );
};

export default ProductList;