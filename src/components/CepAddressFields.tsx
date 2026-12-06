import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, MapPin, Search } from 'lucide-react';

export interface CepLookupResult {
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
  complemento: string;
  enderecoFormatado: string;
  lat?: number | null;
  lng?: number | null;
}

export function stripCepDigits(raw: string): string {
  return String(raw || '')
    .replace(/\D/g, '')
    .slice(0, 8);
}

export function formatCepMask(raw: string): string {
  const digits = stripCepDigits(raw);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export function composeAddressFromParts(parts: {
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  uf?: string;
  cep?: string;
}): string {
  const rua = (parts.logradouro || '').trim();
  const num = (parts.numero || '').trim();
  const comp = (parts.complemento || '').trim();
  const bairro = (parts.bairro || '').trim();
  const cidade = (parts.cidade || '').trim();
  const uf = (parts.uf || '').trim().toUpperCase();
  const cepFmt = formatCepMask(parts.cep || '');

  const segments: string[] = [];
  if (rua) {
    segments.push(num ? `${rua}, ${num}` : rua);
  } else if (num) {
    segments.push(`Nº ${num}`);
  }
  if (comp) {
    segments.push(comp);
  }
  if (bairro) {
    segments.push(bairro);
  }
  if (cidade) {
    segments.push(uf ? `${cidade}/${uf}` : cidade);
  }
  if (cepFmt.length === 9) {
    segments.push(`CEP ${cepFmt}`);
  }
  return segments.join(' - ');
}

function extractCepFromAddress(address: string): string {
  const match = String(address || '').match(/\b(\d{5})-?(\d{3})\b/);
  return match ? `${match[1]}-${match[2]}` : '';
}

const clientCepCache = new Map<string, CepLookupResult>();

function parseValidCoord(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') return null;
  const n = Number(raw);
  return Number.isFinite(n) && Math.abs(n) > 0.0001 ? n : null;
}

export async function geocodeBrazilianAddressClient(params: {
  endereco?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
}): Promise<{ lat: number; lng: number } | null> {
  const sp = new URLSearchParams();
  if (params.endereco?.trim()) sp.set('endereco', params.endereco.trim());
  if (params.bairro?.trim()) sp.set('bairro', params.bairro.trim());
  if (params.cidade?.trim()) sp.set('cidade', params.cidade.trim());
  if (params.estado?.trim()) sp.set('estado', params.estado.trim());
  if (params.cep?.trim()) sp.set('cep', stripCepDigits(params.cep));

  try {
    const res = await fetch(`/api/geocode?${sp.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    const ct = res.headers.get('content-type') || '';
    if (res.ok && ct.includes('application/json')) {
      const json = (await res.json()) as { lat?: number; lng?: number };
      const lat = parseValidCoord(json?.lat);
      const lng = parseValidCoord(json?.lng);
      if (lat !== null && lng !== null) {
        return { lat, lng };
      }
    }
  } catch {
    // fallback Nominatim abaixo
  }

  const queryParts = [
    params.endereco?.trim(),
    params.bairro?.trim(),
    params.cidade?.trim(),
    params.estado?.trim(),
    params.cep ? formatCepMask(params.cep) : '',
    'Brasil',
  ].filter(Boolean);
  if (queryParts.length < 2) return null;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    const resp = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(
        queryParts.join(', ')
      )}`,
      { signal: controller.signal }
    );
    window.clearTimeout(timer);
    if (resp.ok) {
      const arr = (await resp.json()) as Array<{ lat?: string; lon?: string }>;
      const lat = parseValidCoord(arr?.[0]?.lat);
      const lng = parseValidCoord(arr?.[0]?.lon);
      if (lat !== null && lng !== null) {
        return { lat, lng };
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export async function lookupCepAddress(rawCep: string): Promise<CepLookupResult> {
  const digits = stripCepDigits(rawCep);
  if (digits.length !== 8) {
    throw new Error('Informe um CEP válido com 8 dígitos.');
  }

  const cached = clientCepCache.get(digits);
  if (cached) return cached;

  // 1. Proxy do servidor BTMFood (com cache + ViaCEP + BrasilAPI + geocodificação real)
  try {
    const res = await fetch(`/api/cep/${digits}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const json = (await res.json()) as Partial<CepLookupResult>;
      if (json && (json.cidade || json.logradouro)) {
        const result: CepLookupResult = {
          cep: formatCepMask(json.cep || digits),
          logradouro: String(json.logradouro || '').trim(),
          bairro: String(json.bairro || '').trim(),
          cidade: String(json.cidade || '').trim(),
          uf: String(json.uf || '').trim().toUpperCase(),
          complemento: String(json.complemento || '').trim(),
          enderecoFormatado:
            String(json.enderecoFormatado || '').trim() ||
            composeAddressFromParts({
              logradouro: json.logradouro,
              bairro: json.bairro,
              cidade: json.cidade,
              uf: json.uf,
              cep: digits,
            }),
          lat: parseValidCoord(json.lat),
          lng: parseValidCoord(json.lng),
        };
        clientCepCache.set(digits, result);
        return result;
      }
    } else if (res.status === 404) {
      throw new Error('CEP não encontrado. Verifique os números digitados.');
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('CEP não encontrado')) {
      throw err;
    }
    // Fallback direto caso esteja rodando sem backend Express (ex: deploy estático)
  }

  // 2. Fallback direto ViaCEP
  try {
    const viaRes = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (viaRes.ok) {
      const data = (await viaRes.json()) as {
        erro?: boolean | string;
        cep?: string;
        logradouro?: string;
        bairro?: string;
        localidade?: string;
        uf?: string;
        complemento?: string;
      };
      if (data?.erro === true || data?.erro === 'true') {
        throw new Error('CEP não encontrado. Verifique os números digitados.');
      }
      if (data?.localidade || data?.logradouro) {
        const result: CepLookupResult = {
          cep: formatCepMask(data.cep || digits),
          logradouro: String(data.logradouro || '').trim(),
          bairro: String(data.bairro || '').trim(),
          cidade: String(data.localidade || '').trim(),
          uf: String(data.uf || '').trim().toUpperCase(),
          complemento: String(data.complemento || '').trim(),
          enderecoFormatado: composeAddressFromParts({
            logradouro: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            uf: data.uf,
            cep: digits,
          }),
        };
        clientCepCache.set(digits, result);
        return result;
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('CEP não encontrado')) {
      throw err;
    }
  }

  // 3. Fallback direto BrasilAPI
  try {
    const brRes = await fetch(`https://brasilapi.com.br/api/cep/v1/${digits}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (brRes.ok) {
      const data = (await brRes.json()) as {
        cep?: string;
        street?: string;
        neighborhood?: string;
        city?: string;
        state?: string;
      };
      if (data?.city || data?.street) {
        const result: CepLookupResult = {
          cep: formatCepMask(data.cep || digits),
          logradouro: String(data.street || '').trim(),
          bairro: String(data.neighborhood || '').trim(),
          cidade: String(data.city || '').trim(),
          uf: String(data.state || '').trim().toUpperCase(),
          complemento: '',
          enderecoFormatado: composeAddressFromParts({
            logradouro: data.street,
            bairro: data.neighborhood,
            cidade: data.city,
            uf: data.state,
            cep: digits,
          }),
        };
        clientCepCache.set(digits, result);
        return result;
      }
    }
  } catch {
    // ignore fallback error
  }

  throw new Error('CEP não encontrado. Confira os 8 dígitos ou digite o endereço manualmente.');
}

interface CepAddressInputProps {
  value: string;
  onChange: (nextAddress: string) => void;
  onCepResolved?: (result: CepLookupResult) => void;
  onLocationResolved?: (coords: {
    lat: number;
    lng: number;
    source: 'cep' | 'address';
  }) => void;
  label?: string;
  placeholder?: string;
  required?: boolean;
  variant?: 'orange' | 'slate';
  compact?: boolean;
  headerRight?: React.ReactNode;
}

export const CepAddressInput: React.FC<CepAddressInputProps> = ({
  value,
  onChange,
  onCepResolved,
  onLocationResolved,
  label,
  placeholder = 'Rua, número, bairro e cidade',
  required = false,
  variant = 'orange',
  compact = false,
  headerRight,
}) => {
  const [cep, setCep] = useState<string>(() => extractCepFromAddress(value));
  const [loading, setLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [resolvedParts, setResolvedParts] = useState<{
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    uf: string;
    numero: string;
    complemento: string;
    needsManualRua: boolean;
    needsManualBairro: boolean;
  } | null>(null);

  const lastSearchedCepRef = useRef<string>('');
  const prevValueRef = useRef<string>(value);
  const numeroInputRef = useRef<HTMLInputElement | null>(null);
  const ruaInputRef = useRef<HTMLInputElement | null>(null);
  const refineTimerRef = useRef<number | null>(null);
  const refineSeqRef = useRef<number>(0);
  const onChangeRef = useRef(onChange);
  const onCepResolvedRef = useRef(onCepResolved);
  const onLocationResolvedRef = useRef(onLocationResolved);
  onChangeRef.current = onChange;
  onCepResolvedRef.current = onCepResolved;
  onLocationResolvedRef.current = onLocationResolved;

  useEffect(() => {
    return () => {
      if (refineTimerRef.current !== null) {
        window.clearTimeout(refineTimerRef.current);
      }
    };
  }, []);

  // Limpa o estado local do CEP apenas quando o formulário pai resetar um endereço que já estava preenchido
  useEffect(() => {
    const prevTrimmed = prevValueRef.current.trim();
    const currTrimmed = value.trim();
    prevValueRef.current = value;

    if (prevTrimmed && !currTrimmed) {
      setCep('');
      setResolvedParts(null);
      setStatusError(null);
      lastSearchedCepRef.current = '';
      return;
    }

    if (!prevTrimmed && currTrimmed) {
      const detected = extractCepFromAddress(currTrimmed);
      if (detected) {
        setCep((prev) => prev || detected);
      }
    }
  }, [value]);

  const runLookup = useCallback(async (rawDigits: string) => {
    const clean = stripCepDigits(rawDigits);
    if (clean.length !== 8) return;
    lastSearchedCepRef.current = clean;
    setLoading(true);
    setStatusError(null);
    try {
      const result = await lookupCepAddress(clean);
      const nextParts = {
        cep: result.cep,
        logradouro: result.logradouro,
        bairro: result.bairro,
        cidade: result.cidade,
        uf: result.uf,
        numero: '',
        complemento: result.complemento || '',
        needsManualRua: !result.logradouro,
        needsManualBairro: !result.bairro,
      };
      setResolvedParts(nextParts);
      const formatted = composeAddressFromParts(nextParts);
      onChangeRef.current(formatted);
      onCepResolvedRef.current?.({
        ...result,
        enderecoFormatado: formatted,
      });

      // Posiciona o alfinete automaticamente na localização exata do CEP
      const lat = parseValidCoord(result.lat);
      const lng = parseValidCoord(result.lng);
      if (lat !== null && lng !== null) {
        onLocationResolvedRef.current?.({ lat, lng, source: 'cep' });
      } else if (onLocationResolvedRef.current) {
        const seq = ++refineSeqRef.current;
        void geocodeBrazilianAddressClient({
          endereco: result.logradouro,
          bairro: result.bairro,
          cidade: result.cidade,
          estado: result.uf,
          cep: result.cep,
        }).then((point) => {
          if (point && refineSeqRef.current === seq) {
            onLocationResolvedRef.current?.({
              lat: point.lat,
              lng: point.lng,
              source: 'cep',
            });
          }
        });
      }

      window.setTimeout(() => {
        if (result.logradouro) {
          numeroInputRef.current?.focus();
        } else {
          ruaInputRef.current?.focus();
        }
      }, 40);
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : 'Não foi possível consultar o CEP.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCepChange = (rawVal: string) => {
    const formatted = formatCepMask(rawVal);
    const digits = stripCepDigits(rawVal);
    setCep(formatted);
    setStatusError(null);
    if (digits.length === 8 && digits !== lastSearchedCepRef.current) {
      void runLookup(digits);
    }
  };

  const updateResolvedField = (
    field: 'logradouro' | 'numero' | 'bairro' | 'complemento' | 'cidade',
    fieldVal: string
  ) => {
    if (!resolvedParts) return;
    const next = { ...resolvedParts, [field]: fieldVal };
    setResolvedParts(next);
    onChange(composeAddressFromParts(next));

    // Ao informar rua, número ou bairro após o CEP, refina o alfinete automaticamente no mapa
    if (
      onLocationResolvedRef.current &&
      (field === 'logradouro' || field === 'numero' || field === 'bairro')
    ) {
      if (refineTimerRef.current !== null) {
        window.clearTimeout(refineTimerRef.current);
      }
      const ruaClean = next.logradouro.trim();
      const numClean = next.numero.trim();
      if (!ruaClean && !next.bairro.trim()) return;
      const enderecoQuery = ruaClean
        ? numClean && numClean.toUpperCase() !== 'S/N'
          ? `${ruaClean}, ${numClean}`
          : ruaClean
        : '';
      const seq = ++refineSeqRef.current;
      refineTimerRef.current = window.setTimeout(() => {
        void geocodeBrazilianAddressClient({
          endereco: enderecoQuery,
          bairro: next.bairro,
          cidade: next.cidade,
          estado: next.uf,
          cep: next.cep,
        }).then((point) => {
          if (point && refineSeqRef.current === seq) {
            onLocationResolvedRef.current?.({
              lat: point.lat,
              lng: point.lng,
              source: 'address',
            });
          }
        });
      }, 650);
    }
  };

  const isSlate = variant === 'slate';
  const inputHeight = compact ? 'h-9' : 'h-10';
  const baseInputCls = isSlate
    ? `w-full ${inputHeight} px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-[#FF6A00]`
    : `w-full ${inputHeight} px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]`;
  const addressInputCls = isSlate
    ? `w-full ${inputHeight} px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-[#FF6A00]`
    : `w-full ${inputHeight} px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]`;
  const labelCls = isSlate
    ? 'block text-[11px] font-bold text-slate-700'
    : 'block text-xs font-bold text-[#FF6A00]';

  return (
    <div className="space-y-2">
      {(label || headerRight) && (
        <div className="flex items-center justify-between gap-2">
          {label ? <label className={labelCls}>{label}</label> : <span />}
          {headerRight}
        </div>
      )}

      {/* Campo CEP com preenchimento automático */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-[190px]">
          <MapPin className="w-3.5 h-3.5 text-[#FF6A00] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={9}
            value={cep}
            onChange={(e) => handleCepChange(e.target.value)}
            placeholder="CEP (00000-000)"
            className={`${baseInputCls} pl-8 font-mono-num`}
          />
        </div>
        <button
          type="button"
          disabled={loading || stripCepDigits(cep).length !== 8}
          onClick={() => void runLookup(cep)}
          className={`${inputHeight} px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 cursor-pointer shrink-0`}
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Buscando...
            </>
          ) : (
            <>
              <Search className="w-3.5 h-3.5" />
              Buscar CEP
            </>
          )}
        </button>
      </div>

      {statusError && (
        <p className="text-[11px] font-bold text-red-600">{statusError}</p>
      )}

      {/* Detalhes preenchidos automaticamente pelo CEP (Número, Complemento e Rua/Bairro editáveis) */}
      {resolvedParts && (
        <div
          className={`rounded-xl border p-2.5 space-y-2 ${
            isSlate
              ? 'bg-slate-50 border-slate-200'
              : 'bg-[#FFF8F3] border-[#FFD6BA]'
          }`}
        >
          <p className="text-[11px] font-extrabold text-emerald-700">
            CEP encontrado: {resolvedParts.cidade}
            {resolvedParts.uf ? `/${resolvedParts.uf}` : ''} — preencha o número abaixo
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {resolvedParts.needsManualRua && (
              <input
                ref={ruaInputRef}
                type="text"
                value={resolvedParts.logradouro}
                onChange={(e) => updateResolvedField('logradouro', e.target.value)}
                placeholder="Rua / Logradouro"
                className={baseInputCls}
              />
            )}
            <input
              ref={numeroInputRef}
              type="text"
              value={resolvedParts.numero}
              onChange={(e) => updateResolvedField('numero', e.target.value)}
              placeholder="Número (ex: 120 ou S/N)"
              className={baseInputCls}
            />
            <input
              type="text"
              value={resolvedParts.complemento}
              onChange={(e) => updateResolvedField('complemento', e.target.value)}
              placeholder="Complemento / Referência (opcional)"
              className={baseInputCls}
            />
            {resolvedParts.needsManualBairro && (
              <input
                type="text"
                value={resolvedParts.bairro}
                onChange={(e) => updateResolvedField('bairro', e.target.value)}
                placeholder="Bairro"
                className={baseInputCls}
              />
            )}
          </div>
        </div>
      )}

      {/* Campo de endereço completo preenchido automaticamente (editável) */}
      <input
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={addressInputCls}
      />
    </div>
  );
};
