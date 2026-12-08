import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  AdvancedMarker,
  Map as GoogleMap,
  MapMouseEvent,
  RenderingType,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  AlertCircle,
  CheckCircle2,
  Crosshair,
  LocateFixed,
  MapPin,
} from 'lucide-react';
import { ALEGRE_ES_CENTER } from '../types/btm.ts';
import { isValidNonZeroCoords } from '../lib/geo-validation.ts';

export interface PinCoords {
  lat: number;
  lng: number;
}

interface PanTarget extends PinCoords {
  zoom?: number;
  seq: number;
}

interface AddressPinMapProps {
  value: PinCoords;
  onChange: (coords: PinCoords) => void;
  requireRealLocation?: boolean;
  realLocationObtained?: boolean;
  locationSource?: 'gps' | 'cep' | 'address' | 'pin' | null;
  onRealLocationObtained?: (coords: PinCoords) => void;
  onManualPinChange?: (coords: PinCoords) => void;
  pinLabel?: string;
  title?: string;
  helperText?: string;
}

const OSM_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const FALLBACK_OSM_TILE_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';

function roundCoord(n: number): number {
  return Math.round(n * 1_000_000) / 1_000_000;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface MarkerDragEventLike {
  latLng?: {
    lat: (() => number) | number;
    lng: (() => number) | number;
  } | null;
}

function extractMarkerLatLng(e: MarkerDragEventLike): PinCoords | null {
  const ll = e.latLng;
  if (!ll) return null;
  const lat = typeof ll.lat === 'function' ? ll.lat() : Number(ll.lat);
  const lng = typeof ll.lng === 'function' ? ll.lng() : Number(ll.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { lat: roundCoord(lat), lng: roundCoord(lng) };
}

function createBtmPinIcon(
  waitingRealLocation: boolean,
  pinLabel: string
): L.DivIcon {
  const bg = waitingRealLocation ? '#64748B' : '#FF6A00';
  const border = waitingRealLocation ? '#334155' : '#FFFFFF';
  const safeLabel = escapeHtml(pinLabel);
  return L.divIcon({
    className: 'btm-leaflet-pin-icon',
    iconSize: [140, 66],
    iconAnchor: [70, 62],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto;cursor:grab;user-select:none;">
        <div style="background:rgba(23,23,23,0.92);color:#FFFFFF;font-size:10px;font-weight:800;line-height:1.2;padding:3px 8px;border-radius:6px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.28);margin-bottom:4px;font-family:system-ui,-apple-system,sans-serif;">
          ${safeLabel}
        </div>
        <div style="width:34px;height:34px;border-radius:9999px;background:${bg};border:2.5px solid ${border};color:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.34);">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <div style="width:10px;height:5px;border-radius:9999px;background:rgba(0,0,0,0.3);margin-top:2px;"></div>
      </div>
    `,
  });
}

const GoogleMapPanController: React.FC<{
  panTarget: PanTarget | null;
  onPanDone: () => void;
}> = ({ panTarget, onPanDone }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !panTarget) return;
    const targetZoom = typeof panTarget.zoom === 'number' ? panTarget.zoom : 17;
    map.panTo({ lat: panTarget.lat, lng: panTarget.lng });
    map.setZoom(targetZoom);
    onPanDone();
  }, [map, panTarget, onPanDone]);

  return null;
};

const GoogleMapPinPicker: React.FC<{
  value: PinCoords;
  panTarget: PanTarget | null;
  waitingRealLocation: boolean;
  pinLabel: string;
  onUserPinChange: (coords: PinCoords) => void;
  onPanDone: () => void;
  onRecenterClick: () => void;
  onFallbackToOsm: () => void;
}> = ({
  value,
  panTarget,
  waitingRealLocation,
  pinLabel,
  onUserPinChange,
  onPanDone,
  onRecenterClick,
  onFallbackToOsm,
}) => {
  const apiStatus = useApiLoadingStatus();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const tilesLoadedRef = useRef(false);
  const onFallbackRef = useRef(onFallbackToOsm);
  onFallbackRef.current = onFallbackToOsm;

  const safeLat = Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat;
  const safeLng = Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng;

  // Falha imediata se a API do Google Maps falhar ou recusar autenticação
  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      onFallbackRef.current();
    }
  }, [apiStatus]);

  // Watchdog real de blocos (tiles): se o Google Maps ficar em branco ou exibir tela de erro
  // (ex.: domínio não autorizado, chave inválida, bloqueador ou falha de rede), alterna automaticamente para OpenStreetMap.
  useEffect(() => {
    const checkGoogleErrorOverlay = () => {
      const el = wrapperRef.current;
      if (!el) return false;
      return Boolean(el.querySelector('.gm-err-container, .gm-err-content'));
    };

    const observer =
      typeof MutationObserver !== 'undefined' && wrapperRef.current
        ? new MutationObserver(() => {
            if (checkGoogleErrorOverlay()) {
              onFallbackRef.current();
            }
          })
        : null;

    if (observer && wrapperRef.current) {
      observer.observe(wrapperRef.current, { childList: true, subtree: true });
    }

    const tileWatchdog = window.setTimeout(() => {
      if (!tilesLoadedRef.current || checkGoogleErrorOverlay()) {
        onFallbackRef.current();
      }
    }, 4500);

    return () => {
      observer?.disconnect();
      window.clearTimeout(tileWatchdog);
    };
  }, []);

  const handleTilesLoaded = useCallback(() => {
    tilesLoadedRef.current = true;
  }, []);

  const handleMapClick = useCallback(
    (ev: MapMouseEvent) => {
      const ll = ev.detail?.latLng;
      if (!ll || !Number.isFinite(ll.lat) || !Number.isFinite(ll.lng)) return;
      onUserPinChange({
        lat: roundCoord(ll.lat),
        lng: roundCoord(ll.lng),
      });
    },
    [onUserPinChange]
  );

  const handleMarkerDrag = useCallback(
    (ev: MarkerDragEventLike) => {
      const coords = extractMarkerLatLng(ev);
      if (coords) {
        onUserPinChange(coords);
      }
    },
    [onUserPinChange]
  );

  return (
    <div
      ref={wrapperRef}
      style={{ height: '280px', width: '100%' }}
      className="relative isolate z-0 w-full h-[280px] sm:h-[296px] rounded-xl overflow-hidden border border-[#FFD6BA] bg-[#E8ECEF]"
    >
      <GoogleMap
        defaultCenter={{ lat: safeLat, lng: safeLng }}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        renderingType={RenderingType.RASTER}
        gestureHandling="greedy"
        clickableIcons={false}
        mapTypeControl={true}
        zoomControl={true}
        streetViewControl={false}
        fullscreenControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
        onTilesLoaded={handleTilesLoaded}
        onClick={handleMapClick}
      >
        <GoogleMapPanController panTarget={panTarget} onPanDone={onPanDone} />
        <AdvancedMarker
          position={{ lat: safeLat, lng: safeLng }}
          draggable={true}
          onDrag={handleMarkerDrag}
          onDragEnd={handleMarkerDrag}
          title={pinLabel}
        >
          <div className="flex flex-col items-center cursor-grab active:cursor-grabbing select-none">
            <div className="bg-neutral-900/90 text-white text-[10px] font-extrabold leading-tight px-2 py-0.5 rounded-md whitespace-nowrap shadow-md mb-1">
              {pinLabel}
            </div>
            <div
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-white shadow-lg ${
                waitingRealLocation
                  ? 'bg-slate-500 border-slate-700'
                  : 'bg-[#FF6A00] border-white'
              }`}
            >
              <MapPin className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div className="w-2.5 h-1 rounded-full bg-black/30 mt-0.5" />
          </div>
        </AdvancedMarker>
      </GoogleMap>

      <button
        type="button"
        onClick={onRecenterClick}
        title="Centralizar mapa no alfinete"
        className="absolute right-2.5 top-2.5 z-[20] h-8 px-2.5 rounded-lg bg-white/95 hover:bg-white border border-[#FFD6BA] text-[11px] font-extrabold text-[#FF6A00] inline-flex items-center gap-1 shadow-sm cursor-pointer"
      >
        <LocateFixed className="w-3.5 h-3.5" />
        Centralizar
      </button>
      <div className="absolute left-2.5 bottom-2.5 z-[20] px-2.5 py-1 rounded-lg bg-white/95 border border-[#FFD6BA] text-[10px] font-bold text-neutral-700 shadow-xs pointer-events-none">
        Toque no local exato ou arraste o alfinete
      </div>
    </div>
  );
};

const LeafletOpenStreetMapPicker: React.FC<{
  value: PinCoords;
  panTarget: PanTarget | null;
  waitingRealLocation: boolean;
  pinLabel: string;
  onUserPinChange: (coords: PinCoords) => void;
  onPanDone: () => void;
  onRecenterClick: () => void;
}> = ({
  value,
  panTarget,
  waitingRealLocation,
  pinLabel,
  onUserPinChange,
  onPanDone,
  onRecenterClick,
}) => {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const isDraggingRef = useRef(false);
  const onUserPinChangeRef = useRef(onUserPinChange);
  onUserPinChangeRef.current = onUserPinChange;

  const safeLat = Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat;
  const safeLng = Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng;

  // Inicializa o mapa Leaflet com OpenStreetMap (e fallback automático CARTO)
  useEffect(() => {
    const container = mapElRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: [safeLat, safeLng],
      zoom: 16,
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
    });

    let tileLayer = L.tileLayer(OSM_TILE_URL, {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
      minZoom: 3,
      subdomains: ['a', 'b', 'c'],
    }).addTo(map);

    let tileErrors = 0;
    let tilesLoadedCount = 0;
    let switchedToFallbackTiles = false;

    const switchToCartoFallback = () => {
      if (switchedToFallbackTiles || !mapRef.current) return;
      switchedToFallbackTiles = true;
      map.removeLayer(tileLayer);
      tileLayer = L.tileLayer(FALLBACK_OSM_TILE_URL, {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
        minZoom: 3,
        subdomains: ['a', 'b', 'c', 'd'],
      }).addTo(map);
    };

    tileLayer.on('tileload', () => {
      tilesLoadedCount += 1;
    });

    tileLayer.on('tileerror', () => {
      tileErrors += 1;
      if (tileErrors >= 3) {
        switchToCartoFallback();
      }
    });

    const osmWatchdog = window.setTimeout(() => {
      if (tilesLoadedCount === 0) {
        switchToCartoFallback();
      }
    }, 3500);

    const marker = L.marker([safeLat, safeLng], {
      draggable: true,
      autoPan: true,
      icon: createBtmPinIcon(waitingRealLocation, pinLabel),
    }).addTo(map);

    marker.on('dragstart', () => {
      isDraggingRef.current = true;
    });

    marker.on('drag', () => {
      const ll = marker.getLatLng();
      onUserPinChangeRef.current({
        lat: roundCoord(ll.lat),
        lng: roundCoord(ll.lng),
      });
    });

    marker.on('dragend', () => {
      isDraggingRef.current = false;
      const ll = marker.getLatLng();
      onUserPinChangeRef.current({
        lat: roundCoord(ll.lat),
        lng: roundCoord(ll.lng),
      });
    });

    map.on('click', (ev: L.LeafletMouseEvent) => {
      const next = {
        lat: roundCoord(ev.latlng.lat),
        lng: roundCoord(ev.latlng.lng),
      };
      marker.setLatLng([next.lat, next.lng]);
      onUserPinChangeRef.current(next);
    });

    mapRef.current = map;
    markerRef.current = marker;

    const invalidate = () => {
      try {
        map.invalidateSize(true);
      } catch {
        // ignore if already unmounted
      }
    };

    const timers = [
      window.setTimeout(invalidate, 60),
      window.setTimeout(invalidate, 280),
      window.setTimeout(invalidate, 750),
      window.setTimeout(invalidate, 1500),
    ];

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(invalidate);
      resizeObserver.observe(container);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          invalidate();
        }
      });
      intersectionObserver.observe(container);
    }

    window.addEventListener('resize', invalidate);
    window.addEventListener('orientationchange', invalidate);

    return () => {
      window.clearTimeout(osmWatchdog);
      timers.forEach((t) => window.clearTimeout(t));
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('orientationchange', invalidate);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!markerRef.current) return;
    markerRef.current.setIcon(createBtmPinIcon(waitingRealLocation, pinLabel));
  }, [waitingRealLocation, pinLabel]);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker || isDraggingRef.current) return;
    const current = marker.getLatLng();
    if (
      Math.abs(current.lat - safeLat) > 0.000001 ||
      Math.abs(current.lng - safeLng) > 0.000001
    ) {
      marker.setLatLng([safeLat, safeLng]);
    }
  }, [safeLat, safeLng]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !panTarget) return;

    const targetZoom = typeof panTarget.zoom === 'number' ? panTarget.zoom : 17;
    marker.setLatLng([panTarget.lat, panTarget.lng]);
    map.invalidateSize(true);
    map.setView([panTarget.lat, panTarget.lng], targetZoom, { animate: true });
    onPanDone();
  }, [panTarget, onPanDone]);

  return (
    <div
      style={{ height: '280px', width: '100%' }}
      className="relative isolate z-0 w-full h-[280px] sm:h-[296px] rounded-xl overflow-hidden border border-[#FFD6BA] bg-[#E8ECEF]"
    >
      <div
        ref={mapElRef}
        role="application"
        aria-label="Mapa interativo para posicionar o alfinete no endereço exato"
        style={{ width: '100%', height: '100%' }}
        className="w-full h-full"
      />
      <button
        type="button"
        onClick={onRecenterClick}
        title="Centralizar mapa no alfinete"
        className="absolute right-2.5 top-2.5 z-[500] h-8 px-2.5 rounded-lg bg-white/95 hover:bg-white border border-[#FFD6BA] text-[11px] font-extrabold text-[#FF6A00] inline-flex items-center gap-1 shadow-sm cursor-pointer"
      >
        <LocateFixed className="w-3.5 h-3.5" />
        Centralizar
      </button>
      <div className="absolute left-2.5 bottom-2.5 z-[500] px-2.5 py-1 rounded-lg bg-white/95 border border-[#FFD6BA] text-[10px] font-bold text-neutral-700 shadow-xs pointer-events-none">
        Toque no local exato ou arraste o alfinete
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
  onManualPinChange,
  pinLabel = 'Sua casa aqui',
  title = 'Localização exata no mapa',
  helperText = 'Digite o CEP, puxe o GPS ou toque/arraste o alfinete no mapa se o endereço cair em local diferente.',
}) => {
  const safeValue: PinCoords = {
    lat: Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat,
    lng: Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng,
  };

  const hasGoogleMapsKey = Boolean(
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim()
  );
  const [googleFallbackActive, setGoogleFallbackActive] = useState(
    !hasGoogleMapsKey
  );
  const [panTarget, setPanTarget] = useState<PanTarget | null>(null);
  const [gpsBusy, setGpsBusy] = useState(false);
  const [gpsFeedback, setGpsFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const panSeqRef = useRef(0);
  const lastInternalEmitRef = useRef<PinCoords | null>(null);
  const prevExternalRef = useRef<PinCoords>(safeValue);

  useEffect(() => {
    if (!hasGoogleMapsKey) {
      setGoogleFallbackActive(true);
    }
  }, [hasGoogleMapsKey]);

  useEffect(() => {
    const onFallback = () => setGoogleFallbackActive(true);
    window.addEventListener('gmp-quota-exceeded', onFallback);
    window.addEventListener('gmp-map-fallback', onFallback);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onFallback);
      window.removeEventListener('gmp-map-fallback', onFallback);
    };
  }, []);

  const activateOsmFallback = useCallback(() => {
    setGoogleFallbackActive(true);
  }, []);

  const triggerPan = useCallback((lat: number, lng: number, zoom = 17) => {
    panSeqRef.current += 1;
    setPanTarget({ lat, lng, zoom, seq: panSeqRef.current });
  }, []);

  const emitUserPinChange = useCallback(
    (next: PinCoords) => {
      lastInternalEmitRef.current = next;
      onChange(next);
      onManualPinChange?.(next);
    },
    [onChange, onManualPinChange]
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

    triggerPan(safeValue.lat, safeValue.lng, 17);
  }, [safeValue.lat, safeValue.lng, triggerPan]);

  useEffect(() => {
    if (requireRealLocation && !realLocationObtained) {
      setGpsFeedback((prev) => (prev?.type === 'ok' ? null : prev));
    }
  }, [requireRealLocation, realLocationObtained]);

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsFeedback({
        type: 'err',
        text: 'GPS não disponível neste navegador. Toque diretamente no mapa ou digite o CEP acima.',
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
            text: 'Coordenadas inválidas retornadas pelo GPS. Tente novamente ou marque no mapa.',
          });
          return;
        }
        triggerPan(next.lat, next.lng, 17);
        lastInternalEmitRef.current = next;
        onChange(next);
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
            ? 'Permissão de GPS negada. Libere a localização ou marque o alfinete diretamente no mapa.'
            : 'Não foi possível puxar o GPS agora. Ligue o GPS ou marque o alfinete no mapa.';
        setGpsFeedback({
          type: 'err',
          text: deniedMsg,
        });
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const clearPanTarget = useCallback(() => setPanTarget(null), []);
  const handleRecenter = useCallback(
    () => triggerPan(safeValue.lat, safeValue.lng, 17),
    [safeValue.lat, safeValue.lng, triggerPan]
  );
  const waitingRealLocation = requireRealLocation && !realLocationObtained;

  const sourceOkText =
    gpsFeedback?.type === 'ok'
      ? gpsFeedback.text
      : realLocationObtained && locationSource === 'pin'
      ? 'Alfinete marcado no local exato!'
      : realLocationObtained && locationSource === 'address'
      ? 'Alfinete ajustado para o endereço exato!'
      : realLocationObtained && locationSource === 'cep'
      ? 'Localização puxada pelo CEP (ajuste o alfinete se precisar)!'
      : realLocationObtained && locationSource === 'gps'
      ? 'Localização real puxada pelo GPS!'
      : null;

  const useGoogleMaps = hasGoogleMapsKey && !googleFallbackActive;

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
          <Crosshair
            className={`w-3.5 h-3.5 ${gpsBusy ? 'animate-spin' : ''}`}
          />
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
            Digite o <strong>CEP</strong> acima, toque em{' '}
            <strong>Puxar localização real (GPS)</strong> ou{' '}
            <strong>espete o alfinete diretamente no mapa</strong> para confirmar o ponto exato.
          </span>
        </div>
      )}

      {gpsFeedback?.type === 'err' && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-[11px] font-bold text-red-700 flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
          <span>{gpsFeedback.text}</span>
        </div>
      )}

      {useGoogleMaps ? (
        <GoogleMapPinPicker
          value={safeValue}
          panTarget={panTarget}
          waitingRealLocation={waitingRealLocation}
          pinLabel={pinLabel}
          onUserPinChange={emitUserPinChange}
          onPanDone={clearPanTarget}
          onRecenterClick={handleRecenter}
          onFallbackToOsm={activateOsmFallback}
        />
      ) : (
        <LeafletOpenStreetMapPicker
          value={safeValue}
          panTarget={panTarget}
          waitingRealLocation={waitingRealLocation}
          pinLabel={pinLabel}
          onUserPinChange={emitUserPinChange}
          onPanDone={clearPanTarget}
          onRecenterClick={handleRecenter}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-mono-num text-neutral-600 inline-flex items-center gap-1.5">
          {requireRealLocation && realLocationObtained && (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          )}
          <span>
            Localização: <strong>{safeValue.lat.toFixed(5)}</strong>,{' '}
            <strong>{safeValue.lng.toFixed(5)}</strong>
          </span>
        </span>
        {sourceOkText ? (
          <span className="text-emerald-700 font-bold">{sourceOkText}</span>
        ) : waitingRealLocation ? (
          <span className="font-bold text-amber-800">
            Marque no mapa, informe o CEP ou puxe o GPS
          </span>
        ) : null}
      </div>
    </div>
  );
};
