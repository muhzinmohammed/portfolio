# Portfolio Installation & Setup

## Installation Commands

Run these commands in your terminal to install all dependencies:

```bash
cd my-portfolio

# Install all required dependencies
npm install framer-motion gsap @react-three/fiber @react-three/drei three @lottiefiles/react-lottie-player react-router-dom

# Install Tailwind CSS and its dependencies (if not already installed)
npm install -D tailwindcss postcss autoprefixer

# Install TypeScript types for Three.js (optional but recommended)
npm install -D @types/three
```

## Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── AnimatedButton.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Footer.tsx
│   │   ├── GradientText.tsx
│   │   └── NavBar.tsx
│   ├── sections/
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   └── layout/
│       └── PageWrapper.tsx
├── data/
│   ├── experience.json
│   ├── projects.json
│   └── skills.json
├── hooks/
│   ├── useCursorPosition.ts
│   ├── useParallax.ts
│   └── useScrollAnimation.ts
├── utils/
│   ├── animationConfig.ts
│   └── constants.ts
├── App.tsx
└── main.tsx
```

## Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

### Update Personal Information

1. **Projects**: Edit `src/data/projects.json`
2. **Experience**: Edit `src/data/experience.json`
3. **Skills**: Edit `src/data/skills.json`
4. **Contact Info**: Update email and social links in:
   - `src/components/sections/Contact.tsx`
   - `src/components/ui/Footer.tsx`

### Theme Colors

Colors are defined in:

- `src/utils/constants.ts` - JavaScript constants
- `src/index.css` - CSS variables

### Animations

Animation configurations are in:

- `src/utils/animationConfig.ts` - Framer Motion presets
- Individual components for custom animations

## Features Implemented

✅ Dark theme with gradient backgrounds
✅ Custom magnetic cursor
✅ 3D background with React Three Fiber
✅ Smooth scroll animations
✅ Typewriter effect
✅ Gradient text animations
✅ Project filtering
✅ Responsive design
✅ Glassmorphism effects
✅ Timeline experience section
✅ Animated skill cards
✅ Contact form
✅ Social media links

## Next Steps

1. Replace placeholder images with your project screenshots
2. Update all personal information in data files
3. Add your actual project links and GitHub repositories
4. Customize colors and animations to match your brand
5. Add real project images to `/public/images/` directory
6. Deploy to Vercel, Netlify, or your preferred hosting platform
