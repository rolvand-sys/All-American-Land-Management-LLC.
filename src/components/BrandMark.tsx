import { resolveAssetUrl } from '../utils/assetUrl';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'h-11 w-11 p-1 rounded-lg'
      : size === 'lg'
        ? 'h-16 w-16 p-1.5 rounded-xl'
        : 'h-12 w-12 sm:h-14 sm:w-14 p-1 rounded-xl';

  const border =
    variant === 'light'
      ? 'border-[#495133]/40'
      : 'border-[#B1BA9E]/35';

  return (
    <span
      className={`inline-flex items-center justify-center ${dimensions} bg-[#202921] border ${border} shadow-sm shrink-0 select-none overflow-hidden`}
      aria-hidden="true"
    >
      <img
        src={resolveAssetUrl('/assets/aalm/logo.jpg')}
        alt="All American Land Management LLC"
        className="h-full w-full object-contain"
      />
    </span>
  );
}
