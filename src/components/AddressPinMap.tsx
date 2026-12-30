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
import {
  AlertCircle,
  CheckCircle2,
  Crosshair,
  Loader2,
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
  hideGpsButton?: boolean;
}

function roundCoord(n: number): number {
  return Math.round(n * 1_000_000) / 1_000_000;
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
  hideGpsButton?: boolean;
}> = ({
  value,
  panTarget,
  waitingRealLocation,
  pinLabel,
  onUserPinChange,
  onPanDone,
  onRecenterClick,
  hideGpsButton = false,
}) => {
  const apiStatus = useApiLoadingStatus();
  const safeLat = Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat;
  const safeLng = Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng;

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

  const isFailed =
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE;
  const isLoading =
    apiStatus === APILoadingStatus.LOADING ||
    apiStatus === APILoadingStatus.NOT_LOADED;

  return (
    <div
      style={{ height: '280px', width: '100%' }}
      className="relative isolate z-0 w-full h-[280px] sm:h-[296px] rounded-xl overflow-hidden border border-[#FFD6BA] bg-[#E8ECEF]"
    >
      {isFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] text-neutral-700 gap-2">
          <AlertCircle className="w-6 h-6 text-[#FF6A00]" />
          <p className="text-xs font-extrabold text-neutral-900">
            Não foi possível carregar o Google Maps agora.
          </p>
          <p className="text-[11px] text-neutral-600 max-w-xs">
            {hideGpsButton
              ? 'Verifique sua conexão com a internet para carregar o mapa e marcar o ponto exato.'
              : 'Verifique sua conexão com a internet ou use o botão de GPS acima para puxar sua localização exata.'}
          </p>
        </div>
      ) : (
        <>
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

          {isLoading && (
            <div className="absolute inset-0 z-[15] flex flex-col items-center justify-center bg-[#FFF8F3]/85 backdrop-blur-[1px] gap-2 pointer-events-none">
              <Loader2 className="w-5 h-5 text-[#FF6A00] animate-spin" />
              <span className="text-[11px] font-bold text-neutral-700">
                Carregando Google Maps...
              </span>
            </div>
          )}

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
        </>
      )}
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
  helperText,
  hideGpsButton = false,
}) => {
  const effectiveHelperText =
    helperText ??
    (hideGpsButton
      ? 'Digite o CEP ou toque/arraste o alfinete no mapa se o endereço cair em local diferente.'
      : 'Digite o CEP, puxe o GPS ou toque/arraste o alfinete no mapa se o endereço cair em local diferente.');
  const safeValue: PinCoords = {
    lat: Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat,
    lng: Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng,
  };

  const hasGoogleMapsKey = Boolean(
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim()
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
          <p className="text-[11px] text-neutral-500 mt-0.5">{effectiveHelperText}</p>
        </div>
        {!hideGpsButton && (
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
        )}
      </div>

      {waitingRealLocation && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] font-bold text-amber-900 flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
          <span>
            {hideGpsButton ? (
              <>
                Informe o <strong>CEP</strong> ou{' '}
                <strong>espete o alfinete diretamente no mapa</strong> para confirmar o ponto exato.
              </>
            ) : (
              <>
                Digite o <strong>CEP</strong> acima, toque em{' '}
                <strong>Puxar localização real (GPS)</strong> ou{' '}
                <strong>espete o alfinete diretamente no mapa</strong> para confirmar o ponto exato.
              </>
            )}
          </span>
        </div>
      )}

      {gpsFeedback?.type === 'err' && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-[11px] font-bold text-red-700 flex items-start gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
          <span>{gpsFeedback.text}</span>
        </div>
      )}

      {hasGoogleMapsKey ? (
        <GoogleMapPinPicker
          value={safeValue}
          panTarget={panTarget}
          waitingRealLocation={waitingRealLocation}
          pinLabel={pinLabel}
          onUserPinChange={emitUserPinChange}
          onPanDone={clearPanTarget}
          onRecenterClick={handleRecenter}
          hideGpsButton={hideGpsButton}
        />
      ) : (
        <div
          style={{ height: '280px', width: '100%' }}
          className="w-full h-[280px] sm:h-[296px] rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] flex flex-col items-center justify-center p-4 text-center gap-2"
        >
          <AlertCircle className="w-6 h-6 text-[#FF6A00]" />
          <p className="text-xs font-extrabold text-neutral-900">
            Chave do Google Maps não configurada neste ambiente.
          </p>
          <p className="text-[11px] text-neutral-600 max-w-xs">
            Configure a variável <span className="font-mono">VITE_GOOGLE_MAPS_API_KEY</span> para exibir o mapa do Google.
          </p>
        </div>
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
            {hideGpsButton
              ? 'Marque no mapa ou informe o CEP'
              : 'Marque no mapa, informe o CEP ou puxe o GPS'}
          </span>
        ) : null}
      </div>
    </div>
  );
};
