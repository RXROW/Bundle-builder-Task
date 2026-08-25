# Testing Guide

## Manual Testing Checklist

### Core Functionality

#### Step 1: Cameras Selection

- [ ] Step 1 is expanded by default on page load
- [ ] All 5 camera products are visible
- [ ] Product badges ("Save 22%", etc.) are displayed correctly
- [ ] "Learn More" links are visible

**Wyze Cam v4 (with variants)**
- [ ] Three color variants are shown: White, Gray, Black
- [ ] Clicking a variant selects it (border highlight)
- [ ] Default quantity is 0
- [ ] Clicking + increases quantity to 1
- [ ] Product card gets highlighted border when quantity > 0
- [ ] Price shows: $27.98 (strikethrough $35.98)

**Variant Quantity Test**
- [ ] Add 2 White Wyze Cam v4
- [ ] Switch to Black variant
- [ ] Quantity shows 0 (Black's quantity)
- [ ] Add 1 Black Wyze Cam v4
- [ ] Switch back to White
- [ ] Quantity still shows 2 (preserved)
- [ ] Review panel shows both:
  - Wyze Cam v4 - White (×2)
  - Wyze Cam v4 - Black (×1)

**Wyze Duo Cam Doorbell (no variants)**
- [ ] No variant selector shown
- [ ] Single quantity stepper controls product
- [ ] Price: $69.98 (no strikethrough)

#### Quantity Steppers

- [ ] + button increases quantity
- [ ] - button decreases quantity
- [ ] - button disabled when quantity is 0
- [ ] Quantity display updates immediately
- [ ] Review panel quantity updates in sync

#### Accordion Steps

**Step Headers**
- [ ] Shows "STEP X OF 4" label
- [ ] Shows step icon
- [ ] Shows step title
- [ ] Shows "N selected" count when items selected
- [ ] Shows up/down chevron based on state

**Expand/Collapse**
- [ ] Clicking header toggles step
- [ ] Only one step open at a time (optional behavior)
- [ ] Content animates smoothly

**Next Button**
- [ ] "Next: Choose your plan" button appears at bottom of Step 1
- [ ] Clicking advances to next step
- [ ] Button text changes for each step
- [ ] No next button on Step 4

**Other Steps (2-4)**
- [ ] Steps 2, 3, 4 show "Coming soon..." placeholder
- [ ] Steps are still collapsible
- [ ] Selected count works if items preloaded

### Review Panel

#### Initial State (Preloaded)
- [ ] Shows "Your security system" title
- [ ] Shows preloaded items:
  - Wyze Cam v4 (White) - 1
  - Wyze Cam Pan v3 (White) - 2
  - Wyze Sense Motion Sensor - 2
  - Wyze Sense Hub - 1 (FREE)
  - Wyze MicroSD Card - 2
  - Cam Unlimited plan

#### Item Display
- [ ] Each item shows thumbnail placeholder
- [ ] Shows product name (with variant if applicable)
- [ ] Shows quantity stepper
- [ ] Shows price (with strikethrough if discounted)
- [ ] FREE items show green "FREE" text

#### Items Grouped by Category
- [ ] CAMERAS section
- [ ] SENSORS section
- [ ] ACCESSORIES section
- [ ] PLAN section (if selected)

#### Quantity Sync
- [ ] Changing quantity in card updates review panel
- [ ] Changing quantity in review panel updates card
- [ ] Both show same value instantly

#### Calculations
- [ ] Original total (strikethrough) calculated correctly
- [ ] Savings calculated as (original - current)
- [ ] Shipping shows "FREE" (green)
- [ ] Final total = sum of all items + shipping
- [ ] "You're saving $X.XX" message displays

#### Interactive Elements
- [ ] Satisfaction guarantee badge (100% circle)
- [ ] 30-day returns info box with icon
- [ ] Checkout button (shows alert when clicked)
- [ ] "Save my system for later" link

### Persistence (localStorage)

**Save Test**
1. [ ] Configure a custom bundle (add various items)
2. [ ] Click "Save my system for later"
3. [ ] Alert confirms save
4. [ ] Refresh page (F5)
5. [ ] All selections restored exactly

**Clear Test**
1. [ ] Open browser DevTools → Application → Local Storage
2. [ ] Delete `bundleSelections` key
3. [ ] Refresh page
4. [ ] Reverts to default preloaded state

**Multi-Tab Test**
1. [ ] Open app in Tab 1
2. [ ] Add items
3. [ ] Open app in Tab 2 (new tab)
4. [ ] Tab 2 shows Tab 1's changes (after refresh)

### Responsive Design

#### Mobile (375px)
- [ ] Two-column layout changes to single column
- [ ] Header title is legible
- [ ] Accordion headers don't wrap awkwardly
- [ ] Product cards stack properly
- [ ] Variant selectors don't overflow
- [ ] Quantity steppers fit comfortably
- [ ] Review panel appears below builder (not side)
- [ ] All text is readable
- [ ] No horizontal scroll

#### Tablet (768px)
- [ ] Layout transitions smoothly
- [ ] Font sizes increase appropriately
- [ ] Spacing looks balanced

#### Desktop (1024px+)
- [ ] Two-column layout: Builder (2/3) + Review (1/3)
- [ ] Review panel becomes sticky
- [ ] All spacing comfortable and readable
- [ ] Hover states work on buttons

### Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Performance

- [ ] Initial load < 3 seconds
- [ ] No layout shift during load
- [ ] Smooth scrolling
- [ ] Interactions feel instant (<100ms)
- [ ] No console errors or warnings

### Accessibility

- [ ] All buttons have labels/text
- [ ] Color contrast meets WCAG AA
- [ ] Keyboard navigation works
  - [ ] Tab through all interactive elements
  - [ ] Enter/Space activates buttons
  - [ ] Focus indicators visible
- [ ] Screen reader friendly
  - [ ] Proper heading hierarchy
  - [ ] ARIA labels where needed
  - [ ] Meaningful link text

## Automated Testing (Future)

### Unit Tests (Recommended)

```javascript
// Example tests to write

describe('useBundleState', () => {
  test('updateQuantity adds item', () => { ... });
  test('getQuantity returns correct value', () => { ... });
  test('calculateTotal sums correctly', () => { ... });
});

describe('ProductCard', () => {
  test('renders product details', () => { ... });
  test('variant selection changes displayed quantity', () => { ... });
});

describe('ReviewPanel', () => {
  test('displays all selected items', () => { ... });
  test('groups items by category', () => { ... });
  test('calculates total correctly', () => { ... });
});
```

### Integration Tests

```javascript
describe('Bundle Builder Flow', () => {
  test('adding product updates review panel', () => { ... });
  test('changing quantity syncs both steppers', () => { ... });
  test('saving persists to localStorage', () => { ... });
  test('loading restores from localStorage', () => { ... });
});
```

### E2E Tests (Cypress)

```javascript
describe('User Journey', () => {
  it('completes a purchase flow', () => {
    cy.visit('/');
    cy.get('[data-testid="wyze-cam-v4"]').within(() => {
      cy.get('[data-variant="white"]').click();
      cy.get('[aria-label="Increase quantity"]').click();
    });
    cy.get('[data-testid="review-panel"]')
      .should('contain', 'Wyze Cam v4 - White');
    cy.get('[data-testid="checkout-button"]').click();
  });
});
```

## Bug Report Template

If you find a bug, report it with:

```markdown
**Description**: Brief description of the issue

**Steps to Reproduce**:
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**: What should happen

**Actual Behavior**: What actually happens

**Screenshots**: If applicable

**Environment**:
- Browser: Chrome 120
- OS: Windows 11
- Screen Size: 1920x1080
```

## Performance Testing

### Lighthouse Audit

1. Open DevTools → Lighthouse
2. Run audit (Desktop)
3. Target scores:
   - Performance: >90
   - Accessibility: >90
   - Best Practices: >90
   - SEO: >80

### Bundle Size

```bash
npm run build
```

Check dist/ folder size:
- JS: < 200KB gzipped
- CSS: < 50KB gzipped
- Total: < 300KB gzipped

## Security Testing

- [ ] No console warnings about unsafe practices
- [ ] No XSS vulnerabilities (input sanitization)
- [ ] localStorage only contains expected data
- [ ] No sensitive data exposed in client code
- [ ] Dependencies up to date (run `npm audit`)

---

## Quick Test Script

Run through this in < 5 minutes for quick regression testing:

1. Load page → Step 1 open, preloaded items visible
2. Add 2 White Wyze Cam v4
3. Switch to Black, add 1
4. Check review panel shows both variants
5. Click Next → Step 2 opens
6. Change quantity in review panel
7. Verify it syncs to card (if card is visible)
8. Click "Save for later"
9. Refresh page
10. Verify everything restored
11. Resize to mobile (375px) → check layout
12. Click Checkout → see alert

**All working? Ship it! ✅**
