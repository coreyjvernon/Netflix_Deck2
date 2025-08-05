# CASEE - Netflix-Style Investment Pitch Deck

A cinematic, Netflix-inspired website showcasing CASEE's investment pitch deck with horizontal carousels, video trailers, and immersive storytelling.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:8080
```

## 🎨 Design System

**Color Palette (Dark Mode Only)**
- `--cs-dark`: #0D1B2A (primary background)
- `--cs-slate`: #1B263B (secondary background & cards)
- `--cs-teal`: #4ECDC4 (accent / hover / AI pulse)
- `--cs-gold`: #B6894B (primary CTA)
- `--cs-gold-h`: #9E763F (CTA hover)
- `--cs-text`: #F5F3F4 (primary text)
- `--cs-muted`: #AAB2BD (muted text)

**Typography**
- Display Font: Geist (headings, hero text)
- Body Font: Inter (body text, UI elements)

## 📁 Project Structure

```
src/
├── components/
│   ├── deck/                # Netflix-style deck components
│   │   ├── deck-card.tsx    # Individual deck cards
│   │   └── card-carousel.tsx # Horizontal carousels
│   ├── modals/              # Video modals
│   │   ├── trailer-modal.tsx
│   │   └── card-modal.tsx
│   ├── sections/            # Page sections
│   │   ├── hero-section.tsx
│   │   └── sticky-bottom.tsx
│   ├── layout/              # Layout components
│   │   ├── navigation.tsx
│   │   └── footer.tsx
│   └── ui/                  # Shadcn UI components
├── content/
│   └── deck.ts              # Pitch deck content data
├── store/
│   └── useAppStore.ts       # Zustand state management
├── hooks/
│   └── useScrollProgress.ts # Scroll-based interactions
└── assets/                  # Generated poster images
```

## 🎬 Features

### Netflix-Style Interface
- **8 Horizontal Carousels**: One for each pitch deck section
- **Video Trailers**: Auto-playing background videos and modal trailers
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Design**: Works seamlessly across all devices

### Pitch Deck Sections
1. **Problem**: Death by Sales Cycle
2. **Solution**: CASEE AI Commander
3. **Market**: $50B Revenue Operations Market
4. **Traction**: Early Wins & Customer Results
5. **Moat**: Network Effects & Data Compound
6. **Business Model**: SaaS + Success-Based Revenue
7. **Team**: Revenue Athletes Meet AI Engineers
8. **Ask**: $10M Series A Funding

### Interactive Elements
- **Hero Video Background**: Full-screen looping trailer
- **Card Hover Effects**: Scale animations with teal glow
- **Sticky Bottom CTA**: Appears at 70% scroll progress
- **Modal System**: Full-screen video playback with controls
- **Smooth Scrolling**: Enhanced UX with progress tracking

## 🛠 Technology Stack

- **Framework**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom Design System
- **Animations**: Framer Motion
- **State Management**: Zustand
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React

## 📝 Content Management

All pitch deck content is centralized in `src/content/deck.ts`. To update content:

```typescript
// Example: Update a deck slide
{
  id: "problem",
  title: "Your New Title",
  poster: "/path/to/new-poster.jpg",
  tagline: "Your compelling tagline",
  trailer: "/path/to/new-video.mp4",
  summary: "Your detailed summary...",
  cta: "Next Action"
}
```

## 🎥 Asset Replacement Guide

### Replace Poster Images
1. Add new images to `src/assets/`
2. Update poster paths in `src/content/deck.ts`
3. Recommended size: 1280x720px (16:9 aspect ratio)

### Replace Video Trailers
1. Upload videos to your hosting service (recommended: Cloudflare Stream)
2. Update video URLs in `src/content/deck.ts`
3. Replace `{{HERO_TRAILER_URL}}` with your hero video URL

### Update Branding
1. **Logo**: Update the logo component in `src/components/layout/navigation.tsx`
2. **Company Name**: Replace "CASEE" throughout the codebase
3. **Colors**: Modify color tokens in `src/index.css`

## 🔗 Third-Party Integrations

### Calendly Integration
```typescript
// Update Calendly link in navigation.tsx and sticky-bottom.tsx
const openCalendly = () => {
  window.open('https://calendly.com/YOUR_CALENDLY_LINK', '_blank');
};
```

### Analytics (Plausible)
```html
<!-- Update domain in footer.tsx -->
<script 
  defer 
  data-domain="YOUR_DOMAIN" 
  src="https://plausible.io/js/script.js"
/>
```

### Video Hosting (Cloudflare Stream)
Replace all `{{CLOUDFLARE_STREAM_ID}}` placeholders with your actual video URLs.

## 🎯 Customization Guide

### Add New Deck Sections
1. Add new slide object to `deck` array in `src/content/deck.ts`
2. Create corresponding carousel in `src/pages/Index.tsx`
3. Add poster image to `src/assets/`

### Modify Animations
- **Timing**: Adjust animation delays in individual components
- **Effects**: Customize Framer Motion variants
- **Transitions**: Update CSS transition durations in `src/index.css`

### Change Color Scheme
1. Update color tokens in `src/index.css` (use HSL values only)
2. Modify gradient definitions
3. Update Tailwind config in `tailwind.config.ts`

## 🚢 Deployment

### Production Build
```bash
npm run build
npm run preview
```

### Environment Variables
Create `.env.local` for production:
```env
NEXT_PUBLIC_INDEXABLE=true  # Enable search engine indexing
PLAUSIBLE_DOMAIN=your-domain.com
```

### Vercel Deployment
1. Connect repository to Vercel
2. Set environment variables
3. Deploy with automatic builds

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (optimized carousels)
- **Desktop**: > 1024px (full Netflix experience)

## ⚡ Performance Optimizations

- **Lazy Loading**: Images load on demand
- **Video Optimization**: Auto-play with reduced quality on mobile
- **Bundle Splitting**: Dynamic imports for modals
- **Asset Compression**: Optimized images and videos

## 🔧 Development

### Key Scripts
```bash
npm run dev      # Development server
npm run build    # Production build
npm run lint     # ESLint checking
npm run preview  # Preview production build
```

### Hot Reload
The development server supports hot module replacement for instant updates.

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make your changes
4. Test thoroughly
5. Submit pull request

---

**Built with ❤️ for the future of revenue operations**