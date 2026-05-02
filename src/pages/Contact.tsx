import { FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, Instagram, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Habaringiz yuborildi! Tez orada bog\'lanamiz.');
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="text-brand-yellow font-display text-2xl tracking-widest uppercase">Bog'lanish</span>
        <h1 className="text-6xl md:text-[8rem] font-display uppercase leading-none mt-4">Biz bilan aloqa</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Info & Map */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass p-8 rounded-2xl space-y-4">
              <MapPin className="text-brand-yellow" size={28} />
              <h4 className="font-display text-xl tracking-wider">Manzil</h4>
              <p className="opacity-70 text-sm font-semibold">Industrial-12, Andijon shahar, 710000</p>
            </div>
            <div className="glass p-8 rounded-2xl space-y-4">
              <Phone className="text-brand-yellow" size={28} />
              <h4 className="font-display text-xl tracking-wider">Telefon</h4>
              <p className="opacity-70 text-sm font-semibold">+998 55 500 13 33</p>
            </div>
            <div className="glass p-8 rounded-2xl space-y-4">
              <Clock className="text-brand-yellow" size={28} />
              <h4 className="font-display text-xl tracking-wider">Ish vaqti</h4>
              <p className="opacity-70 text-sm font-semibold">Dush — Yaksh: 24/7</p>
            </div>
            <a 
              href="https://instagram.com/surprise_icecream"
              target="_blank"
              rel="noreferrer"
              className="glass p-8 rounded-2xl space-y-4 hover:bg-brand-yellow hover:text-brand-navy transition-all group"
            >
              <Instagram className="text-brand-yellow group-hover:text-brand-navy" size={28} />
              <h4 className="font-display text-xl tracking-wider">Instagram</h4>
              <p className="opacity-70 text-sm font-semibold group-hover:opacity-100">@surprise_icecream</p>
            </a>
          </div>

          <div className="h-[400px] rounded-3xl overflow-hidden glass shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12089.471694903332!2d72.3524!3d40.7584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bc901ef6c5d9e1%3A0xe726715f20f0e8f8!2sAndijan%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1714660000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Form */}
        <div className="glass p-12 rounded-[32px]">
          <h3 className="text-4xl font-display uppercase mb-12">Habar yuboring</h3>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest opacity-50 block">Ismingiz</label>
              <input 
                required
                type="text" 
                placeholder="Ismingizni kiriting"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-yellow/50 focus:bg-white/10 transition-all"
              />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest opacity-50 block">Telefon raqamingiz</label>
              <input 
                required
                type="tel" 
                placeholder="+998 90 123 45 67"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-yellow/50 focus:bg-white/10 transition-all"
              />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest opacity-50 block">Sizning habaringiz</label>
              <textarea 
                required
                rows={4}
                placeholder="Savol yoki taklifingizni yozing..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-yellow/50 focus:bg-white/10 transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-yellow text-brand-navy py-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(255,215,0,0.3)] transition-all"
            >
              Yuborish <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
