import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { AlertCircle, CheckCircle2, Crosshair, MapPin, Minus, Plus } from 'lucide-react';
import { ALEGRE_ES_CENTER } from '../types/btm.ts';
import { isValidNonZeroCoords } from '../lib/geo-validation.ts';

export interface PinCoords {
  lat: number;
  lng: number;
}

interface AddressPinMapProps {
  value: PinCoords;
  onChange: (coords: PinCoords) => void;
  requireRealLocation?: boolean;
  realLocationObtained?: boolean;
  locationSource?: 'gps' | 'cep' | 'address' | null;
  onRealLocationObtained?: (coords: PinCoords) => void;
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
  target: (PinCoords & { zoom?: number }) | null;
  onDone: () => void;
}> = ({ target, onDone }) => {
  const map = useMap();
  useEffect(() => {
    if (!map || !target) return;
    map.panTo({ lat: target.lat, lng: target.lng });
    if (typeof target.zoom === 'number') {
      const currentZoom = map.getZoom();
      if (typeof currentZoom !== 'number' || currentZoom < target.zoom) {
        map.setZoom(target.zoom);
      }
    }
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
  requireRealLocation = false,
  realLocationObtained = false,
  locationSource = null,
  onRealLocationObtained,
  title = 'Localização exata no mapa',
  helperText = 'Digite o CEP acima ou puxe pelo GPS — o alfinete vai direto para o local exato.',
}) => {
  const safeValue: PinCoords = {
    lat: Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat,
    lng: Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng,
  };

  const [anchorCenter, setAnchorCenter] = useState<PinCoords>(safeValue);
  const [panTarget, setPanTarget] = useState<(PinCoords & { zoom?: number }) | null>(null);
  const [gpsBusy, setGpsBusy] = useState(false);
  const [gpsFeedback, setGpsFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const lastInternalEmitRef = useRef<PinCoords | null>(null);
  const prevExternalRef = useRef<PinCoords>(safeValue);

  const emitUserPinChange = useCallback(
    (next: PinCoords) => {
      lastInternalEmitRef.current = next;
      onChange(next);
    },
    [onChange]
  );

  // Move e centraliza o mapa automaticamente sempre que o CEP ou endereço atualizar as coordenadas
  useEffect(() => {
    const prev = prevExternalRef.current;
    const changed =
      Math.abs(safeValue.lat - prev.lat) > 0.00001 ||
      Math.abs(safeValue.lng - prev.lng) > 0.00001;
    prevExternalRef.current = safeValue;
    if (!changed) return;

    const lastInternal = lastInternalEmitRef.current;
    if (
      lastInternal &&
      Math.abs(safeValue.lat - lastInternal.lat) < 0.00001 &&
      Math.abs(safeValue.lng - lastInternal.lng) < 0.00001
    ) {
      return;
    }

    setAnchorCenter(safeValue);
    setPanTarget({ lat: safeValue.lat, lng: safeValue.lng, zoom: 17 });
  }, [safeValue.lat, safeValue.lng]);

  // Limpa aviso anterior caso o formulário pai reinicie o estado de confirmação
  useEffect(() => {
    if (requireRealLocation && !realLocationObtained) {
      setGpsFeedback((prev) => (prev?.type === 'ok' ? null : prev));
    }
  }, [requireRealLocation, realLocationObtained]);

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsFeedback({
        type: 'err',
        text: 'GPS não disponível neste dispositivo. Digite o CEP acima para posicionar no mapa.',
      });
      return;
    }
    setGpsBusy(true);
    setGpsFeedback(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: roundCoord(pos.coords.latitude),
          lng: roundCoord(pos.coords.longitude),
        };
        if (!isValidNonZeroCoords(next.lat, next.lng)) {
          setGpsBusy(false);
          setGpsFeedback({
            type: 'err',
            text: 'Coordenadas inválidas retornadas pelo GPS. Tente puxar novamente.',
          });
          return;
        }
        setAnchorCenter(next);
        setPanTarget({ ...next, zoom: 17 });
        emitUserPinChange(next);
        onRealLocationObtained?.(next);
        setGpsBusy(false);
        setGpsFeedback({
          type: 'ok',
          text: 'Localização real puxada com sucesso!',
        });
      },
      (err) => {
        setGpsBusy(false);
        const deniedMsg =
          err?.code === 1
            ? 'Permissão de GPS negada. Libere a localização ou digite o CEP acima para puxar no mapa.'
            : 'Não foi possível puxar o GPS agora. Ligue o GPS do celular ou digite o CEP acima.';
        setGpsFeedback({
          type: 'err',
          text: deniedMsg,
        });
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const clearPanTarget = useCallback(() => setPanTarget(null), []);
  const waitingRealLocation = requireRealLocation && !realLocationObtained;

  const sourceOkText =
    gpsFeedback?.type === 'ok'
      ? gpsFeedback.text
      : realLocationObtained && locationSource === 'address'
      ? 'Alfinete ajustado para o endereço exato!'
      : realLocationObtained && locationSource === 'cep'
      ? 'Localização exata puxada pelo CEP!'
      : realLocationObtained && locationSource === 'gps'
      ? 'Localização real puxada pelo GPS!'
      : null;

  return (
    <div
      className={`rounded-2xl border p-3 space-y-2.5 ${
        waitingRealLocation
          ? 'border-amber-300 bg-[#FFFDF9]'
          : requireRealLocation && realLocationObtained
          ? 'border-emerald-300 bg-emerald-50/25'
          : 'border-[#FFD6BA] bg-[#FFFDFB]'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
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
          className={`h-9 px-3 rounded-xl text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60 transition-colors ${
            waitingRealLocation
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs w-full sm:w-auto'
              : 'bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00]'
          }`}
        >
          <Crosshair className={`w-3.5 h-3.5 ${gpsBusy ? 'animate-spin' : ''}`} />
          {gpsBusy
            ? 'Puxando localização real...'
            : waitingRealLocation
            ? 'Puxar localização real (GPS)'
            : 'Atualizar localização (GPS)'}
        </button>
      </div>

      {waitingRealLocation && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] font-bold text-amber-900 flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
          <span>
            Obrigatório: digite o <strong>CEP</strong> acima (o alfinete puxa automaticamente) ou toque em <strong>Puxar localização real (GPS)</strong> antes de salvar o endereço.
          </span>
        </div>
      )}

      {gpsFeedback?.type === 'err' && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-[11px] font-bold text-red-700 flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
          <span>{gpsFeedback.text}</span>
        </div>
      )}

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
              emitUserPinChange({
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
                emitUserPinChange({
                  lat: roundCoord(ll.lat()),
                  lng: roundCoord(ll.lng()),
                });
              }}
            >
              <Pin
                background={waitingRealLocation ? '#94A3B8' : '#FF6A00'}
                borderColor={waitingRealLocation ? '#475569' : '#B43B00'}
                glyphColor="#FFFFFF"
              />
            </AdvancedMarker>
          </GoogleMap>
        </div>
      ) : (
        <InteractiveFallbackPinPad
          value={safeValue}
          onChange={emitUserPinChange}
          anchorCenter={anchorCenter}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        {waitingRealLocation ? (
          <span className="font-bold text-amber-800">
            Aguardando localização real (CEP ou GPS)...
          </span>
        ) : (
          <span className="font-mono-num text-neutral-600 inline-flex items-center gap-1.5">
            {requireRealLocation && realLocationObtained && (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            )}
            <span>
              Localização: <strong>{safeValue.lat.toFixed(5)}</strong>,{' '}
              <strong>{safeValue.lng.toFixed(5)}</strong>
            </span>
          </span>
        )}
        {sourceOkText && (
          <span className="text-emerald-700 font-bold">{sourceOkText}</span>
        )}
      </div>
    </div>
  );
};
