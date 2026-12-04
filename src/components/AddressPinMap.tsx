import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { Crosshair, MapPin, Minus, Plus } from 'lucide-react';
import { ALEGRE_ES_CENTER } from '../types/btm.ts';

export interface PinCoords {
  lat: number;
  lng: number;
}

interface AddressPinMapProps {
  value: PinCoords;
  onChange: (coords: PinCoords) => void;
  title?: string;
  helperText?: string;
}

const HAS_GOOGLE_MAPS_KEY = Boolean(
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim()
);

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function roundCoord(n: number): number {
  return Math.round(n * 1_000_000) / 1_000_000;
}

const GoogleMapPanController: React.FC<{
  target: PinCoords | null;
  onDone: () => void;
}> = ({ target, onDone }) => {
  const map = useMap();
  useEffect(() => {
    if (!map || !target) return;
    map.panTo(target);
    onDone();
  }, [map, target, onDone]);
  return null;
};

const InteractiveFallbackPinPad: React.FC<{
  value: PinCoords;
  onChange: (coords: PinCoords) => void;
  anchorCenter: PinCoords;
}> = ({ value, onChange, anchorCenter }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [spanDeg, setSpanDeg] = useState(0.012); // ~1.3 km across pad

  const safeLat = Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat;
  const safeLng = Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng;

  const pinNormX = clamp(
    0.5 + (safeLng - anchorCenter.lng) / spanDeg,
    0.06,
    0.94
  );
  const pinNormY = clamp(
    0.5 - (safeLat - anchorCenter.lat) / spanDeg,
    0.08,
    0.92
  );

  const updateFromClientPoint = useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = clamp((clientX - rect.left) / rect.width, 0.04, 0.96);
      const ny = clamp((clientY - rect.top) / rect.height, 0.04, 0.96);
      const nextLng = roundCoord(anchorCenter.lng + (nx - 0.5) * spanDeg);
      const nextLat = roundCoord(anchorCenter.lat - (ny - 0.5) * spanDeg);
      onChange({ lat: nextLat, lng: nextLng });
    },
    [anchorCenter.lat, anchorCenter.lng, onChange, spanDeg]
  );

  return (
    <div
      ref={containerRef}
      role="application"
      aria-label="Mapa interativo para arrastar o alfinete até sua casa"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        setIsDragging(true);
        updateFromClientPoint(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientPoint(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (!draggingRef.current) return;
        draggingRef.current = false;
        setIsDragging(false);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
        setIsDragging(false);
      }}
      className="relative w-full h-[220px] rounded-xl overflow-hidden border border-[#FFD6BA] select-none touch-none cursor-grab active:cursor-grabbing bg-[#FFF7F0]"
    >
      {/* Grade cartográfica vetorial estilizada (sem tiles externos) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect width="400" height="220" fill="#FFF8F2" />
        {/* Quarteirões */}
        <rect x="24" y="18" width="76" height="48" rx="6" fill="#FDECE0" />
        <rect x="118" y="18" width="92" height="48" rx="6" fill="#FBE6D6" />
        <rect x="228" y="18" width="74" height="48" rx="6" fill="#FDECE0" />
        <rect x="318" y="18" width="64" height="48" rx="6" fill="#FBE6D6" />
        <rect x="24" y="84" width="76" height="54" rx="6" fill="#FBE6D6" />
        <rect x="118" y="84" width="92" height="54" rx="6" fill="#FDECE0" />
        <rect x="228" y="84" width="74" height="54" rx="6" fill="#FBE6D6" />
        <rect x="318" y="84" width="64" height="54" rx="6" fill="#FDECE0" />
        <rect x="24" y="156" width="76" height="46" rx="6" fill="#FDECE0" />
        <rect x="118" y="156" width="92" height="46" rx="6" fill="#FBE6D6" />
        <rect x="228" y="156" width="74" height="46" rx="6" fill="#FDECE0" />
        <rect x="318" y="156" width="64" height="46" rx="6" fill="#FBE6D6" />
        {/* Vias principais */}
        <path
          d="M0 75 H400 M0 147 H400 M109 0 V220 M219 0 V220 M310 0 V220"
          stroke="#FFFFFF"
          strokeWidth="10"
        />
        <path
          d="M0 75 H400 M0 147 H400 M109 0 V220 M219 0 V220 M310 0 V220"
          stroke="#FFD6BA"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Controles de aproximação */}
      <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setSpanDeg((s) => Math.max(0.0025, s * 0.65))}
          title="Aproximar"
          className="w-7 h-7 rounded-lg bg-white/95 border border-[#FFD6BA] text-neutral-700 hover:text-[#FF6A00] flex items-center justify-center shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setSpanDeg((s) => Math.min(0.05, s * 1.4))}
          title="Afastar"
          className="w-7 h-7 rounded-lg bg-white/95 border border-[#FFD6BA] text-neutral-700 hover:text-[#FF6A00] flex items-center justify-center shadow-xs"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Alfinete arrastável */}
      <div
        className="absolute z-10 pointer-events-none transition-transform duration-75"
        style={{
          left: `${pinNormX * 100}%`,
          top: `${pinNormY * 100}%`,
          transform: isDragging
            ? 'translate(-50%, -115%) scale(1.12)'
            : 'translate(-50%, -100%)',
        }}
      >
        <div className="relative flex flex-col items-center">
          <div className="px-2 py-0.5 mb-1 rounded-md bg-neutral-900/90 text-white text-[10px] font-bold whitespace-nowrap shadow-xs">
            Sua casa aqui
          </div>
          <div className="w-9 h-9 rounded-full bg-[#FF6A00] border-2 border-white text-white flex items-center justify-center shadow-lg">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="w-2.5 h-1.5 rounded-full bg-black/25 mt-0.5" />
        </div>
      </div>

      <div className="absolute left-2.5 bottom-2.5 z-10 px-2.5 py-1 rounded-lg bg-white/95 border border-[#FFD6BA] text-[10px] font-bold text-neutral-700 shadow-xs pointer-events-none">
        Arraste ou toque para mover o alfinete
      </div>
    </div>
  );
};

export const AddressPinMap: React.FC<AddressPinMapProps> = ({
  value,
  onChange,
  title = 'Arraste o alfinete até sua casa ou localização',
  helperText = 'Posicione o alfinete exatamente no ponto de entrega para o entregador chegar certinho.',
}) => {
  const safeValue: PinCoords = {
    lat: Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat,
    lng: Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng,
  };

  const [anchorCenter, setAnchorCenter] = useState<PinCoords>(safeValue);
  const [panTarget, setPanTarget] = useState<PinCoords | null>(null);
  const [gpsBusy, setGpsBusy] = useState(false);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsMsg('GPS não disponível neste dispositivo.');
      return;
    }
    setGpsBusy(true);
    setGpsMsg(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: roundCoord(pos.coords.latitude),
          lng: roundCoord(pos.coords.longitude),
        };
        setAnchorCenter(next);
        setPanTarget(next);
        onChange(next);
        setGpsBusy(false);
        setGpsMsg('Alfinete posicionado na sua localização atual!');
      },
      () => {
        setGpsBusy(false);
        setGpsMsg(
          'Não foi possível obter o GPS agora. Arraste o alfinete manualmente no mapa.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const clearPanTarget = useCallback(() => setPanTarget(null), []);

  return (
    <div className="rounded-2xl border border-[#FFD6BA] bg-[#FFFDFB] p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-neutral-900 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
            <span>{title}</span>
          </p>
          <p className="text-[11px] text-neutral-500 mt-0.5">{helperText}</p>
        </div>
        <button
          type="button"
          disabled={gpsBusy}
          onClick={handleUseGps}
          className="h-8 px-2.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1.5 shrink-0 disabled:opacity-60"
        >
          <Crosshair className="w-3.5 h-3.5" />
          {gpsBusy ? 'Localizando...' : 'Usar minha localização'}
        </button>
      </div>

      {HAS_GOOGLE_MAPS_KEY ? (
        <div className="w-full h-[220px] rounded-xl overflow-hidden border border-[#FFD6BA]">
          <GoogleMap
            className="w-full h-full"
            defaultCenter={safeValue}
            defaultZoom={16}
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            gestureHandling="greedy"
            disableDefaultUI={false}
            streetViewControl={false}
            mapTypeControl={false}
            onClick={(ev) => {
              const ll = ev.detail.latLng;
              if (!ll) return;
              onChange({
                lat: roundCoord(ll.lat),
                lng: roundCoord(ll.lng),
              });
            }}
          >
            <GoogleMapPanController target={panTarget} onDone={clearPanTarget} />
            <AdvancedMarker
              position={safeValue}
              draggable
              title="Arraste o alfinete até sua casa"
              onDragEnd={(e) => {
                const ll = e.latLng;
                if (!ll) return;
                onChange({
                  lat: roundCoord(ll.lat()),
                  lng: roundCoord(ll.lng()),
                });
              }}
            >
              <Pin
                background="#FF6A00"
                borderColor="#B43B00"
                glyphColor="#FFFFFF"
              />
            </AdvancedMarker>
          </GoogleMap>
        </div>
      ) : (
        <InteractiveFallbackPinPad
          value={safeValue}
          onChange={onChange}
          anchorCenter={anchorCenter}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-mono-num text-neutral-600">
          Alfinete: <strong>{safeValue.lat.toFixed(5)}</strong>,{' '}
          <strong>{safeValue.lng.toFixed(5)}</strong>
        </span>
        {gpsMsg && (
          <span className="text-emerald-700 font-semibold">{gpsMsg}</span>
        )}
      </div>
    </div>
  );
};
