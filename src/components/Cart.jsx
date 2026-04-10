import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, Send, Tag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

const Cart = ({ isOpen, onClose }) => {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();
  const WHATSAPP_NUMBER = "2349061822547";

  const handleCheckout = () => {
    if (items.length === 0) return;

    let message = "Hello Onduwa Supermarket! 🛒\n\nI would like to place an order for delivery:\n\n";
    items.forEach((item) => {
      message += `• ${item.quantity}x ${item.name} - ₦${(item.price * item.quantity).toLocaleString()}\n`;
    });
    message += `\n*Total Amount:* ₦${totalPrice.toLocaleString()}\n\n*My Delivery Details:*\nName: \nAddress: \nPhone: \n\nThank you!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          
          {/* Cart Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col font-sans border-l-4 border-[#fc4c00]"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#1a1a1b] text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingCart className="h-5 w-5 text-[#fc4c00]" />
                <h2 className="text-sm font-bold tracking-widest uppercase">Shopping Bag</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:text-[#fc4c00] transition-colors"
                aria-label="Close Cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fafafa]">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-white border border-gray-100 rounded flex items-center justify-center shadow-sm">
                    <ShoppingCart className="h-6 w-6 text-gray-300" />
                  </div>
                  <div>
                    <p className="text-[#1a1a1b] font-bold text-sm uppercase tracking-wide">Your bag is empty.</p>
                    <p className="text-xs text-gray-500 mt-1">Discover fresh deals waiting for you.</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="mt-6 px-8 py-3 bg-[#fc4c00] text-white text-xs font-bold uppercase tracking-widest rounded transition-colors hover:bg-[#1a1a1b]"
                  >
                    Return to Shop
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex space-x-4 bg-white p-4 rounded border border-gray-100 shadow-sm animate-in fade-in slide-in-from-right-4">
                    <div className="h-20 w-20 flex-shrink-0 bg-gray-50 border border-gray-100 rounded overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover mix-blend-multiply"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-sm text-[#1a1a1b] leading-tight pr-4 hover:text-[#fc4c00] cursor-pointer transition-colors">{item.name}</h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <p className="text-sm font-black text-[#fc4c00] mt-1">
                        ₦{item.price.toLocaleString()}
                      </p>
                      
                      <div className="flex items-center justify-between mt-3 gap-4">
                        <div className="flex items-center border border-gray-200 rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-[#fc4c00] transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input 
                            type="text" 
                            readOnly 
                            value={item.quantity} 
                            className="w-8 text-center text-xs font-bold outline-none text-[#1a1a1b]"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-[#fc4c00] transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {items.length > 0 && (
              <div className="bg-white border-t border-gray-200">
                
                {/* Promo Code Input stub */}
                <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-gray-400" />
                  <input type="text" placeholder="Got a promo code?" className="flex-1 text-xs outline-none uppercase tracking-wide placeholder-gray-400" />
                  <button className="text-[10px] font-bold text-[#1a1a1b] uppercase tracking-widest hover:text-[#fc4c00]">Apply</button>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">Total Amount</span>
                    <span className="text-2xl font-black text-[#fc4c00]">₦{totalPrice.toLocaleString()}</span>
                  </div>
                  
                  <button
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center space-x-2 py-4 bg-[#fc4c00] text-white rounded font-bold uppercase tracking-widest text-xs hover:bg-[#1a1a1b] transition-colors shadow-lg shadow-[#fc4c00]/20 mt-2"
                  >
                    <span>Checkout via WhatsApp</span> <Send className="h-4 w-4 ml-2" />
                  </button>
                  
                  <div className="flex items-center justify-center pt-2">
                    <button
                      onClick={clearCart}
                      className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3" /> Empty Bag
                    </button>
                  </div>

                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
