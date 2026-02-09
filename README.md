# PayParo Landing Page - Production Components

Enterprise-grade Next.js components for a modern fintech landing page with Apple-style animations and AI-powered features.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Custom SVG

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── layout/
│   │   └── Navbar.tsx      # Fixed navbar with glass morphism
│   ├── sections/
│   │   └── HeroSection.tsx # Hero with carousel and typing effect
│   └── ui/
│       └── button.tsx      # shadcn button component
├── hooks/
│   └── useScrollPosition.ts # Custom scroll detection hook
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/
│   └── images/
│       └── phones/         # Phone mockup images (add your images here)
│           ├── phone-1.png
│           ├── phone-2.png
│           └── phone-3.png
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.mjs
```

## 🎨 Component Features

### Navbar.tsx
- Fixed position with transparent-to-blur transition
- Apple-style glass morphism effect on scroll
- Smooth Framer Motion animations
- Responsive mobile menu button
- Gradient CTA button with hover effects
- Custom PayParo logo SVG

**Key Features:**
- `backdrop-filter: blur(20px)` for glass effect
- Scroll detection via custom hook
- Staggered menu item animations
- Hover states with scale transforms

### HeroSection.tsx
- Full-screen hero with dark theme (#080D09)
- Auto-rotating phone carousel (3 slides)
- Dynamic typing effect synchronized with carousel
- Animated background glows
- Responsive grid layout
- Store download buttons
- Trust indicators

**Key Features:**
- Words rotate: ESCROW → PAYMENTS → TRUST
- Smooth fade/slide transitions
- Floating glow animations
- Gradient text effects
- Carousel indicators

## 📦 Installation

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Add Missing Dependencies

If you need the Tailwind animation plugin:

```bash
npm install tailwindcss-animate
```

### 3. Add Phone Images

Place your phone mockup images in the `public/images/phones/` directory:

```
public/
└── images/
    └── phones/
        ├── phone-1.png
        ├── phone-2.png
        └── phone-3.png
```

**Image Requirements:**
- Aspect ratio: 9:16 (portrait)
- Recommended size: 1080x1920px
- Format: PNG with transparency
- Include actual app interface screenshots

## 🎯 Usage

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the page.

### Production Build

```bash
npm run build
npm run start
```

### Import Components

```tsx
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';

export default function Page() {
  return (
    <>
      <Navbar />
      <HeroSection />
    </>
  );
}
```

## 🎨 Customization

### Colors

The primary brand colors are defined inline but can be extracted to Tailwind config:

```tsx
// Primary: #0091E5 (Blue)
// Secondary: #00E5A0 (Green)
// Background: #080D09 (Dark)
```

### Carousel Timing

Change the carousel interval in `HeroSection.tsx`:

```tsx
useEffect(() => {
  const interval = setInterval(() => {
    // Change slides every 4 seconds
    setCurrentSlide((prev) => (prev + 1) % phoneImages.length);
  }, 4000); // Adjust this value
}, []);
```

### Dynamic Words

Modify the rotating words in `HeroSection.tsx`:

```tsx
const dynamicWords = ['ESCROW', 'PAYMENTS', 'TRUST'];
// Change to your preferred words
```

### Typing Speed

Adjust typing animation speed:

```tsx
const timeout = setTimeout(() => {
  setDisplayedText((prev) => prev + text[currentIndex]);
  setCurrentIndex((prev) => prev + 1);
}, 100); // Lower = faster typing
```

## 🎭 Animation Details

### Navbar Glass Effect

```tsx
// Activates on scroll
animate={{
  backgroundColor: isScrolled 
    ? 'rgba(8, 13, 9, 0.75)' 
    : 'rgba(8, 13, 9, 0)',
}}
style={{
  backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
}}
```

### Phone Carousel Transitions

```tsx
initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
animate={{ opacity: 1, scale: 1, rotateY: 0 }}
exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
```

### Background Glows

```tsx
animate={{
  y: [0, -30, 0],
  scale: [1, 1.1, 1],
}}
transition={{
  duration: 8,
  repeat: Infinity,
  ease: 'easeInOut',
}}
```

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- Alt text for images (add to Image components)

## 📱 Responsiveness

- Mobile-first approach
- Breakpoints: sm, md, lg, xl, 2xl
- Stacked layout on mobile
- Hamburger menu (placeholder - implement full menu)

## 🔧 TypeScript

All components are fully typed:

```tsx
interface ScrollPosition {
  scrollY: number;
  isScrolled: boolean;
}

interface TypingTextProps {
  text: string;
}
```

## 🎨 Design System

### Typography Scale
- Heading: 5xl → 6xl → 7xl → 8xl
- Body: lg → xl
- Small: xs → sm

### Spacing
- Container padding: 6 (mobile) → 8 (desktop)
- Section gap: 12 → 16
- Component gap: 4 → 8

### Border Radius
- Buttons: rounded-full, rounded-2xl
- Phones: rounded-[3rem]
- Cards: rounded-lg

## 🚀 Performance Tips

1. **Image Optimization**: Use Next.js Image component with proper sizing
2. **Lazy Loading**: Images load with priority flag for above-fold content
3. **Animation Performance**: CSS transforms over position changes
4. **Passive Listeners**: Scroll listeners use `{ passive: true }`

## 📝 Additional Notes

### Store Buttons
The Apple App Store and Google Play buttons use placeholder URLs. Update them:

```tsx
<a href="https://apps.apple.com/your-app" />
<a href="https://play.google.com/store/apps/your-app" />
```

### Trust Indicators
The user count badges are placeholder. Replace with real data:

```tsx
<div className="text-white">1k</div>
// Replace with actual user count
```

## 🐛 Troubleshooting

### Images not showing?
Ensure your images are in `public/images/phones/` and paths match exactly.

### Blur effect not working?
Check browser support for `backdrop-filter`. Add vendor prefix if needed.

### TypeScript errors?
Run `npm install` again and ensure all @types packages are installed.

### Animations stuttering?
Check browser performance. Reduce blur amount or animation complexity.

## 📄 License

This code is provided as-is for your project. Modify as needed.

## 🤝 Contributing

This is a production component set. Feel free to extend with:
- Mobile menu implementation
- Additional sections (Features, FAQs, etc.)
- Form components
- Analytics integration
- SEO optimization

---

Built with ❤️ using Next.js, TypeScript, and Framer Motion