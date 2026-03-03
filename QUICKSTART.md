# 🚀 LUXE SCENT - Quick Start Guide

Get your luxury perfume website running in 5 minutes!

---

## 📋 Prerequisites

- ✅ Node.js 16+ installed
- ✅ npm or yarn available
- ✅ Code editor (VS Code recommended)

---

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies (2 min)
```bash
cd luxe-scent
npm install
```

### Step 2: Start Development Server (30 sec)
```bash
npm run dev
```

### Step 3: Open in Browser (30 sec)
```
👉 http://localhost:5173
```

### Step 4: Explore the Site (1 min)
- Home - View hero and featured products
- Shop - Browse all fragrances with filters
- Product - View fragrance details
- About - Learn about the brand
- Contact - See contact form & FAQ

### Step 5: You're Done! (30 sec)
Your luxury website is running locally! 🎉

---

## 🎨 First Customization (Optional)

### Change Brand Color
Edit `tailwind.config.js` line 11:
```javascript
'luxe-gold': '#c0a080',  // Change from #d4af37 to your color
```

### Update Products
Edit `src/data/products.ts` - Add your own fragrances

### Change Logo
Edit `src/components/Header.tsx` line 29:
```typescript
YOUR BRAND NAME  {/* Change "LUXE SCENT" */}
```

---

## 📦 Build for Production

### Create Optimized Build
```bash
npm run build
```

**Output**: `dist/` folder ready for deployment

### Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deploy to Vercel (Easiest)

### Option 1: Via GitHub (Recommended)
1. Push code to GitHub
2. Go to Vercel.com
3. Click "Add New Project"
4. Select your GitHub repo
5. Click "Deploy"
6. ✅ Done! Your site is LIVE

### Option 2: Via Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

---

## 📚 Documentation Roadmap

- **Start Here**: `README.md` - Full feature overview
- **Want to Deploy?**: `DEPLOYMENT.md` - 5+ deployment options
- **Want to Customize?**: `CUSTOMIZATION.md` - How to change everything
- **Want to Develop?**: `DEVELOPMENT.md` - Coding standards
- **Full Details**: `PROJECT_SUMMARY.md` - Complete project info

---

## 🎯 Common Next Steps

| Goal | Command/Action |
|------|-----------------|
| Change colors | Edit `tailwind.config.js` |
| Add products | Edit `src/data/products.ts` |
| Create new page | Add file in `src/pages/` |
| Deploy to Vercel | `vercel --prod` |
| Deploy to Netlify | `netlify deploy --prod` |
| Check for errors | `npm run typecheck` |
| Format code | `npm run lint` |

---

## ⚙️ Available Commands

```bash
npm run dev        # 🚀 Start dev server
npm run build      # 📦 Create production build
npm run preview    # 👁️  Preview production build
npm run typecheck  # ✅ Check TypeScript errors
npm run lint       # 🔍 Check code style
```

---

## 🎨 Project Structure at a Glance

```
luxe-scent/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # 5 main pages
│   ├── data/          # Product data
│   ├── styles/        # CSS & Tailwind
│   └── App.tsx        # Main app file
├── public/            # Static files
├── index.html         # HTML entry
├── tailwind.config.js # Styling config
├── vite.config.ts     # Build config
├── vercel.json        # Deployment config
└── README.md          # Full documentation
```

---

## ❓ Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Clear Cache & Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
```bash
npm run build  # Check for errors
npm run preview  # Test production version
```

---

## 📞 Need Help?

1. **Setup Issues?** → Check `DEVELOPMENT.md`
2. **Deployment Issues?** → Check `DEPLOYMENT.md`
3. **Customization Questions?** → Check `CUSTOMIZATION.md`
4. **Project Details?** → Check `PROJECT_SUMMARY.md`

---

## ✅ You're All Set!

You now have a **production-ready luxury perfume website** featuring:

✨ **Beautiful Design**
- Elegant black & gold theme
- Smooth animations
- Fully responsive

🛍️ **E-Commerce Features**
- 8 sample products
- Product filtering & sorting
- Detailed product pages

📱 **Modern Tech Stack**
- React 18 + TypeScript
- Tailwind CSS
- Vite for fast builds

🚀 **Production Ready**
- Fast builds (~10 seconds)
- Optimized bundle (~85KB)
- Ready for instant deployment

---

## 🎉 Next: Deploy to Vercel!

The easiest way to go live:

1. Push to GitHub
2. Import in Vercel.com
3. Click Deploy
4. Get a live URL in seconds

**[Full Deployment Guide](./DEPLOYMENT.md)**

---

**Happy building! Your luxury website is ready to shine.** ✨

*Questions?* Refer to the comprehensive documentation included in this project.

---

**Created**: March 2, 2026  
**Status**: Production Ready  
**Version**: 1.0.0
