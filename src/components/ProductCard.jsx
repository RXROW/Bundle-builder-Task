import QuantityStepper from './QuantityStepper';
import VariantSelector from './VariantSelector';
import { formatMoney } from '../hooks/useBundleState';
import { PRODUCT_IMAGES } from './Icons';

export default function ProductCard({ product, bundle }) {
  const { getQuantity, updateQuantity, getActiveVariant, setActiveVariant } = bundle;

  const variants = product.variants || [];
  const activeVariantId = getActiveVariant(product.id, variants);
  const quantity = getQuantity(product.id, activeVariantId);
  const selected = quantity > 0;

  return (
    <article
      className={`relative flex h-full min-w-0 w-full flex-col rounded-[10px] border bg-white p-3 transition-shadow ${
        selected ? 'border-primary shadow-[0_0_0_1px_#4e2fd2]' : 'border-card'
      }`}
    >
      <div className="relative mb-3 flex h-[140px] items-center justify-center">
        {product.badge && (
          <span className="absolute top-0 left-0 z-10 rounded-[10px] bg-primary px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white">
            {product.badge}
          </span>
        )}
        <img
          src={PRODUCT_IMAGES[product.id] || product.image}
          alt={product.name}
          className="max-h-full w-auto max-w-[140px] object-contain"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="text-base font-semibold text-ink">{product.name}</h3>
        <p className="text-sm leading-[1.4] font-medium text-muted">
          {product.description}{' '}
          <a
            href={product.learnMore || '#'}
            className="font-medium text-primary underline"
            onClick={(event) => event.preventDefault()}
          >
            Learn More
          </a>
        </p>

        <VariantSelector
          variants={variants}
          activeId={activeVariantId}
          onChange={(id) => setActiveVariant(product.id, id)}
        />

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <QuantityStepper
            quantity={quantity}
            onChange={(next) => updateQuantity(product.id, activeVariantId, next)}
          />
          <div className="flex flex-col items-end whitespace-nowrap">
            {product.compareAtPrice ? (
              <span className="text-sm tracking-[0.6px] text-sale line-through">
                {formatMoney(product.compareAtPrice)}
              </span>
            ) : null}
            <span className={`text-base tracking-[0.6px] ${product.price === 0 ? 'font-semibold text-primary' : 'text-price'}`}>
              {product.price === 0 ? 'FREE' : formatMoney(product.price)}
              {product.priceType === 'monthly' && product.price > 0 ? '/mo' : ''}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
