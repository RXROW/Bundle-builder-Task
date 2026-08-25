import productsData from '../data/products.json';
import { useBundleState } from '../hooks/useBundleState';
import BuilderStep from './BuilderStep';
import ReviewSidebar from './ReviewSidebar';

export default function BundleBuilder() {
  const bundle = useBundleState();
  const { activeStep, setActiveStep, getStepSelectedCount, toast } = bundle;

  return (
    <div className="min-h-screen w-full bg-white">
      <h1 className="px-4 pt-8 text-center text-[32px] font-bold leading-[1.1] text-[#1f1f1f] sm:px-8 lg:hidden">
        Build your system
      </h1>

      <div className="flex w-full flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-7 lg:px-8 lg:py-10 xl:px-12 2xl:flex-col 2xl:gap-8">
        <div className="flex min-w-0 w-full flex-1 flex-col">
          {productsData.steps.map((step, index) => (
            <BuilderStep
              key={step.id}
              step={step}
              isOpen={activeStep === index}
              selectedCount={getStepSelectedCount(step.id)}
              onToggle={() => setActiveStep(activeStep === index ? -1 : index)}
              onNext={() => setActiveStep(Math.min(index + 1, productsData.steps.length - 1))}
              bundle={bundle}
            />
          ))}
        </div>
        <ReviewSidebar bundle={bundle} />
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 max-w-[90%] -translate-x-1/2 rounded-lg bg-ink px-4 py-3 text-center text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
