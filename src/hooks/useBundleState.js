import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import productsData from '../data/products.json';

const DEFAULT_VARIANTS = {
  'wyze-cam-v4': 'white',
  'wyze-cam-pan-v3': 'white',
  'wyze-cam-floodlight-v2': 'white',
  'wyze-battery-cam-pro': 'white',
};

export function useBundleState() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeVariants, setActiveVariants] = useState(DEFAULT_VARIANTS);
  const [toast, setToast] = useState('');

  const initializeSelections = useCallback(() => {
    const selections = {};
    productsData.preloadedItems.forEach((item) => {
      const key = itemKey(item.id, item.variantId);
      selections[key] = {
        productId: item.id,
        variantId: item.variantId,
        quantity: item.quantity,
        category: item.category,
      };
    });
    return selections;
  }, []);

  const [selections, setSelections] = useLocalStorage(
    'bundleSelections',
    initializeSelections()
  );

  const setActiveVariant = useCallback((productId, variantId) => {
    setActiveVariants((prev) => ({ ...prev, [productId]: variantId }));
  }, []);

  const getActiveVariant = useCallback(
    (productId, variants = []) => {
      if (!variants.length) return null;
      return activeVariants[productId] || variants[0].id;
    },
    [activeVariants]
  );

  const updateQuantity = useCallback(
    (productId, variantId, quantity) => {
      const key = itemKey(productId, variantId);

      setSelections((prev) => {
        const next = { ...prev };

        if (quantity <= 0) {
          delete next[key];
        } else {
          const product = findProduct(productId);
          if (!product) return prev;

          next[key] = {
            productId,
            variantId,
            quantity,
            category: product.category || determineCategory(productId),
          };
        }

        return next;
      });
    },
    [setSelections]
  );

  const getQuantity = useCallback(
    (productId, variantId) => {
      const key = itemKey(productId, variantId);
      return selections[key]?.quantity || 0;
    },
    [selections]
  );

  const getStepSelectedCount = useCallback(
    (stepId) => {
      const step = productsData.steps.find((s) => s.id === stepId);
      if (!step) return 0;

      const ids = new Set(
        Object.values(selections)
          .filter((item) => item.quantity > 0)
          .filter((item) => step.products.some((p) => p.id === item.productId))
          .map((item) => item.productId)
      );
      return ids.size;
    },
    [selections]
  );

  const calculateTotal = useCallback(() => {
    let subtotal = 0;
    let originalTotal = 0;

    Object.values(selections).forEach((item) => {
      const product = findProduct(item.productId);
      if (!product) return;
      subtotal += product.price * item.quantity;
      originalTotal += (product.compareAtPrice || product.price) * item.quantity;
    });

    const shippingOriginal = productsData.shipping.price;
    const shipping = productsData.shipping.isFree ? 0 : shippingOriginal;
    originalTotal += shippingOriginal;

    const savings = originalTotal - (subtotal + shipping);
    const total = subtotal + shipping;
    const monthly = total > 0 ? total / 9.79 : 0;

    return { subtotal, originalTotal, savings, shipping, shippingOriginal, total, monthly };
  }, [selections]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  }, []);

  const saveSystem = useCallback(() => {
    showToast('Your security system has been saved. You can return anytime to continue.');
  }, [showToast]);

  const checkout = useCallback(() => {
    const { total } = calculateTotal();
    showToast(`Checkout started — ${formatMoney(total)} due today.`);
  }, [calculateTotal, showToast]);

  const selectedItems = useMemo(() => {
    return Object.values(selections)
      .map((item) => {
        const product = findProduct(item.productId);
        return { ...item, product };
      })
      .filter((item) => item.product && item.quantity > 0);
  }, [selections]);

  const groupedItems = useMemo(() => {
    const groups = { cameras: [], sensors: [], accessories: [], plan: [] };
    selectedItems.forEach((item) => {
      const category = item.category || item.product.category || 'accessories';
      if (groups[category]) groups[category].push(item);
      else groups.accessories.push(item);
    });
    return groups;
  }, [selectedItems]);

  return {
    activeStep,
    setActiveStep,
    selections,
    updateQuantity,
    getQuantity,
    getStepSelectedCount,
    getActiveVariant,
    setActiveVariant,
    calculateTotal,
    saveSystem,
    checkout,
    selectedItems,
    groupedItems,
    toast,
  };
}

export function itemKey(productId, variantId) {
  return `${productId}${variantId ? `-${variantId}` : ''}`;
}

export function formatMoney(value) {
  return `$${Number(value).toFixed(2)}`;
}

export function findProduct(productId) {
  for (const step of productsData.steps) {
    const product = step.products.find((p) => p.id === productId);
    if (product) return product;
  }

  for (const category of Object.values(productsData.additionalProducts)) {
    const product = category.find((p) => p.id === productId);
    if (product) return product;
  }

  return null;
}

function determineCategory(productId) {
  const product = findProduct(productId);
  if (product?.category) return product.category;

  for (const step of productsData.steps) {
    if (step.products.some((p) => p.id === productId)) {
      return step.id === 'protection' ? 'accessories' : step.id;
    }
  }

  return 'accessories';
}
