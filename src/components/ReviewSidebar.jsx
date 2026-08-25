import productsData from '../data/products.json';
import { formatMoney } from '../hooks/useBundleState';
import ReviewLineItem from './ReviewLineItem';
import { AssetIcon, camUnlimitedIcon, deliveryIcon } from './Icons';

const SECTIONS = [
  { id: 'cameras', label: 'Cameras' },
  { id: 'sensors', label: 'Sensors' },
  { id: 'accessories', label: 'Accessories' },
];

export default function ReviewSidebar({ bundle }) {
  const { groupedItems, updateQuantity, calculateTotal, saveSystem, checkout } = bundle;
  const totals = calculateTotal();
  const planItems = groupedItems.plan || [];

  return (
    <aside className="w-full shrink-0 rounded-[10px] bg-panel p-5 lg:sticky lg:top-5 lg:w-[360px] xl:w-[400px] 2xl:static 2xl:w-full 2xl:p-8">
      <div className="grid grid-cols-1 gap-6 2xl:grid-cols-[minmax(0,1fr)_360px] 2xl:items-start 2xl:gap-12">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[1.6px] text-[#484848]">Review</p>
          <h2 className="pt-1 text-[22px] font-semibold tracking-[0.6px] text-[#1f1f1f]">
            Your security system
          </h2>
          <p className="mb-4 pt-2 text-sm leading-[130%] font-medium tracking-[0.6px] text-[#1f1f1f]/75">
            Review your personalized protection system designed to keep what matters most safe.
          </p>

          <div className="flex flex-col">
            {SECTIONS.map((section) => {
              const items = groupedItems[section.id] || [];
              if (!items.length) return null;
              return (
                <section key={section.id} className="mt-3 flex flex-col gap-3 border-t border-line pt-[15px] first:mt-0">
                  <h3 className="text-xs leading-4 tracking-[0.03em] text-label uppercase">
                    {section.label}
                  </h3>
                  {items.map((item) => (
                    <ReviewLineItem
                      key={`${item.productId}-${item.variantId || 'default'}`}
                      item={item}
                      onQuantityChange={updateQuantity}
                    />
                  ))}
                </section>
              );
            })}

            {planItems.length > 0 && (
              <section className="mt-3 flex flex-col gap-3 border-t border-line pt-[15px]">
                <h3 className="text-xs leading-4 tracking-[0.03em] text-label uppercase">Plan</h3>
                {planItems.map((item) => {
                  const product = item.product;
                  return (
                    <div key={product.id} className="flex items-center gap-2">
                      <span className="flex h-[41px] w-[41px] shrink-0 items-center justify-center rounded-[5px] bg-white">
                        <AssetIcon src={camUnlimitedIcon} className="h-6 w-5" alt="" />
                      </span>
                      <p className="flex-1 text-base font-bold tracking-[-0.02em] text-primary">
                        {product.name}
                      </p>
                      <div className="flex shrink-0 flex-col items-end whitespace-nowrap">
                        {product.compareAtPrice ? (
                          <span className="text-xs leading-4 text-muted line-through">
                            {formatMoney(product.compareAtPrice)}/mo
                          </span>
                        ) : null}
                        <span className="text-xs leading-4 font-semibold text-primary">
                          {formatMoney(product.price)}/mo
                        </span>
                      </div>
                    </div>
                  );
                })}
              </section>
            )}

            <section className="mt-3 border-t border-line pt-[15px]">
              <div className="flex items-center gap-2">
                <span className="flex h-[41px] w-[41px] shrink-0 items-center justify-center rounded-[5px] bg-white">
                  <AssetIcon src={deliveryIcon} className="h-6 w-6" alt="" />
                </span>
                <p className="flex-1 text-sm leading-4 font-semibold text-ink">Fast Shipping</p>
                <div className="flex shrink-0 flex-col items-end whitespace-nowrap">
                  <span className="text-xs leading-4 text-muted line-through">
                    {formatMoney(productsData.shipping.price)}
                  </span>
                  <span className="text-xs leading-4 font-semibold text-primary">FREE</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <img
              src="/products/satisfaction-badge.png"
              alt={productsData.guarantee.text}
              className="h-[78px] w-[78px] object-contain"
            />
            <div className="flex flex-col items-end gap-2">
              <span className="rounded-[3px] bg-primary px-1.5 py-0.5 text-xs leading-4 font-medium whitespace-nowrap text-white">
                as low as {formatMoney(totals.monthly)}/mo
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg leading-5 font-medium tracking-[0.025em] text-muted line-through">
                  {formatMoney(totals.originalTotal)}
                </span>
                <span className="text-2xl leading-8 font-bold tracking-[-0.02em] text-primary">
                  {formatMoney(totals.total)}
                </span>
              </div>
            </div>
          </div>

          {totals.savings > 0 && (
            <p className="mt-3 text-center text-xs leading-4 font-semibold text-success">
              Congrats! You&apos;re saving {formatMoney(totals.savings)} on your security bundle!
            </p>
          )}

          <button
            type="button"
            className="mt-4 flex w-full items-center justify-center rounded-lg bg-primary py-4 text-base font-semibold text-white transition-colors hover:bg-primary-dark"
            onClick={checkout}
          >
            Checkout
          </button>
          <button
            type="button"
            className="mt-3 block w-full bg-transparent text-center text-sm leading-4 font-medium text-muted underline transition-colors hover:text-primary"
            onClick={saveSystem}
          >
            Save my system for later
          </button>
        </div>
      </div>
    </aside>
  );
}
