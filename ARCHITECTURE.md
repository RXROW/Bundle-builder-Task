# Architecture Documentation

## Overview

This Bundle Builder application follows a clean, component-based architecture with clear separation of concerns. It uses React hooks for state management and Tailwind CSS for styling.

## Component Hierarchy

```
App
└── BundleBuilder
    ├── AccordionStep (×4)
    │   └── ProductCard (×N)
    │       ├── VariantSelector
    │       └── QuantityStepper
    └── ReviewPanel
        └── ReviewItem (×N)
            └── QuantityStepper
```

## Data Flow

### State Management

1. **useBundleState Hook**
   - Central state management for all selections
   - Manages active step
   - Calculates totals and savings
   - Handles quantity updates

2. **useLocalStorage Hook**
   - Persists selections to localStorage
   - Automatically syncs with state changes
   - Restores on component mount

### Component Communication

```
User Action → Component Event → Hook Update → State Change → Re-render
                                      ↓
                                localStorage sync
```

## Key Features Implementation

### Variant Selection

Each product with variants maintains a **separate quantity per variant**:

```javascript
selections = {
  "wyze-cam-v4-white": { productId, variantId: "white", quantity: 2 },
  "wyze-cam-v4-black": { productId, variantId: "black", quantity: 1 }
}
```

When a user switches variants on a ProductCard:
1. The selected variant changes (UI update)
2. The stepper displays that variant's quantity
3. Previous variant quantities are preserved
4. All variants with quantity > 0 show in ReviewPanel

### Quantity Synchronization

Quantity can be changed in two places:
1. **ProductCard** - Updates specific product/variant
2. **ReviewPanel** - Updates the same product/variant

Both use the same `updateQuantity` function from `useBundleState`, ensuring perfect synchronization.

### Live Calculations

The ReviewPanel recalculates on every state change:

```javascript
const { subtotal, originalTotal, savings, total } = calculateTotal();
```

This uses `useMemo` in the background to prevent unnecessary recalculations.

## File Organization

### `/src/components/`

- **BundleBuilder.jsx** - Main container, orchestrates the entire UI
- **AccordionStep.jsx** - Collapsible step container with header
- **ProductCard.jsx** - Individual product display with variants
- **ReviewPanel.jsx** - Cart summary with totals
- **QuantityStepper.jsx** - Reusable +/- quantity control
- **VariantSelector.jsx** - Color/variant picker
- **Icons.jsx** - SVG icon components

### `/src/hooks/`

- **useBundleState.js** - Main application state logic
- **useLocalStorage.js** - Generic localStorage persistence

### `/src/data/`

- **products.json** - Product catalog, pricing, preloaded items

## Design Patterns

### Custom Hooks Pattern

Instead of prop drilling or context, we use a custom hook pattern:

```javascript
const { updateQuantity, getQuantity } = useBundleState();
```

Benefits:
- Clean component props
- Easy to test
- Reusable logic
- Type-safe

### Render Props Pattern (Subtle)

AccordionStep uses children as a render prop:

```javascript
<AccordionStep>
  {step.products.map(product => <ProductCard />)}
</AccordionStep>
```

This allows flexible content inside each step.

### Controlled Components

All inputs (quantity steppers, variant selectors) are controlled:
- Value comes from state
- Changes update state
- State is single source of truth

## Performance Optimizations

1. **useCallback** - Memoizes update functions
2. **useMemo** - Caches expensive calculations
3. **Component Splitting** - Small, focused components
4. **Lazy Loading Ready** - Structure supports React.lazy() if needed

## Responsive Strategy

Mobile-first approach using Tailwind breakpoints:

```
default (mobile) → sm: → md: → lg: → xl:
```

Key responsive changes:
- Grid layout: 1 column → 3 columns (lg+)
- Font sizes: smaller → larger
- Spacing: tighter → looser
- Sticky panel: normal → sticky (lg+)

## State Persistence

localStorage key: `bundleSelections`

Stored data structure:
```json
{
  "product-id-variant-id": {
    "productId": "string",
    "variantId": "string|null",
    "quantity": number,
    "category": "string"
  }
}
```

Auto-saves on every state change.
Auto-restores on page load.

## Extension Points

To add new features:

### New Step
1. Add step to `products.json`
2. Add products array to that step
3. Accordion automatically renders it

### New Product Type
1. Add to relevant step in `products.json`
2. No code changes needed (data-driven)

### New Payment Method
1. Update ReviewPanel's checkout button
2. Add payment integration

### Backend Integration
1. Replace `products.json` import with API call
2. Update `useBundleState` to fetch from API
3. Add loading states

## Testing Strategy (Recommended)

1. **Unit Tests** - Test hooks in isolation
2. **Component Tests** - Test each component with React Testing Library
3. **Integration Tests** - Test full flows (add to cart, persist, reload)
4. **E2E Tests** - Cypress for full user journeys

## Browser Compatibility

- Modern browsers (last 2 versions)
- ES6+ features used
- No polyfills needed for target browsers
- Graceful degradation for localStorage

## Build Output

Production build creates:
- Optimized JS bundles (code splitting ready)
- Minified CSS
- Static assets
- Index HTML

Deployed as static files (no server needed).
