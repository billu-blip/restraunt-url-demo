import { useState } from 'react';
import { MenuItem, useCart } from '../contexts/CartContext';
import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { addToCart } = useCart();
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);

  const handleAddToCart = () => {
    addToCart(item, selectedPriceIndex);
  };

  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-[#E8DCC8] rounded-[32px] overflow-hidden border border-[#d8cbb5] group relative flex flex-col h-full shadow-sm hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden m-3 rounded-[24px]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Hover overlay for description */}
        <div className="absolute inset-0 bg-[#3B2B24]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm z-20">
          <p className="text-[#FBF3E8] text-center font-medium text-lg leading-snug transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            {item.description || 'A delicious treat crafted with passion.'}
          </p>
        </div>
      </div>

      <div className="p-6 pt-2 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4 gap-4">
          <h3 className="text-2xl font-bold text-[#3B2B24] brand-font leading-tight">{item.name}</h3>
          <span className="text-xl font-bold text-[#F3A903] whitespace-nowrap bg-[#3B2B24] px-3 py-1 rounded-full">
            ₹{item.prices[0]}
          </span>
        </div>

        <div className="mt-auto">
          {item.prices.length > 1 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {item.prices.map((price, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedPriceIndex(index)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                    selectedPriceIndex === index
                      ? 'bg-[#3B2B24] text-[#F3A903] border-[#3B2B24]'
                      : 'bg-[#FBF3E8] text-[#3B2B24] border-[#d8cbb5] hover:border-[#3B2B24]'
                  }`}
                >
                  {item.priceLabels?.[index] || `Option ${index + 1}`}
                  <span className="ml-1.5 opacity-90">₹{price}</span>
                </button>
              ))}
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="w-full bg-[#F3A903] hover:bg-[#e09a00] text-[#3B2B24] py-4 rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-2 mt-2 shadow-md"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
