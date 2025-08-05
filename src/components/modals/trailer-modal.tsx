'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { heroContent } from '@/content/deck';
import { VideoPlayer } from '@/components/ui/video-player';
import { useEffect } from 'react';

export const TrailerModal: React.FC = () => {
  const { isTrailerModalOpen, closeTrailerModal } = useAppStore();

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeTrailerModal();
      }
    };

    if (isTrailerModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isTrailerModalOpen, closeTrailerModal]);

  return (
    <AnimatePresence>
      {isTrailerModalOpen && (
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
            onClick={closeTrailerModal}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-6xl bg-slate rounded-2xl overflow-hidden shadow-2xl glow-gold"
          >
            {/* Close Button */}
            <button
              onClick={closeTrailerModal}
              className="absolute top-4 right-4 z-10 p-2 bg-dark/80 hover:bg-dark rounded-full transition-colors duration-200"
              aria-label="Close trailer"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Video Section */}
            <div className="aspect-video">
              <VideoPlayer
                src={heroContent.trailer}
                autoPlay
                muted
                controls
                className="w-full h-full"
              />
            </div>

            {/* Optional content overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/90 to-transparent p-8">
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                {heroContent.title}
              </h2>
              <p className="text-lg text-teal">
                {heroContent.subtitle}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};