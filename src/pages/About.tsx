import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { STATS, TIMELINE, PRODUCTS } from '../constants';

export default function About() {
  const images = PRODUCTS.map(p => p.image);
  const badges = ['ISO 9001', 'GOST', 'Halol', 'Sifat Nazorati'];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {/* Intro */}
      <section className="mb-32">
        <span className="text-brand-yellow font-display text-2xl tracking-widest uppercase">Biz Haqimizda</span>
        <h1 className="text-6xl md:text-[8rem] font-display uppercase leading-none mt-4">Anjan Muzqaymoqlari</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-20 items-center">
          <div className="space-y-6 text-lg opacity-80 leading-relaxed font-medium">
            <p>
              "Anjan" brendi Andijon shahrining qoq markazida, 2008-yildan buyon o'z faoliyatini yuritib kelmoqda. 
              Bizning asosiy maqsadimiz — aholini sifatli, tabiiy va mazali muzqaymoqlar bilan ta'minlashdir.
            </p>
            <p>
              Mahsulotlarimiz eng zamonaviy texnologiyalar asosida, barcha xalqaro standartlarga javob beradigan zavodimizda ishlab chiqariladi. 
              Hozirda 30 dan ortiq turdagi muzqaymoqlarimiz O'zbekistonning barcha viloyatlariga yetkazib berilmoqda.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {STATS.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-2xl text-center flex flex-col justify-center"
              >
                <div className="text-4xl md:text-5xl font-display text-brand-yellow">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest opacity-60 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-32">
        <h2 className="text-4xl md:text-6xl font-display uppercase mb-16 text-center">Rivojlanish yo'li</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {TIMELINE.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative p-8 glass rounded-2xl border-t-4 border-brand-yellow"
            >
              <div className="text-3xl font-display text-brand-yellow mb-4">{item.year}</div>
              <p className="text-sm font-semibold opacity-80">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Factory & Certs */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-[14px] overflow-hidden shadow-2xl relative group h-[400px]"
        >
          <img 
            src="unnamed__19_.jpg" 
            alt="Zavod" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800?text=Zavod'; }}
          />
          <div className="absolute inset-0 bg-brand-navy/30" />
          <div className="absolute top-8 left-8 glass px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Bizning Zavod
          </div>
        </motion.div>

        <div className="space-y-12">
          <div>
            <h3 className="text-4xl font-display uppercase mb-6">Sifat va Xavfsizlik</h3>
            <p className="opacity-70 font-medium">
              Biz har bir mahsulot pishirish jarayonini qattiq nazorat ostiga olganmiz. 
              Faqat tabiiy sut va yuqori sifatli qo'shimchalardan foydalanamiz.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {badges.map(badge => (
              <div key={badge} className="flex items-center gap-3 glass p-4 rounded-xl">
                <CheckCircle2 className="text-brand-yellow" size={20} />
                <span className="font-bold text-sm tracking-wide">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section>
        <h2 className="text-4xl md:text-6xl font-display uppercase mb-16">Galereya</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 0.98 }}
              className="rounded-[14px] overflow-hidden aspect-square glass"
            >
              <img 
                src={img} 
                alt="" 
                className="w-full h-full object-cover" 
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400'; }}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
