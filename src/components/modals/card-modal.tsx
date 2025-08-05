'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { deck } from '@/content/deck';
import { VideoPlayer } from '@/components/ui/video-player';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export const CardModal: React.FC = () => {
  const { isCardModalOpen, currentCardId, closeCardModal } = useAppStore();

  const currentSlide = currentCardId 
    ? deck.find(slide => slide.id === currentCardId)
    : null;

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCardModal();
      }
    };

    if (isCardModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isCardModalOpen, closeCardModal]);

  if (!currentSlide) return null;

  return (
    <AnimatePresence>
      {isCardModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-dark/95 backdrop-blur-sm"
            onClick={closeCardModal}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-4xl bg-slate rounded-2xl overflow-hidden shadow-2xl glow-teal"
          >
            {/* Close Button */}
            <button
              onClick={closeCardModal}
              className="absolute top-4 right-4 z-10 p-2 bg-dark/80 hover:bg-dark rounded-full transition-colors duration-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Video Section */}
            <div className="aspect-video">
              <VideoPlayer
                src={currentSlide.trailer}
                poster={currentSlide.poster}
                autoPlay
                muted
                controls
                className="w-full h-full"
              />
            </div>

            {/* Content Section */}
            <div className="p-8">
              <div className="mb-6">
                <h2 className="font-display text-3xl font-bold text-white mb-2">
                  {currentSlide.title}
                </h2>
                <p className="text-lg text-teal font-medium">
                  {currentSlide.tagline}
                </p>
              </div>

              <p className="text-white/90 text-lg leading-relaxed mb-8">
                {currentSlide.summary}
              </p>

              <div className="flex gap-4">
                <Button 
                  className="bg-gold hover:bg-goldH text-dark font-semibold px-8 py-3 glow-gold"
                  onClick={() => {
                    // Navigate to next section or action
                    closeCardModal();
                  }}
                >
                  {currentSlide.cta}
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-teal text-teal hover:bg-teal hover:text-dark px-8 py-3"
                  onClick={closeCardModal}
                >
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};