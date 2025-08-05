'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';
import { Navigation } from '@/components/layout/navigation';
import { HeroSection } from '@/components/sections/hero-section';
import { CardCarousel } from '@/components/deck/card-carousel';
import { StickyBottom } from '@/components/sections/sticky-bottom';
import { Footer } from '@/components/layout/footer';
import { TrailerModal } from '@/components/modals/trailer-modal';
import { CardModal } from '@/components/modals/card-modal';
import { deck } from '@/content/deck';

const Index = () => {
  useScrollProgress(); // This handles scroll-based state updates

  // Group slides by section for the Netflix-style carousels
  const deckSections = [
    { title: "The Problem", slides: [deck[0]] }, // Problem
    { title: "Our Solution", slides: [deck[1]] }, // Solution  
    { title: "Market Opportunity", slides: [deck[2]] }, // Market
    { title: "Early Traction", slides: [deck[3]] }, // Traction
    { title: "Competitive Moat", slides: [deck[4]] }, // Moat
    { title: "Business Model", slides: [deck[5]] }, // Business Model
    { title: "Team", slides: [deck[6]] }, // Team
    { title: "The Ask", slides: [deck[7]] }, // Ask
  ];

  return (
    <div className="min-h-screen bg-dark">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Deck Sections - Netflix Style Carousels */}
      <main className="relative py-20">
        {deckSections.map((section, index) => (
          <CardCarousel
            key={section.title}
            title={section.title}
            slides={section.slides}
            index={index}
          />
        ))}
      </main>

      {/* Sticky Bottom CTA */}
      <StickyBottom />

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <TrailerModal />
      <CardModal />
    </div>
  );
};

export default Index;
