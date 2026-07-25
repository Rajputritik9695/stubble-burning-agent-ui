import { AlertTriangle } from 'lucide-react';

interface Props {
  isVisible: boolean;
}

export default function DelhiImpactBanner({ isVisible }: Props) {
  if (!isVisible) return null;

  return (
    <div className="w-full bg-red-600 text-white p-3 flex items-center justify-center gap-3 animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.5)]">
      <AlertTriangle className="h-6 w-6" />
      <p className="font-semibold text-sm md:text-base">
        CRITICAL: Smoke from current stubble burning events is blowing directly towards Delhi NCR.
      </p>
    </div>
  );
}
