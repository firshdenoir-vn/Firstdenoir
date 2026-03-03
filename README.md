# LUXE SCENT - Premium Fragrance E-Commerce

A modern, luxury perfume website built with **React + Vite + Tailwind CSS**. Production-ready with full responsive design and Vercel deployment support.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-3.0-06B6D4?style=flat&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)

## 🌟 Features

- ✨ **Elegant Design** - Black, gold, and minimal aesthetic with smooth animations
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **High Performance** - Built with Vite for lightning-fast builds
- 🛍️ **Complete E-Commerce** - Shop, product details, filtering, and sorting
- 🎯 **5 Main Pages**:
  - Home - Hero section with featured products
  - Shop - Browse all fragrances with filters and sort options
  - Product Details - Comprehensive product information
  - About - Company story and values
  - Contact - Contact form and FAQ
- 🔍 **Product Filtering** - Filter by collection and sort by price/rating
- 📧 **Newsletter** - Email subscription form
- 🎨 **Custom Components** - Reusable, well-structured UI components
- 📦 **Sample Data** - 8 luxury fragrances with detailed information
- 🚀 **Vercel Ready** - One-click deployment configuration

## 📂 Project Structure

```
luxe-scent/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.tsx     # Navigation header
│   │   ├── Footer.tsx     # Footer with links
│   │   ├── ProductCard.tsx # Product card component
│   │   ├── Hero.tsx       # Hero section
│   │   ├── Newsletter.tsx # Newsletter subscription
│   │   └── index.ts       # Component exports
│   ├── pages/             # Page components
│   │   ├── Home.tsx       # Homepage
│   │   ├── Shop.tsx       # Shop page
│   │   ├── ProductDetails.tsx # Product detail page
│   │   ├── About.tsx      # About page
│   │   ├── Contact.tsx    # Contact page
│   │   └── index.ts       # Page exports
│   ├── data/
│   │   └── products.ts    # Sample product data
│   ├── styles/
│   │   └── index.css      # Tailwind CSS + custom styles
│   ├── utils/             # Utility functions (expandable)
│   ├── hooks/             # Custom React hooks (expandable)
│   ├── assets/            # Images and static files
│   ├── App.tsx            # Main app with routing
│   └── main.tsx           # React DOM entry point
├── public/                # Static public files
├── index.html             # HTML entry point
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── vercel.json            # Vercel deployment config
├── .env.example           # Environment variables template
└── package.json           # Project dependencies
```

## 🎨 Design System

### Colors
- **Primary Gold**: `#d4af37` - Main accent color
- **Black**: `#0f0f0f` - Primary background
- **Dark Gray**: `#1a1a1a` - Secondary background
- **Light**: `#f5f5f5` - Primary text

### Typography
- **Serif**: Playfair Display (headings)
- **Sans**: Inter (body text)

### Animations
- Fade-in on scroll
- Slide-up on load
- Hover scales and glows
- Smooth transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Installation

1. **Clone and navigate to project**
```bash
cd luxe-scent
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment variables**
```bash
cp .env.example .env.local
```

4. **Start development server**
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🛠️ Available Scripts

### Development
```bash
npm run dev          # Start dev server with HMR
```

### Building
```bash
npm run build        # Create production build
npm run preview      # Preview production build locally
```

### Type Checking
```bash
npm run typecheck    # Check TypeScript types
```

### Linting
```bash
npm run lint         # Run ESLint
```

## 📦 Dependencies

### Core
- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Client-side routing

### Styling
- **tailwindcss** - Utility-first CSS
- **postcss** - CSS processing
- **autoprefixer** - CSS vendor prefixes

### Icons
- **lucide-react** - Beautiful icon library

### Dev Tools
- **vite** - Next-generation build tool
- **typescript** - Type safety
- **eslint** - Code linting

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (optional)
```bash
npm install -g vercel
```

2. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

3. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site is live! 🎉

### Environment Variables on Vercel
In your Vercel project settings, add:
```
VITE_APP_TITLE=LUXE SCENT
```

### Deploy via CLI
```bash
vercel --prod
```

### Other Deployment Options

**Netlify:**
```bash
npm run build
netlify deploy --prod --dir=dist
```

**AWS Amplify:**
```bash
amplify init
amplify publish
```

**GitHub Pages:**
Update `vite.config.ts` with base path, then:
```bash
npm run build
# Push dist folder or use GitHub Actions
```

## 📊 Sample Data

The project includes 8 luxury fragrances with:
- Product name, price, and collection
- High-quality images
- Detailed descriptions
- Top, heart, and base fragrance notes
- Ratings and reviews count
- Featured status for hero section

Edit `src/data/products.ts` to update or add products.

## 🎯 Customization Guide

### Change Brand Colors
Edit `tailwind.config.js`:
```js
colors: {
  'luxe-gold': '#your-color',
  'luxe-black': '#your-color',
}
```

### Update Product Data
Edit `src/data/products.ts` to add/remove products

### Add New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/Header.tsx`

### Modify Navigation
Edit `src/components/Header.tsx` for menu items

### Customize Newsletter
Edit `src/components/Newsletter.tsx` for form behavior

## 🔐 Security Best Practices

- Never commit `.env.local` (use `.env.example`)
- Validate all form inputs
- Use HTTPS in production
- Keep dependencies updated: `npm audit`
- Use environment variables for sensitive data

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

**Port already in use:**
```bash
npm run dev -- --port 3000
```

**Build fails:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Tailwind styles not applying:**
- Check `tailwind.config.js` content paths
- Restart dev server
- Clear browser cache

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For issues or questions:
- Create an issue on GitHub
- Contact: hello@luxescent.com

## 🎓 Learning Resources

- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [TypeScript Docs](https://www.typescriptlang.org)
- [React Router Docs](https://reactrouter.com)

---

**Made with ✨ for luxury brands**

Build your dream e-commerce site with LUXE SCENT!
