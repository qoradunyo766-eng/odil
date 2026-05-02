import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../constants';

export default function Products() {
  const [filter, setFilter] = useState('Barchasi');
  const categories = ['Barchasi', 'Bolalar', 'Premium', 'Klassik'];

  const filteredProducts = filter === 'Barchasi' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="text-brand-yellow font-display text-2xl tracking-widest uppercase">Muzqaymoqlar</span>
        <h1 className="text-6xl md:text-[8rem] font-display uppercase leading-none mt-4">Bizning katalog</h1>
        
        <div className="flex flex-wrap gap-4 mt-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all ${
                filter === c 
                  ? 'bg-brand-yellow text-brand-navy shadow-[0_0_20px_rgba(255,215,0,0.3)]' 
                  : 'glass hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="perspective-1000 group h-[400px]"
            >
              <div className="relative w-full h-full preserve-3d transition-transform duration-500 group-hover:rotate-y-180">
                {/* Front */}
                <div className="absolute inset-0 backface-hidden glass rounded-[14px] p-6 flex flex-col items-center justify-center text-center">
                  <div className="w-[120px] h-[120px] rounded-[14px] overflow-hidden mb-6 shadow-xl border-2 border-brand-yellow/20">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/120?text=Product'; }}
                    />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[3px] text-brand-yellow opacity-70 mb-2">{product.category}</span>
                  <h3 className="text-2xl font-display tracking-wide">{product.name}</h3>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 glass rounded-[14px] p-8 flex flex-col items-center justify-center text-center bg-brand-blue/20">
                  <div className="w-16 h-16 rounded-lg overflow-hidden mb-4 opacity-70">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64?text=P'; }}
                   />
                  </div>
                  <div className="text-3xl font-display text-brand-yellow mb-4">{product.price} so'm</div>
                  <p className="text-sm opacity-80 leading-relaxed font-medium">
                    {product.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
