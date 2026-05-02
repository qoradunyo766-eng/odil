import { useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { NAV_LINKS } from '../constants';

export default function PageDots() {
  const location = useLocation();

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {NAV_LINKS.map((link) => {
        const isActive = location.pathname === link.path;
        return (
          <Link key={link.path} to={link.path}>
            <motion.div
              animate={{
                height: isActive ? 32 : 10,
                backgroundColor: isActive ? '#FFD700' : 'rgba(255,255,255,0.3)',
              }}
              className="w-2 rounded-full transition-colors cursor-pointer hover:bg-brand-yellow/50"
            />
          </Link>
        );
      })}
    </div>
  );
}
