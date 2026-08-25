export default function VariantSelector({ variants, activeId, onChange }) {
  if (!variants?.length) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {variants.map((variant) => {
        const active = variant.id === activeId;
        return (
          <button
            key={variant.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(variant.id)}
            className={`flex h-[26px] shrink-0 items-center justify-center gap-1 rounded-[2px] border-[0.5px] px-1.5 text-xs font-medium transition-colors ${
              active
                ? 'border-success bg-success/5 text-primary'
                : 'border-[#ccc] bg-white text-muted'
            }`}
          >
            {variant.swatch ? (
              <img src={variant.swatch} alt="" className="h-[18px] w-[18px] rounded-[2px] object-cover" />
            ) : (
              <span
                className="h-[18px] w-[18px] shrink-0 rounded-[3px] border border-black/10"
                style={{ background: variant.color }}
              />
            )}
            <span>{variant.name}</span>
          </button>
        );
      })}
    </div>
  );
}
