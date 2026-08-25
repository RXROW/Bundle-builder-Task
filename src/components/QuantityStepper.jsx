import { MinusIcon, PlusIcon } from './Icons';

export default function QuantityStepper({ quantity, onChange, min = 0, max = 99 }) {
  return (
    <div className="flex w-[72px] items-center justify-between py-1">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        onClick={() => onChange(quantity - 1)}
        className={`flex h-5 w-5 items-center justify-center rounded text-price ${
          quantity <= min
            ? 'border-2 border-[#e6ebf0] bg-white'
            : 'bg-stepper hover:bg-[#e6ebf0]'
        }`}
      >
        <MinusIcon />
      </button>
      <span className="min-w-[16px] text-center text-sm font-semibold leading-4 text-ink">{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className="flex h-5 w-5 items-center justify-center rounded bg-stepper text-price hover:bg-[#e6ebf0] disabled:opacity-30"
      >
        <PlusIcon />
      </button>
    </div>
  );
}
