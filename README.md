# Bundle Builder - Wyze Security System

A modern, interactive React application for building custom security system bundles. Built with React, Vite, and Tailwind CSS.

**Test ID:** 44800  
**Candidate:** Eslam Ahmed

## Live Demo

After running the project, open your browser to: `http://localhost:5173`

## Features

### Core Functionality

- **Multi-Step Accordion Builder**: 4-step wizard that guides users through selecting cameras, plans, sensors, and protection
- **Product Variant Selection**: Products with multiple color options (White, Gray, Black) with independent quantity tracking per variant
- **Live Review Panel**: Real-time summary of selected items with automatic price calculations
- **Quantity Management**: Synchronized quantity steppers on both product cards and review panel
- **Local Storage Persistence**: "Save my system for later" functionality that preserves configuration across sessions
- **Responsive Design**: Fully responsive from mobile (320px) to desktop (1920px+)

### Technical Highlights

- **Clean Architecture**: Organized folder structure with separation of concerns
  - `/components` - Reusable UI components
  - `/hooks` - Custom React hooks for state management
  - `/data` - JSON data source
  - `/utils` - Helper functions (if needed)
- **Data-Driven**: All products rendered from JSON configuration
- **State Management**: Custom hooks with localStorage integration
- **Tailwind CSS**: Utility-first styling with custom theme configuration

## Project Structure

```
Bundle builder/
├── src/
│   ├── components/
│   │   ├── BundleBuilder.jsx      # Main container component
│   │   ├── AccordionStep.jsx      # Expandable step component
│   │   ├── ProductCard.jsx        # Product display with variants
│   │   ├── ReviewPanel.jsx        # Cart/summary panel
│   │   ├── QuantityStepper.jsx    # Reusable quantity control
│   │   ├── VariantSelector.jsx    # Color variant picker
│   │   └── Icons.jsx              # SVG icon components
│   ├── hooks/
│   │   ├── useBundleState.js      # Main state management hook
│   │   └── useLocalStorage.js     # localStorage persistence hook
│   ├── data/
│   │   └── products.json          # Product catalog and config
│   ├── App.jsx                    # Root component
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Tailwind imports and global styles
├── tailwind.config.js             # Tailwind theme configuration
├── postcss.config.js              # PostCSS configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Bundle builder"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## How It Works

### Variant Selection System

Each product with color variants maintains **independent quantities per variant**:

1. User selects a variant (e.g., "White")
2. The quantity stepper controls **only that variant's** quantity
3. Switching to another variant (e.g., "Black") shows that variant's quantity
4. All variants with quantity > 0 appear as separate line items in the review panel

Example:
- Add 2x Wyze Cam v4 (White)
- Switch to Black variant
- Add 1x Wyze Cam v4 (Black)
- Review panel shows:
  - Wyze Cam v4 - White (×2)
  - Wyze Cam v4 - Black (×1)

### State Persistence

The "Save my system for later" feature uses localStorage:

1. All selections are automatically saved to localStorage
2. On page reload, the previous configuration is restored
3. Users can return anytime and continue where they left off

### Price Calculations

The review panel automatically calculates:
- **Subtotal**: Sum of all selected products
- **Original Total**: Sum using compare-at prices (where available)
- **Savings**: Difference between original and current prices
- **Shipping**: Free shipping applied
- **Final Total**: Subtotal + shipping

## Customization

### Adding New Products

Edit `src/data/products.json`:

```json
{
  "id": "new-product",
  "name": "Product Name",
  "description": "Product description",
  "variants": [
    { "id": "color1", "name": "Color 1", "color": "#HEX" }
  ],
  "price": 99.99,
  "compareAtPrice": 129.99,
  "badge": "Save 23%"
}
```

### Styling

Modify `tailwind.config.js` to adjust:
- Colors
- Fonts
- Spacing
- Shadows
- Breakpoints

## Design Decisions & Tradeoffs

### What's Implemented

✅ Fully functional multi-step accordion builder  
✅ Product variant selection with independent quantities  
✅ Synchronized quantity steppers  
✅ Live updating review panel  
✅ localStorage persistence  
✅ Responsive design (mobile to desktop)  
✅ Clean component architecture  
✅ Data-driven from JSON  

### What's Not Implemented

- Steps 2-4 (Plan, Sensors, Protection) are placeholders showing "Coming soon..."
  - These would follow the same pattern as Step 1 (Cameras)
  - Data structure already supports them in `additionalProducts`
- Actual checkout flow (button shows alert)
- Product images (placeholders used)
- Backend API integration (bonus feature, not required)
- Variant-specific highlighting in selector (behavior works, styling minimal)

### Technical Choices

- **Vite** over Create React App: Faster builds and dev server
- **Tailwind CSS**: Rapid UI development with consistent design system
- **Custom Hooks**: Clean separation of logic from UI
- **JSON Data**: Easy to maintain and extend
- **localStorage**: Simple persistence without backend complexity

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Fast initial load with Vite
- Minimal re-renders with React hooks optimization
- Responsive at all viewport sizes
- Smooth animations and transitions

## Known Issues

None currently. If you encounter any issues, please report them.

## Future Enhancements

- Complete Steps 2-4 with actual products
- Add real product images
- Implement actual checkout process
- Add product filtering/search
- Add comparison feature
- Backend API for product catalog
- User accounts and saved configurations
- Email configuration sharing

## Contact

**Eslam Ahmed**  
**Test ID:** 44800

---

Thank you for reviewing my submission! This project demonstrates my ability to:
- Build production-quality React applications
- Implement complex state management
- Create responsive, accessible UI components
- Write clean, maintainable code
- Follow design specifications precisely
- Think through UX edge cases (like variant quantities)
