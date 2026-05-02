import { Link } from 'react-router-dom';
import { Instagram, Phone, MapPin, Mail } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export default function Footer() {
  return (
    <footer className="glass border-t mt-20 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="text-4xl font-display text-brand-yellow tracking-[6px]">
            anjan
          </Link>
          <div className="flex flex-col gap-3 opacity-70 text-sm">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-yellow shrink-0" />
              <span>Industrial-12, Andijon shahar, 710000</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-brand-yellow shrink-0" />
              <span>+998 55 500 13 33</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-brand-yellow shrink-0" />
              <span>info@anjan.uz</span>
            </div>
          </div>
        </div>

        {/* Pages */}
        <div className="flex flex-col gap-6">
          <h4 className="font-display text-xl tracking-wider text-brand-yellow">Sahifalar</h4>
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map(link => (
              <Link 
                key={link.path} 
                to={link.path}
                className="opacity-70 hover:opacity-100 hover:text-brand-yellow transition-all"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Social */}
        <div className="flex flex-col gap-6">
          <h4 className="font-display text-xl tracking-wider text-brand-yellow">Ijtimoiy Tarmoqlar</h4>
          <div className="flex gap-4">
            <a 
              href="https://instagram.com/surprise_icecream" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-brand-yellow hover:text-brand-navy transition-all"
            >
              <Instagram size={24} />
            </a>
          </div>
          <p className="text-xs opacity-50 mt-4 font-mono uppercase tracking-widest">
            &copy; 2026 Anjan. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}
