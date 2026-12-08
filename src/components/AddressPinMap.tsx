import React, { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { AlertCircle, CheckCircle2, Crosshair, MapPin } from 'lucide-react';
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
  locationSource?: 'gps' | 'cep' | 'address' | null;
  onRealLocationObtained?: (coords: PinCoords) => void;
  title?: string;
  helperText?: string;
}

const RAW_GOOGLE_MAPS_KEY = (
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''
).trim();

const HAS_GOOGLE_MAPS_KEY = Boolean(
  RAW_GOOGLE_MAPS_KEY &&
    RAW_GOOGLE_MAPS_KEY !== 'MY_GOOGLE_MAPS_API_KEY' &&
    RAW_GOOGLE_MAPS_KEY !== 'YOUR_API_KEY'
);

const OSM_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

function roundCoord(n: number): number {
  return Math.round(n * 1_000_000) / 1_000_000;
}

function createBtmPinIcon(waitingRealLocation: boolean): L.DivIcon {
  const bg = waitingRealLocation ? '#64748B' : '#FF6A00';
  const border = waitingRealLocation ? '#334155' : '#FFFFFF';
  return L.divIcon({
    className: 'btm-leaflet-pin-icon',
    iconSize: [120, 66],
    iconAnchor: [60, 62],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto;cursor:grab;user-select:none;">
        <div style="background:rgba(23,23,23,0.92);color:#FFFFFF;font-size:10px;font-weight:800;line-height:1.2;padding:3px 8px;border-radius:6px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.25);margin-bottom:4px;font-family:system-ui,-apple-system,sans-serif;">
          Sua casa aqui
        </div>
        <div style="width:34px;height:34px;border-radius:9999px;background:${bg};border:2.5px solid ${border};color:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.32);">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <div style="width:10px;height:5px;border-radius:9999px;background:rgba(0,0,0,0.28);margin-top:2px;"></div>
      </div>
    `,
  });
}

const GoogleMapPanController: React.FC<{
  target: PanTarget | null;
  onDone: () => void;
  onLoaded: () => void;
}> = ({ target, onDone, onLoaded }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const listener = map.addListener('tilesloaded', () => {
      onLoaded();
    });
    return () => {
      listener.remove();
    };
  }, [map, onLoaded]);

  useEffect(() => {
    if (!map || !target) return;
    map.panTo({ lat: target.lat, lng: target.lng });
    if (typeof target.zoom === 'number') {
      map.setZoom(target.zoom);
    }
    onDone();
  }, [map, target, onDone]);

  return null;
};

const LeafletOpenStreetMapPicker: React.FC<{
  value: PinCoords;
  panTarget: PanTarget | null;
  waitingRealLocation: boolean;
  onChange: (coords: PinCoords) => void;
  onPanDone: () => void;
}> = ({ value, panTarget, waitingRealLocation, onChange, onPanDone }) => {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const isDraggingRef = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const safeLat = Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat;
  const safeLng = Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng;

  // Inicializa o mapa Leaflet com OpenStreetMap uma única vez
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

    L.tileLayer(OSM_TILE_URL, {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
      minZoom: 3,
      subdomains: ['a', 'b', 'c'],
    }).addTo(map);

    const marker = L.marker([safeLat, safeLng], {
      draggable: true,
      autoPan: true,
      icon: createBtmPinIcon(waitingRealLocation),
    }).addTo(map);

    marker.on('dragstart', () => {
      isDraggingRef.current = true;
    });

    marker.on('drag', () => {
      const ll = marker.getLatLng();
      onChangeRef.current({
        lat: roundCoord(ll.lat),
        lng: roundCoord(ll.lng),
      });
    });

    marker.on('dragend', () => {
      isDraggingRef.current = false;
      const ll = marker.getLatLng();
      onChangeRef.current({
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
      onChangeRef.current(next);
    });

    mapRef.current = map;
    markerRef.current = marker;

    // Garante carregamento total dos blocos mesmo dentro de modais ou abas animadas
    const t1 = window.setTimeout(() => map.invalidateSize(), 60);
    const t2 = window.setTimeout(() => map.invalidateSize(), 260);
    const t3 = window.setTimeout(() => map.invalidateSize(), 650);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      resizeObserver?.disconnect();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Atualiza a cor do alfinete quando o status de localização confirmada muda
  useEffect(() => {
    if (!markerRef.current) return;
    markerRef.current.setIcon(createBtmPinIcon(waitingRealLocation));
  }, [waitingRealLocation]);

  // Mantém a posição do marcador sincronizada com as coordenadas atuais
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

  // Centraliza o mapa no alfinete e mostra as ruas ao puxar GPS / CEP / endereço
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !panTarget) return;

    const targetZoom = typeof panTarget.zoom === 'number' ? panTarget.zoom : 17;
    marker.setLatLng([panTarget.lat, panTarget.lng]);
    map.invalidateSize();
    map.setView([panTarget.lat, panTarget.lng], targetZoom, { animate: true });
    onPanDone();
  }, [panTarget, onPanDone]);

  return (
    <div className="relative isolate z-0 w-full h-[260px] sm:h-[280px] rounded-xl overflow-hidden border border-[#FFD6BA] bg-[#E8ECEF]">
      <div
        ref={mapElRef}
        role="application"
        aria-label="Mapa OpenStreetMap interativo para ajustar o alfinete da sua entrega"
        className="w-full h-full"
      />
      <div className="absolute left-2.5 bottom-2.5 z-[500] px-2.5 py-1 rounded-lg bg-white/95 border border-[#FFD6BA] text-[10px] font-bold text-neutral-700 shadow-xs pointer-events-none">
        Arraste o alfinete ou toque na rua exata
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

  const [panTarget, setPanTarget] = useState<PanTarget | null>(null);
  const [gpsBusy, setGpsBusy] = useState(false);
  const [gpsFeedback, setGpsFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [googleMapsFailed, setGoogleMapsFailed] = useState(!HAS_GOOGLE_MAPS_KEY);
  const [googleMapsTilesLoaded, setGoogleMapsTilesLoaded] = useState(false);

  const panSeqRef = useRef(0);
  const lastInternalEmitRef = useRef<PinCoords | null>(null);
  const prevExternalRef = useRef<PinCoords>(safeValue);

  const triggerPan = useCallback((lat: number, lng: number, zoom = 17) => {
    panSeqRef.current += 1;
    setPanTarget({ lat, lng, zoom, seq: panSeqRef.current });
  }, []);

  const emitUserPinChange = useCallback(
    (next: PinCoords) => {
      lastInternalEmitRef.current = next;
      onChange(next);
    },
    [onChange]
  );

  // Fallback automático: se o Google Maps falhar (chave inválida, cota, erro ou timeout), abre OpenStreetMap imediatamente
  useEffect(() => {
    if (!HAS_GOOGLE_MAPS_KEY || googleMapsFailed) return;

    const handleFailure = () => {
      setGoogleMapsFailed(true);
    };

    const win = window as Window & { gm_authFailure?: () => void };
    const prevAuthFailure = win.gm_authFailure;
    win.gm_authFailure = () => {
      handleFailure();
      prevAuthFailure?.();
    };

    const onQuotaEvt = () => handleFailure();
    window.addEventListener('gmp-quota-exceeded', onQuotaEvt);

    const origConsoleError = console.error;
    console.error = (...args: unknown[]) => {
      origConsoleError.apply(console, args);
      const joined = args.map((a) => String(a)).join(' ');
      if (
        joined.includes('InvalidKeyMapError') ||
        joined.includes('MissingKeyMapError') ||
        joined.includes('RefererNotAllowedMapError') ||
        joined.includes('BillingNotEnabledMapError') ||
        joined.includes('ApiNotActivatedMapError') ||
        joined.includes('OverQuotaMapError') ||
        joined.includes('Google Maps JavaScript API error')
      ) {
        handleFailure();
      }
    };

    const fallbackTimer = window.setTimeout(() => {
      if (!googleMapsTilesLoaded) {
        setGoogleMapsFailed(true);
      }
    }, 4000);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('gmp-quota-exceeded', onQuotaEvt);
      win.gm_authFailure = prevAuthFailure;
      console.error = origConsoleError;
    };
  }, [googleMapsFailed, googleMapsTilesLoaded]);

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
        triggerPan(next.lat, next.lng, 17);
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
  const handleGoogleLoaded = useCallback(() => setGoogleMapsTilesLoaded(true), []);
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

  const useGoogleMaps = HAS_GOOGLE_MAPS_KEY && !googleMapsFailed;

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

      {useGoogleMaps ? (
        <div className="w-full h-[260px] sm:h-[280px] rounded-xl overflow-hidden border border-[#FFD6BA]">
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
            <GoogleMapPanController
              target={panTarget}
              onDone={clearPanTarget}
              onLoaded={handleGoogleLoaded}
            />
            <AdvancedMarker
              position={safeValue}
              draggable
              title="Arraste o alfinete até sua casa"
              onDrag={(e) => {
                const ll = e.latLng;
                if (!ll) return;
                emitUserPinChange({
                  lat: roundCoord(ll.lat()),
                  lng: roundCoord(ll.lng()),
                });
              }}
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
        <LeafletOpenStreetMapPicker
          value={safeValue}
          panTarget={panTarget}
          waitingRealLocation={waitingRealLocation}
          onChange={emitUserPinChange}
          onPanDone={clearPanTarget}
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
            Aguardando confirmação (CEP ou GPS)
          </span>
        ) : null}
      </div>
    </div>
  );
};
