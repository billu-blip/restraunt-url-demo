import { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { CartProvider, useCart } from './contexts/CartContext';
import { MenuCard } from './components/MenuCard';
import { CartDrawer } from './components/CartDrawer';
import { menuData, categories } from './data/menuData';
import { motion, useScroll, useTransform } from 'motion/react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import logoImg from '../imports/image-1.png';

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const { getTotalItems } = useCart();
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacityHero = useTransform(scrollY, [0, 500], [1, 0]);

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredMenu =
    activeCategory === 'All' ? menuData : menuData.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FBF3E8] text-[#3B2B24] overflow-x-hidden">
      <nav className="fixed top-0 w-full z-50 bg-[#FBF3E8]/80 backdrop-blur-md border-b border-[#d8cbb5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="The Kame Hut Logo" className="w-12 h-12 rounded-full object-cover shadow-sm border border-[#d8cbb5]" />
              <span className="font-bold text-2xl brand-font tracking-wide">The Kame Hut</span>
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 bg-[#E8DCC8] hover:bg-[#d8cbb5] rounded-full transition-colors flex items-center justify-center border border-[#d8cbb5]"
            >
              <ShoppingCart className="w-6 h-6 text-[#3B2B24]" />
              {getTotalItems() > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-[#F3A903] text-[#3B2B24] text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-[#FBF3E8]"
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Cinematic Parallax Background */}
        <motion.div 
          style={{ y: yHero, opacity: opacityHero }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-[#FBF3E8]/30 backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FBF3E8] via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1677783140831-d85b89ac0ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFlc3RoZXRpYyUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzc3MzkzOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            className="w-full h-full object-cover object-center opacity-80"
            alt="Japanese aesthetic restaurant background"
          />
        </motion.div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 mt-20">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tight brand-font leading-[1.1]">
              Where old memories <br/>
              <span className="text-[#F3A903] drop-shadow-sm stroke-[#3B2B24]" style={{ WebkitTextStroke: '1px #3B2B24' }}>
                meet new flavors.
              </span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-xl sm:text-2xl mb-12 font-medium opacity-80 max-w-2xl mx-auto"
          >
            A premium Japandi culinary experience inspired by your favorite nostalgia.
          </motion.p>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="px-10 py-5 bg-[#F3A903] text-[#3B2B24] rounded-[24px] font-bold text-xl shadow-lg border border-[#e09a00] w-full sm:w-auto"
            >
              Order Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToMenu}
              className="px-10 py-5 bg-[#E8DCC8] text-[#3B2B24] rounded-[24px] font-bold text-xl shadow-sm border border-[#d8cbb5] hover:bg-[#d8cbb5] w-full sm:w-auto transition-colors"
            >
              Explore Menu
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section ref={menuRef} className="py-32 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-black mb-6 brand-font tracking-tight">Our Offerings</h2>
            <p className="text-xl opacity-70 font-medium max-w-2xl mx-auto">
              Carefully curated items blending the richness of comfort food with delicate Eastern aesthetics.
            </p>
          </div>

          <div className="flex flex-nowrap md:flex-wrap overflow-x-auto md:justify-center gap-3 mb-16 pb-4 scrollbar-hide snap-x">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory('All')}
              className={`snap-center shrink-0 px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 border ${
                activeCategory === 'All'
                  ? 'bg-[#3B2B24] text-[#F3A903] border-[#3B2B24] shadow-md'
                  : 'bg-[#E8DCC8] text-[#3B2B24] border-[#d8cbb5] hover:bg-[#d8cbb5]'
              }`}
            >
              All
            </motion.button>
            {categories.map((category) => (
              <motion.button
                whileTap={{ scale: 0.95 }}
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`snap-center shrink-0 px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 border ${
                  activeCategory === category
                    ? 'bg-[#3B2B24] text-[#F3A903] border-[#3B2B24] shadow-md'
                    : 'bg-[#E8DCC8] text-[#3B2B24] border-[#d8cbb5] hover:bg-[#d8cbb5]'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 1024: 3 }}>
            <Masonry gutter="24px">
              {filteredMenu.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <MenuCard item={item} />
                </motion.div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      </section>

      <footer className="bg-[#3B2B24] text-[#FBF3E8] py-20 px-4 rounded-t-[48px] border-t border-[#d8cbb5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img src={logoImg} alt="The Kame Hut Logo" className="w-16 h-16 rounded-full object-cover border-2 border-[#F3A903]" />
                <span className="font-bold text-3xl brand-font text-[#F3A903]">The Kame Hut</span>
              </div>
              <p className="text-[#E8DCC8] text-lg font-medium opacity-80 max-w-sm">
                Where old memories meet new flavors. A journey through taste and nostalgia.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-2xl mb-6 brand-font text-[#F3A903]">Get in Touch</h3>
              <div className="flex items-center gap-3 text-[#E8DCC8] hover:text-[#FBF3E8] transition-colors mb-4 font-medium">
                <Mail className="w-5 h-5" />
                <a href="mailto:housethekame@gmail.com">housethekame@gmail.com</a>
              </div>
              <div className="text-[#E8DCC8] font-medium">
                <p>WhatsApp: +91 97599 99820</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-2xl mb-6 brand-font text-[#F3A903]">Follow Us</h3>
              <div className="flex gap-4">
                <motion.a whileHover={{ y: -4 }} href="#" className="w-12 h-12 bg-[#FBF3E8]/10 hover:bg-[#F3A903] hover:text-[#3B2B24] rounded-full flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a whileHover={{ y: -4 }} href="#" className="w-12 h-12 bg-[#FBF3E8]/10 hover:bg-[#F3A903] hover:text-[#3B2B24] rounded-full flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </motion.a>
                <motion.a whileHover={{ y: -4 }} href="#" className="w-12 h-12 bg-[#FBF3E8]/10 hover:bg-[#F3A903] hover:text-[#3B2B24] rounded-full flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="border-t border-[#FBF3E8]/10 pt-8 text-center text-[#E8DCC8] font-medium">
            <p>&copy; 2026 The Kame Hut. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {getTotalItems() > 0 && (
        <motion.button
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 bg-[#F3A903] text-[#3B2B24] px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold border border-[#e09a00] z-40 md:hidden"
        >
          <ShoppingCart className="w-5 h-5" />
          View Cart ({getTotalItems()})
        </motion.button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}