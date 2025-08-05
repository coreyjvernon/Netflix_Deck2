'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';

export const StickyBottom: React.FC = () => {
  const { showStickyBottom } = useAppStore();

  const openCalendly = () => {
    window.open('https://calendly.com/{{CALENDLY_LINK}}', '_blank');
  };

  const downloadPnL = () => {
    window.open('/downloads/{{MODEL_V1_PNL}}.pdf', '_blank');
  };

  return (
    <AnimatePresence>
      {showStickyBottom && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-30 bg-slate/95 backdrop-blur-xl border-t border-slate/50"
        >
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Text */}
            <div className="text-center sm:text-left">
              <h3 className="font-display text-xl font-semibold text-white mb-1">
                Ready to deploy CASEE?
              </h3>
              <p className="text-muted text-sm">
                Join the revenue revolution and compress your sales cycles.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={openCalendly}
                className="bg-gold hover:bg-goldH text-dark font-semibold px-6 py-3 glow-gold"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Live Demo
              </Button>
              
              <Button
                onClick={downloadPnL}
                variant="outline"
                className="border-teal text-teal hover:bg-teal hover:text-dark px-6 py-3"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Model v1 P&L
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};