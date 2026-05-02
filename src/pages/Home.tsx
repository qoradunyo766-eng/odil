import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function Home() {
  const featured = PRODUCTS.slice(0, 3);

  const floatingImages = [
    { src: '2022-10-10.jpg', class: 'top-[10%] left-[5%] animate-float-a' },
    { src: '2022-10-10__1_.jpg', class: 'top-[40%] right-[10%] animate-float-b' },
    { src: '2022-10-10__2_.jpg', class: 'bottom-[15%] left-[15%] animate-float-c' },
    { src: 'unnamed__19_.jpg', class: 'top-[20%] right-[30%] animate-float-a' },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20">
        {/* Floating Background Images */}
        {floatingImages.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt=""
            className={`absolute w-64 h-64 object-cover rounded-[14px] opacity-[0.13] blur-[1px] pointer-events-none z-0 ${img.class}`}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=Product';
            }}
          />
        ))}

        <div className="z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[5rem] md:text-[9rem] font-display leading-[0.8] tracking-tighter flex flex-col items-center"
          >
            <span>BARCHASI</span>
            <span className="text-brand-yellow">SIZ</span>
            <span>UCHUN</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-lg md:text-xl opacity-70 max-w-xl mx-auto font-medium"
          >
            Andijonning eng shirin va sifatli muzqaymoqlari brendi. 
            Sifat va lazzat uyg'unligi bitta mahsulotda.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex flex-col md:flex-row gap-4 justify-center"
          >
            <Link 
              to="/products"
              className="bg-brand-yellow text-brand-navy px-8 py-4 rounded-full font-bold uppercase tracking-wider flex items-center gap-2 hover:translate-y-[-2px] hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all"
            >
              Mahsulotlarni Ko'rish <ArrowRight size={20} />
            </Link>
            <Link 
              to="/contact"
              className="glass px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:translate-y-[-2px] transition-all"
            >
              Bog'lanish
            </Link>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-lg">
            <span className="text-brand-yellow font-display text-2xl tracking-widest uppercase">Tanlanganlar</span>
            <h2 className="text-5xl md:text-7xl font-display mt-2 uppercase">Eng sara mahsulotlarimiz</h2>
          </div>
          <Link 
            to="/products" 
            className="text-brand-yellow flex items-center gap-2 font-bold uppercase tracking-widest group"
          >
            Barchasini ko'rish 
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[14px] shadow-2xl aspect-square">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/500x500?text=Anjan+Product';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-8">
                  <span className="text-xs font-bold uppercase tracking-[3px] text-brand-yellow/80">{product.category}</span>
                  <h3 className="text-2xl font-display tracking-wide mt-1">{product.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
