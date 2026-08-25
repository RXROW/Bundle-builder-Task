import QuantityStepper from './QuantityStepper';
import { formatMoney } from '../hooks/useBundleState';
import { PRODUCT_IMAGES } from './Icons';

export default function ReviewLineItem({ item, onQuantityChange }) {
  const { product, quantity, variantId } = item;
  const linePrice = product.price * quantity;
  const lineCompare = product.compareAtPrice ? product.compareAtPrice * quantity : null;
  const monthly = product.priceType === 'monthly';

  return (
    <div className="grid grid-cols-[41px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[41px_1fr_72px_auto]">
      <img
        src={PRODUCT_IMAGES[product.id] || product.thumbnail || product.image}
        alt=""
        className="h-[41px] w-[41px] rounded-[5px] bg-white object-contain"
      />
      <p className="col-start-2 text-xs leading-4 font-medium tracking-[0.06px] text-ink sm:col-start-auto">
        {product.name}
      </p>
      <QuantityStepper
        quantity={quantity}
        onChange={(next) => onQuantityChange(product.id, variantId, next)}
      />
      <div className="col-start-3 row-start-1 flex shrink-0 flex-col items-end self-center whitespace-nowrap sm:col-start-auto sm:row-start-auto">
        {lineCompare ? (
          <span className="text-xs leading-4 text-muted line-through">
            {formatMoney(lineCompare)}
            {monthly ? '/mo' : ''}
          </span>
        ) : null}
        <span className={`text-xs leading-4 font-semibold ${product.price === 0 ? 'text-primary' : 'text-primary'}`}>
          {product.price === 0 ? 'FREE' : `${formatMoney(linePrice)}${monthly ? '/mo' : ''}`}
        </span>
      </div>
    </div>
  );
}
