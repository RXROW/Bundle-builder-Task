# Quick Start Guide

Get the Bundle Builder running in 2 minutes!

## Prerequisites

- Node.js installed (v14 or higher)
- Terminal/Command Prompt

## Setup (30 seconds)

```bash
# 1. Navigate to project
cd "Bundle builder"

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

## Open in Browser

```
http://localhost:5173
```

That's it! The app should be running.

## What You'll See

1. **Header**: "Let's get started!" in a dashed border
2. **Step 1 (expanded)**: Choose your cameras
   - 5 products with prices and variants
3. **Steps 2-4 (collapsed)**: Other steps showing "Coming soon"
4. **Right Panel**: Review with preloaded items

## Try These Actions

### Test Variant Selection
1. Find "Wyze Cam v4"
2. Click "White" variant
3. Click + to add 2
4. Click "Black" variant (quantity resets to 0)
5. Click + to add 1
6. Look at review panel → both colors listed separately ✓

### Test Quantity Sync
1. Add items using card stepper
2. Check review panel → same quantity ✓
3. Change quantity in review panel
4. Check card stepper → synced ✓

### Test Persistence
1. Add various items
2. Click "Save my system for later"
3. Press F5 to refresh
4. Everything restored ✓

### Test Responsive
1. Press F12 (DevTools)
2. Click device toggle (mobile view)
3. Resize to phone width
4. Layout stacks vertically ✓

## Common Issues

### Port already in use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Dependencies not installing
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

### Page is blank
- Check browser console for errors
- Make sure dev server is running
- Try hard refresh (Ctrl+Shift+R)

## Build for Production

```bash
npm run build
```

Output in `dist/` folder.

## Check Code Quality

```bash
npm run lint
```

Should show: ✓ No errors

## Next Steps

1. ✅ App running? Great!
2. 📖 Read `README.md` for full documentation
3. 🏗️ See `ARCHITECTURE.md` for technical details
4. 🧪 Use `TESTING.md` for QA checklist
5. 🚀 Check `DEPLOYMENT.md` when ready to deploy

## Need Help?

- Check documentation files
- Look at component code (well-commented)
- Review `products.json` for data structure

## Features Checklist

Quickly verify everything works:

- [ ] App loads at localhost:5173
- [ ] Step 1 is expanded by default
- [ ] Products display with prices
- [ ] Variant colors are clickable
- [ ] + / - buttons work
- [ ] Review panel shows items
- [ ] Total calculates correctly
- [ ] "Save for later" works
- [ ] Refresh restores state
- [ ] Mobile layout works
- [ ] No console errors

**All checked? You're ready to go! 🎉**

---

## Pro Tips

1. **Hot reload**: Edit any file, see changes instantly
2. **DevTools**: F12 → Console for any errors
3. **Inspect**: Right-click any element → Inspect
4. **Mobile**: DevTools → Toggle device toolbar
5. **Performance**: DevTools → Lighthouse → Run audit

Enjoy exploring the code! 🚀
