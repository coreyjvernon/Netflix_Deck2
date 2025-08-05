import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export const useScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { setStickyBottomVisible } = useAppStore();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      
      setScrollProgress(progress);
      
      // Show sticky bottom at 70% scroll
      setStickyBottomVisible(progress >= 0.7);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [setStickyBottomVisible]);

  return scrollProgress;
};