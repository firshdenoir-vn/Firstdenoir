# 🎨 LUXE SCENT - Customization Guide

Learn how to customize LUXE SCENT to match your brand identity perfectly.

---

## 📖 Quick Navigation

- [Colors & Theme](#colors--theme)
- [Typography](#typography)
- [Content & Products](#content--products)
- [Pages](#pages)
- [Components](#components)
- [Advanced Customization](#advanced-customization)

---

## Colors & Theme

### Primary Color Scheme

Edit `tailwind.config.js` to change the luxury gold accent:

```javascript
colors: {
  'luxe-gold': '#d4af37',      // Change this to your brand gold
  'luxe-black': '#0f0f0f',     // Primary background
  'luxe-dark': '#1a1a1a',      // Secondary background
  'luxe-gray': '#2a2a2a',      // Tertiary background
  'luxe-light': '#f5f5f5',     // Text color
}
```

### Color Palette Examples

**Cool & Modern**
```javascript
'luxe-gold': '#c0a080',      // Rose gold
'luxe-black': '#0a0e27',     // Dark blue
'luxe-dark': '#151d42',      // Navy
'luxe-light': '#f8f9fa',     // Soft white
```

**Warm & Earthy**
```javascript
'luxe-gold': '#d4a574',      // Bronze
'luxe-black': '#2c1810',     // Deep brown
'luxe-dark': '#3d2817',      // Brown
'luxe-light': '#faf7f2',     // Cream
```

**Classic Luxury**
```javascript
'luxe-gold': '#e8d5b7',      // Platinum
'luxe-black': '#1a1a1a',     // Black
'luxe-dark': '#2d2d2d',      // Dark gray
'luxe-light': '#ffffff',     // Pure white
```

### Dark/Light Mode

To add dark/light mode toggle, modify `src/App.tsx`:

```typescript
import { useState } from 'react';

function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={isDark ? 'dark' : 'light'}>
      {/* Your app */}
    </div>
  );
}
```

---

## Typography

### Fonts

Current setup uses:
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Change Fonts

Update `tailwind.config.js`:

```javascript
fontFamily: {
  'serif': ['Georgia', 'serif'],
  'sans': ['Roboto', 'sans-serif'],
}
```

Import in `src/styles/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Georgia&display=swap');
```

### Font Sizes

Adjust in `tailwind.config.js`:

```javascript
extend: {
  fontSize: {
    'xs': '0.75rem',      // Extra small
    'sm': '0.875rem',     // Small
    'base': '1rem',       // Base
    'lg': '1.125rem',     // Large
    'xl': '1.25rem',      // Extra large
  }
}
```

---

## Content & Products

### Update Product Data

Edit `src/data/products.ts`:

```typescript
export const products: Product[] = [
  {
    id: 1,
    name: "Your Fragrance Name",
    collection: "Collection Name",
    price: 299,
    image: "https://image-url.com/image.jpg",
    description: "Detailed fragrance description...",
    notes: {
      top: ["Note 1", "Note 2"],
      heart: ["Note 3", "Note 4"],
      base: ["Note 5", "Note 6"],
    },
    volume: "100ml",
    rating: 4.8,
    reviews: 150,
    featured: true,
  },
  // Add more products...
];
```

### Add Product Images

1. Upload images to a CDN (Cloudinary, Imgix, etc.)
2. Use image URLs in products.ts
3. Or store in `public/images/` and use relative paths

### Update Collections

Add new collections by modifying product collection names:

```typescript
collection: "Summer 2026"
collection: "Limited Edition"
collection: "Unisex"
```

---

## Pages

### Home Page (`src/pages/Home.tsx`)

**Section Structure:**
- Hero section with CTA
- Features section (3 columns)
- Featured products grid
- About preview
- Newsletter signup

**Customize:**
```typescript
// Change hero title
<Hero
  title="Your Custom Title"
  subtitle="Your subtitle"
  ctaText="Custom Button"
  ctaLink="/custom-page"
/>

// Add/remove sections
// Modify feature cards
// Change number of featured products
```

### Shop Page (`src/pages/Shop.tsx`)

**Features:**
- Product grid
- Sorting (Price, Rating, Newest)
- Filtering by collection
- Responsive layout

**Customize:**
```typescript
// Change grid columns
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {/* Change to 4 columns: md:grid-cols-4 */}
</div>

// Add price range filter
// Add advanced filters
// Change sorting options
```

### Product Details Page (`src/pages/ProductDetails.tsx`)

**Features:**
- Product image
- Detailed information
- Fragrance notes breakdown
- Add to cart functionality
- Related products

**Customize:**
```typescript
// Change tabs/details
// Add customer reviews section
// Modify related products logic
// Add video/gallery support
```

### About Page (`src/pages/About.tsx`)

**Sections:**
- Mission statement
- Company values
- Timeline/history
- Team members

**Customize:**
```typescript
// Update company story
const story = "Your company story..."

// Add/remove values
const values = [
  { title: "Value 1", description: "..." },
  // ...
]

// Update team members
// Add leadership bios
```

### Contact Page (`src/pages/Contact.tsx`)

**Features:**
- Contact form
- Contact information
- FAQ section
- Map integration

**Customize:**
```typescript
// Add email service (Formspree, SendGrid)
const handleSubmit = async (formData) => {
  await fetch('https://api.formspree.io/f/YOUR_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}

// Update FAQ items
// Add support chat widget
// Integrate maps API
```

---

## Components

### Header

**File:** `src/components/Header.tsx`

**Customize:**
```typescript
// Change logo
<span className="text-3xl font-serif luxury-text-gradient">
  YOUR BRAND
</span>

// Modify navigation items
<Link to="/custom-page">Custom Link</Link>

// Change logo styling
// Add search bar
// Modify mobile menu
```

### Footer

**File:** `src/components/Footer.tsx`

**Customize:**
```typescript
// Update company description
// Add/remove footer links
// Change social media links
// Add newsletter signup
// Modify copyright year
```

### Product Card

**File:** `src/components/ProductCard.tsx`

**Customize:**
```typescript
// Change card layout
// Modify display of information
// Add quick view button
// Change hover effects
// Add wishlist button styling
```

### Newsletter

**File:** `src/components/Newsletter.tsx`

**Customize:**
```typescript
// Change background color
// Modify form styling
// Connect to email service (Mailchimp, ConvertKit)
const handleSubmit = async (email) => {
  await subscribeToNewsletter(email);
}

// Add success/error messages
// Change placeholder text
```

---

## Advanced Customization

### Add a New Page

1. **Create component in `src/pages/`:**
   ```typescript
   // src/pages/CustomPage.tsx
   export function CustomPage() {
     return <main>{/* Your content */}</main>;
   }
   ```

2. **Export in `src/pages/index.ts`:**
   ```typescript
   export { CustomPage } from './CustomPage';
   ```

3. **Add route in `src/App.tsx`:**
   ```typescript
   import { CustomPage } from './pages';
   
   <Route path="/custom-page" element={<CustomPage />} />
   ```

4. **Add navigation in `src/components/Header.tsx`:**
   ```typescript
   <Link to="/custom-page">Custom Page</Link>
   ```

### Add Authentication

Install authentication library:
```bash
npm install supabase @supabase/auth-helpers-react
```

Create `src/hooks/useAuth.ts`:
```typescript
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useAuth() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
  }, []);

  return user;
}
```

### Add Payment Integration

Connect Stripe:
```bash
npm install @stripe/react-stripe-js stripe
```

```typescript
import { CardElement, useStripe } from '@stripe/react-stripe-js';

export function Checkout() {
  const stripe = useStripe();

  const handlePayment = async () => {
    // Handle payment
  };

  return <CardElement />;
}
```

### Add Database Integration

Use Supabase for real-time data:
```bash
npm install @supabase/supabase-js
```

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);

// Fetch products from database
const { data, error } = await supabase
  .from('products')
  .select('*');
```

### Add Search Functionality

Implement search in Shop page:
```typescript
const [searchTerm, setSearchTerm] = useState('');

const filteredProducts = products.filter(p =>
  p.name.toLowerCase().includes(searchTerm.toLowerCase())
);
```

### Add Image Gallery

Use Lightbox library:
```bash
npm install yet-another-react-lightbox
```

```typescript
import Lightbox from "yet-another-react-lightbox";

export function ProductGallery({ images }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <img onClick={() => setOpen(true)} src={images[0]} />
      <Lightbox open={open} close={() => setOpen(false)} slides={images} />
    </>
  );
}
```

### Add Animation Effects

Enhance animations in `src/styles/index.css`:

```css
@keyframes slideInFromLeft {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-left {
  animation: slideInFromLeft 0.5s ease-out;
}
```

---

## SEO Customization

### Meta Tags

Add to `index.html`:

```html
<meta name="description" content="Your brand description">
<meta name="keywords" content="luxury, perfume, fragrance">
<meta property="og:title" content="LUXE SCENT">
<meta property="og:description" content="Premium fragrances">
<meta property="og:image" content="/og-image.jpg">
```

### Sitemap

Create `public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2026-03-02</lastmod>
  </url>
  <url>
    <loc>https://yourdomain.com/shop</loc>
  </url>
</urlset>
```

### robots.txt

Create `public/robots.txt`:

```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

---

## Performance Optimization

### Image Optimization

```typescript
// Use modern image formats
<img src="image.webp" alt="description" loading="lazy" />

// Responsive images
<img 
  srcSet="image-small.jpg 500w, image-large.jpg 1000w"
  sizes="(max-width: 600px) 500px, 1000px"
/>
```

### Code Splitting

```typescript
import { lazy, Suspense } from 'react';

const Shop = lazy(() => import('./pages/Shop'));

<Suspense fallback={<div>Loading...</div>}>
  <Shop />
</Suspense>
```

### Caching

Add to `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "max-age=3600"
        }
      ]
    }
  ]
}
```

---

## Testing Your Changes

Before deploying changes:

```bash
# Start development server
npm run dev

# Visit http://localhost:5173

# Build for production
npm run build

# Test production build
npm run preview

# Check for errors
npm run typecheck
npm run lint
```

---

## Resources & Tools

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Lucide Icons](https://lucide.dev)
- [React Router](https://reactrouter.com)

---

**Need more help?** Check the main README.md or create an issue on GitHub.

---

**Last Updated**: March 2, 2026
