'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

export const Navigation: React.FC = () => {
  const openCalendly = () => {
    // This would open a Calendly modal/popup
    window.open('https://calendly.com/{{CALENDLY_LINK}}', '_blank');
  };

  const downloadDeck = () => {
    // This would trigger download of the full deck
    window.open('/deck/{{FULL_DECK_PDF}}', '_blank');
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-40 bg-dark/80 backdrop-blur-xl border-b border-slate/50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-gold to-goldH rounded-lg flex items-center justify-center mr-3">
            <span className="text-dark font-display font-bold text-xl">C</span>
          </div>
          <span className="font-display text-xl font-bold text-white">
            CASEE
          </span>
        </motion.div>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            href="#about"
            className="text-white/80 hover:text-white transition-colors duration-200 font-medium"
          >
            About
          </motion.a>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            onClick={openCalendly}
            className="text-white/80 hover:text-white transition-colors duration-200 font-medium"
          >
            Book Demo
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              onClick={downloadDeck}
              className="bg-gold hover:bg-goldH text-dark font-semibold px-6 py-2 glow-gold"
            >
              Get the Full Deck
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
};