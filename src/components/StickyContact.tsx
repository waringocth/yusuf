'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

export default function StickyContact({ href = 'https://wa.me/905374332141' }: { href?: string }) {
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
          className="relative w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center shadow-xl shadow-green-500/30 transition-colors"
          aria-label="WhatsApp ile iletişim"
        >
          <MessageCircle className="w-8 h-8 text-white" />
          <Phone className="absolute w-3.5 h-3.5 text-white fill-white" />
        </motion.a>
      </div>
    </div>
  );
}
