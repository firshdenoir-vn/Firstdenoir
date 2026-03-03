# 💻 LUXE SCENT - Development Guide

Complete guide for developers working on LUXE SCENT project.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm 7.x or higher
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone the repository
cd luxe-scent

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

---

## 📁 Project Structure

```
luxe-scent/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx       # Navigation & branding
│   │   ├── Footer.tsx       # Footer with links
│   │   ├── Hero.tsx         # Hero sections
│   │   ├── Newsletter.tsx   # Newsletter signup
│   │   ├── ProductCard.tsx  # Product card component
│   │   └── index.ts         # Barrel exports
│   ├── pages/               # Page components (route targets)
│   │   ├── Home.tsx         # Home page
│   │   ├── Shop.tsx         # Shop with filters
│   │   ├── ProductDetails.tsx # Individual product page
│   │   ├── About.tsx        # Company info
│   │   ├── Contact.tsx      # Contact & FAQ
│   │   └── index.ts         # Barrel exports
│   ├── data/                # Static data & constants
│   │   └── products.ts      # Product database
│   ├── styles/              # Global styles
│   │   └── index.css        # Tailwind + custom CSS
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── assets/              # Images & static files
│   ├── App.tsx              # Main app with routing
│   └── main.tsx             # React DOM entry
├── public/                  # Static public files
├── index.html               # HTML template
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.ts           # Vite build config
├── tsconfig.json            # TypeScript config
├── package.json             # Dependencies
├── vercel.json              # Vercel config
├── README.md                # User guide
├── DEPLOYMENT.md            # Deployment guide
├── CUSTOMIZATION.md         # Customization guide
└── DEVELOPMENT.md           # This file
```

---

## 🛠️ Development Workflow

### Running the Development Server

```bash
npm run dev

# Custom port
npm run dev -- --port 3000

# Allow network access
npm run dev -- --host
```

Available at: http://localhost:5173

### Building for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview

# Type checking
npm run typecheck

# Linting
npm run lint
```

### Hot Module Replacement (HMR)

Changes automatically reload in browser:
- React components update instantly
- CSS changes appear immediately
- State is preserved between reloads

---

## 📝 Code Style & Standards

### TypeScript

All files should use TypeScript (`.tsx` for components, `.ts` for utilities).

```typescript
// ✅ Good
interface ComponentProps {
  title: string;
  onClose?: () => void;
}

export function MyComponent({ title, onClose }: ComponentProps) {
  return <div>{title}</div>;
}

// ❌ Bad
export function MyComponent({ title, onClose }) {
  return <div>{title}</div>;
}
```

### React Components

**Functional Components Only**
```typescript
// ✅ Good
export function ProductCard({ product }: { product: Product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  return <div>{/* JSX */}</div>;
}

// ❌ Bad - Class components not used
class ProductCard extends React.Component { }
```

### Naming Conventions

```
Components:        PascalCase (Header.tsx, ProductCard.tsx)
Hooks:             camelCase (useProducts.ts)
Utilities:         camelCase (formatPrice.ts)
Constants:         UPPER_SNAKE (MAX_PRICE = 500)
CSS Classes:       lowercase-with-hyphens (btn-luxury)
Type/Interface:    PascalCase (ProductProps, Hero)
```

### File Naming

```
src/components/Header.tsx        ✅ Component
src/pages/ProductDetails.tsx     ✅ Page component
src/hooks/useProducts.ts         ✅ Custom hook
src/utils/formatPrice.ts         ✅ Utility function
src/data/products.ts             ✅ Data file
```

---

## 🎨 Styling Guidelines

### Tailwind CSS Only

Use Tailwind utility classes for styling:

```typescript
// ✅ Good
<div className="bg-luxe-gold text-luxe-black px-6 py-3 rounded-sm hover:shadow-lg transition">
  Click me
</div>

// ❌ Avoid - inline styles
<div style={{ backgroundColor: '#d4af37' }}>
  Click me
</div>

// ❌ Avoid - separate CSS files
// style.css - not used in this project
```

### Custom CSS Classes

Only use for animations and complex styles:

```css
/* ✅ Good - in src/styles/index.css */
@layer components {
  .btn-luxury {
    @apply px-8 py-3 bg-luxe-gold text-black font-semibold rounded-sm;
  }
}

/* ❌ Avoid - too specific or overengineering */
.my-component-special-button { }
```

### Responsive Design

Use Tailwind breakpoints:

```typescript
// ✅ Good
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* 1 column mobile, 2 tablet, 3 desktop */}
</div>

// ❌ Bad - not responsive
<div className="grid grid-cols-3 gap-8">
  {/* Only shows 3 columns everywhere */}
</div>
```

---

## 🧪 Testing & Quality

### Type Checking

```bash
# Check TypeScript errors
npm run typecheck

# Fix ESLint issues
npm run lint
```

### Manual Testing Checklist

Before committing:
- [ ] Component renders without errors
- [ ] No console warnings/errors
- [ ] Responsive on mobile (320px) and desktop (1920px)
- [ ] Links navigate correctly
- [ ] Forms submit properly
- [ ] Images load completely
- [ ] Animations are smooth

### Browser Testing

Test in:
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

## 🔄 Git Workflow

### Commit Messages

```
Conventional Commits Format

feat: Add new feature (New product filtering)
fix: Fix a bug (Fix header mobile menu)
docs: Documentation updates (Update README)
style: Code styling changes (Format code)
refactor: Code refactoring (Extract component)
perf: Performance improvements (Optimize images)
test: Add tests
chore: Build, deps, etc. (Update dependencies)

Examples:
✅ feat: Add wish list functionality
✅ fix: Fix product card hover animation
✅ docs: Update customization guide
```

### Branch Naming

```
feature/add-search-functionality
bugfix/fix-mobile-menu
docs/update-deployment-guide
refactor/extract-hero-component
```

### Typical Workflow

```bash
# Create feature branch
git checkout -b feature/add-search

# Make changes and commit
git add .
git commit -m "feat: Add search functionality to shop page"

# Push to GitHub
git push origin feature/add-search

# Create Pull Request on GitHub
# Wait for review and merge
```

---

## 📦 Dependencies

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.3 | UI library |
| react-dom | ^18.3 | DOM rendering |
| react-router-dom | ^6 | Client-side routing |
| tailwindcss | ^3 | Styling |
| lucide-react | ^latest | Icons |

### Dev Dependencies

| Package | Purpose |
|---------|---------|
| vite | Build tool |
| @vitejs/plugin-react | React support for Vite |
| typescript | Type checking |
| eslint | Code linting |

### Adding New Dependencies

```bash
# Production dependencies
npm install package-name

# Development dependencies
npm install -D package-name

# Check security issues
npm audit
npm audit fix
```

---

## 🚀 Common Tasks

### Add a New Page

1. Create component:
```typescript
// src/pages/Checkout.tsx
export function Checkout() {
  return <main>{/* Page content */}</main>;
}
```

2. Export in index:
```typescript
// src/pages/index.ts
export { Checkout } from './Checkout';
```

3. Add route:
```typescript
// src/App.tsx
import { Checkout } from './pages';

<Route path="/checkout" element={<Checkout />} />
```

4. Update header navigation:
```typescript
// src/components/Header.tsx
<Link to="/checkout">Checkout</Link>
```

### Create a Custom Hook

```typescript
// src/hooks/useProducts.ts
import { useState, useEffect } from 'react';
import { Product } from '../data/products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch or load products
    setLoading(false);
  }, []);

  return { products, loading };
}
```

### Create a Utility Function

```typescript
// src/utils/formatPrice.ts
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}
```

### Add a Component

```typescript
// src/components/Rating.tsx
interface RatingProps {
  score: number;
  count: number;
}

export function Rating({ score, count }: RatingProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Star display */}
      <span>{score.toFixed(1)}</span>
      <span className="text-gray-500">({count})</span>
    </div>
  );
}
```

---

## 🐛 Debugging

### Browser DevTools

```
F12 or Right-click → Inspect
```

**React DevTools Extension** (Recommended)
- [Chrome](https://chrome.google.com/webstore)
- [Firefox](https://addons.mozilla.org)

### Console Logging

```typescript
// For debugging
console.log('Value:', value);
console.error('Error:', error);
console.warn('Warning:', warning);

// React DevTools shows component tree
```

### Vite Debug Mode

```bash
DEBUG=vite npm run dev
```

---

## 📚 Learning Resources

### React
- [Official React Docs](https://react.dev)
- [React Router Tutorial](https://reactrouter.com)
- [Hooks API Reference](https://react.dev/reference/react)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React + TypeScript](https://react-typescript-cheatsheet.netlify.app/)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Component Examples](https://tailwindui.com)

### Vite
- [Vite Official Guide](https://vitejs.dev/)

---

## 🚨 Troubleshooting

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Styling Not Applied

- Restart dev server
- Check selector matches element
- Verify Tailwind config includes file
- Check for typos in class names

### Import Errors

```typescript
// ✅ Correct imports
import type { Product } from '../data/products';
import { ProductCard } from '../components';

// ❌ Incorrect
import * as Product from '../data/products'; // Wrong for types
```

### Hot Reload Not Working

- Save file again
- Clear browser cache manually
- Restart dev server
- Check file was actually saved

---

## 🚀 Deployment Preview

Before deploying:

```bash
# Build production version
npm run build

# Preview locally
npm run preview

# Visit http://localhost:4173
```

---

## 📞 Support & Reference

- Main README: `README.md`
- Deployment Guide: `DEPLOYMENT.md`
- Customization Guide: `CUSTOMIZATION.md`
- Component Documentation: See component comments

---

**Happy coding!** 🎉

**Last Updated**: March 2, 2026
