import livestreamIcon from '../assets/livestream.svg';
import planIcon from '../assets/logo_hms_new 1.svg';
import sensorsIcon from '../assets/sensors.svg';
import protectionIcon from '../assets/extraProtection.svg';
import deliveryIcon from '../assets/carbon_delivery.svg';
import camUnlimitedIcon from '../assets/CamUnlimited.svg';

export const STEP_ICONS = {
  camera: livestreamIcon,
  plan: planIcon,
  sensors: sensorsIcon,
  protection: protectionIcon,
};

export const PRODUCT_IMAGES = {
  'cam-unlimited': camUnlimitedIcon,
};

export function AssetIcon({ src, className = 'h-[18px] w-[18px]', alt = '' }) {
  return <img src={src} alt={alt} className={className} />;
}

export function ChevronIcon({ className = 'w-4 h-4', up = false }) {
  return (
    <svg
      className={`${className} transition-transform ${up ? 'rotate-180' : ''}`}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6.2 8 10.2 12 6.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MinusIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2 5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M5 2v6M2 5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export { livestreamIcon, planIcon, sensorsIcon, protectionIcon, deliveryIcon, camUnlimitedIcon };
