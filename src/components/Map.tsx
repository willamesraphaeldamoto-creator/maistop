import { cn } from '../lib/utils';

export interface MapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  markers?: { lat: number; lng: number; label?: string }[];
  className?: string;
}

export const Map: React.FC<MapProps> = ({ center, zoom = 15, markers = [], className }) => {
  return (
    <div className={cn('w-full h-64 bg-gray-100 rounded-lg overflow-hidden', className)}>
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <p className="text-sm text-gray-600">
            {center.lat.toFixed(4)}, {center.lng.toFixed(4)}
          </p>
          {markers.length > 0 && (
            <div className="mt-2">
              <span className="text-xs text-gray-500">
                {markers.length} {markers.length === 1 ? 'local' : 'locais'} encontrados
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};