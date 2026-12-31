'use client';

import { whatsappUrl } from '@/data/contact';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WhatsAppLogo from './WhatsAppLogo';

export default function StickyContact({ href = whatsappUrl }: { href?: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3">
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg whitespace-nowrap"
          >
            WhatsApp’tan yazın
          </motion.span>
        )}
      </AnimatePresence>

      <div className="relative">
        {/* Ping ring */}
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-40" />
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative text-white w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] flex items-center justify-center shadow-xl shadow-green-500/30 transition-colors"
          aria-label="WhatsApp ile iletişim"
        >
          <WhatsAppLogo size={32} />
        </motion.a>
      </div>
    </div>
  );
}
