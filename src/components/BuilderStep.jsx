import { AssetIcon, ChevronIcon, STEP_ICONS } from './Icons';
import ProductGrid from './ProductGrid';

export default function BuilderStep({ step, isOpen, selectedCount, onToggle, onNext, bundle }) {
  const iconSrc = STEP_ICONS[step.icon] || STEP_ICONS.camera;

  return (
    <section className={isOpen ? 'overflow-hidden rounded-[10px] bg-panel' : 'bg-white'}>
      <p className="px-4 pt-3 pb-1 text-[10px] font-medium uppercase tracking-[1.6px] text-[#484848]">
        Step {step.stepNumber} of {step.totalSteps}
      </p>

      <button
        type="button"
        className={`flex w-full items-center justify-between border-y border-[#1f1f1f]/50 bg-transparent px-4 py-4 text-left ${isOpen ? 'border-b-transparent' : ''}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-3">
          <AssetIcon src={iconSrc} className="h-[22px] w-[22px]" alt="" />
          <span className="text-lg font-semibold text-ink">{step.title}</span>
        </span>
        <span className="flex items-center gap-1">
          {selectedCount > 0 && (
            <span className="whitespace-nowrap text-sm font-medium text-primary">
              {selectedCount} selected
            </span>
          )}
          <ChevronIcon up={isOpen} className="h-4 w-4 text-primary" />
        </span>
      </button>

      {isOpen && (
        <div className="flex flex-col gap-3 px-4 pb-5 pt-1 sm:px-6 lg:px-8">
          <ProductGrid products={step.products} bundle={bundle} />
          {step.nextLabel && (
            <button
              type="button"
              className="mx-auto inline-flex items-center rounded-[7px] border border-primary bg-transparent px-6 py-1.5 text-lg font-semibold text-primary transition-colors hover:bg-primary/5"
              onClick={onNext}
            >
              Next: {step.nextLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
