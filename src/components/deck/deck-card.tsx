'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import type { DeckSlide } from '@/content/deck';

interface DeckCardProps {
  slide: DeckSlide;
  index: number;
}

export const DeckCard: React.FC<DeckCardProps> = ({ slide, index }) => {
  const { openCardModal } = useAppStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative flex-shrink-0 w-80 h-44 cursor-pointer card-hover group"
      onClick={() => openCardModal(slide.id)}
    >
      {/* Poster Image */}
      <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate">
        <img
          src={slide.poster}
          alt={slide.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
        
        {/* Play Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </div>
        </div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-display font-semibold text-lg text-white mb-1">
            {slide.title}
          </h3>
          <p className="text-sm text-white/80 line-clamp-2">
            {slide.tagline}
          </p>
        </div>
        
        {/* Hover Glow Effect */}
        <div className="absolute inset-0 rounded-xl ring-0 group-hover:ring-2 group-hover:ring-teal group-hover:glow-teal transition-all duration-300" />
      </div>
    </motion.div>
  );
};