import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Bike,
  Bot,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Headphones,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  MessageSquare,
  MessageSquareHeart,
  MoreVertical,
  Navigation,
  RefreshCw,
  Send,
  ShieldCheck,
  Star,
  User,
  X,
} from 'lucide-react';
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from 'firebase/auth';
import { auth } from '../lib/firebase.ts';
import {
  ACCOUNT_NOT_FOUND_FOR_RESET_MSG,
  checkRegisteredAccountForPasswordReset,
} from '../lib/firestore-account-lookup.ts';
import { isAiStudioEditMode } from '../lib/runtime-mode.ts';
import {
  ADULT_AGE_ERROR,
  AppMode,
  ChamadoSuporte,
  Cupom,
  Notificacao,
  calculateAgeFromBirthDate,
  formatDateTime,
  validateStrongPassword,
} from '../types/btm.ts';
import {
  SUPPORT_PRIORITY_LABELS,
  SUPPORT_PRIORITY_RANK,
  parseSupportTicketMeta,
} from '../lib/support-triage.ts';

const DAY_MS = 24 * 60 * 60 * 1000;

function formatShortDayMonth(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}`;
}

function formatShortTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${min}`;
}

function isSameLocalDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function parseEndOfDateString(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-').map(Number);
    return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
  }
  const ts = new Date(trimmed).getTime();
  return Number.isFinite(ts) ? ts : null;
}

function parseDdMmFromText(text: string, refDate: Date): number | null {
  const m = text.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  if (day < 1 || day > 31 || month < 1 || month > 12) return null;
  let year = refDate.getFullYear();
  if (m[3]) {
    const parsedYear = Number(m[3]);
    year = parsedYear < 100 ? 2000 + parsedYear : parsedYear;
  }
  const d = new Date(year, month - 1, day, 23, 59, 59, 999);
  return Number.isFinite(d.getTime()) ? d.getTime() : null;
}

function getNotificationExpiryInfo(
  n: Notificacao,
  cupons: Cupom[],
  nowMs: number
): { expired: boolean; caption: string; kind: 'CUPOM' | 'PROMO' | 'NORMAL' } {
  const createdDate = new Date(n.createdAt);
  const createdMs = Number.isFinite(createdDate.getTime())
    ? createdDate.getTime()
    : nowMs;
  const nowDate = new Date(nowMs);
  const text = `${n.titulo || ''} ${n.mensagem || ''}`;
  const lower = text.toLowerCase();

  const isCoupon = /\bcupom\b|cupons/.test(lower);
  const isPromo = /promo[çc][aã]o|promo[çc][õo]es|\boferta\b/.test(lower);
  const explicitExpiryMs = n.expiresAt ? new Date(n.expiresAt).getTime() : null;

  // 1. Cupom — apaga quando o cupom vencer
  if (isCoupon) {
    let couponExpiryMs: number | null = null;
    const upperText = text.toUpperCase();
    const matchedCupom = cupons.find(
      (c) => c.codigo && upperText.includes(c.codigo.toUpperCase())
    );
    if (matchedCupom?.validadeAte) {
      couponExpiryMs = parseEndOfDateString(matchedCupom.validadeAte);
    }
    if (!couponExpiryMs && explicitExpiryMs && Number.isFinite(explicitExpiryMs)) {
      couponExpiryMs = explicitExpiryMs;
    }
    if (!couponExpiryMs) {
      couponExpiryMs = parseDdMmFromText(text, createdDate);
    }
    if (!couponExpiryMs) {
      // Se mencionar "hoje", acaba hoje às 23:59; senão 5 dias padrão
      if (/\bhoje\b/.test(lower)) {
        const endToday = new Date(createdMs);
        endToday.setHours(23, 59, 59, 999);
        couponExpiryMs = endToday.getTime();
      } else {
        couponExpiryMs = createdMs + 5 * DAY_MS;
      }
    }

    if (couponExpiryMs <= nowMs) {
      return { expired: true, caption: '', kind: 'CUPOM' };
    }
    const expDate = new Date(couponExpiryMs);
    if (isSameLocalDay(expDate, nowDate)) {
      return {
        expired: false,
        caption: `Cupom válido até hoje ${formatShortTime(expDate)} - Apaga quando vencer`,
        kind: 'CUPOM',
      };
    }
    return {
      expired: false,
      caption: `Cupom válido até ${formatShortDayMonth(expDate)} - Apaga quando vencer`,
      kind: 'CUPOM',
    };
  }

  // 2. Promoção — apaga sozinha quando a promoção terminar (não espera 5 dias)
  if (isPromo) {
    let promoExpiryMs: number;
    if (explicitExpiryMs && Number.isFinite(explicitExpiryMs)) {
      promoExpiryMs = explicitExpiryMs;
    } else {
      const endOfCreatedDay = new Date(createdMs);
      endOfCreatedDay.setHours(23, 59, 59, 999);
      promoExpiryMs = endOfCreatedDay.getTime();
    }

    if (promoExpiryMs <= nowMs) {
      return { expired: true, caption: '', kind: 'PROMO' };
    }
    const expDate = new Date(promoExpiryMs);
    if (isSameLocalDay(expDate, nowDate)) {
      return {
        expired: false,
        caption: `Promoção válida até hoje ${formatShortTime(expDate)} - Apaga quando acabar`,
        kind: 'PROMO',
      };
    }
    return {
      expired: false,
      caption: `Promoção válida até ${formatShortDayMonth(expDate)} ${formatShortTime(expDate)} - Apaga quando acabar`,
      kind: 'PROMO',
    };
  }

  // 3. Normal — dura 5 dias e depois apaga sozinha
  const fiveDaysMs = createdMs + 5 * DAY_MS;
  const normalExpiryMs =
    explicitExpiryMs && Number.isFinite(explicitExpiryMs)
      ? Math.min(explicitExpiryMs, fiveDaysMs)
      : fiveDaysMs;

  if (normalExpiryMs <= nowMs) {
    return { expired: true, caption: '', kind: 'NORMAL' };
  }
  const daysLeft = Math.max(1, Math.min(5, Math.ceil((normalExpiryMs - nowMs) / DAY_MS)));
  return {
    expired: false,
    caption: daysLeft === 1 ? 'Apaga em 1 dia' : `Apaga em ${daysLeft} dias`,
    kind: 'NORMAL',
  };
}

function getDismissedStorageKey(portal: AppMode, targetId?: number | null): string {
  return `btm_dismissed_notifications_v1_${portal}_${targetId ?? 'all'}`;
}

function readDismissedNotificationIds(
  portal: AppMode,
  targetId?: number | null
): number[] {
  try {
    const raw = window.localStorage.getItem(
      getDismissedStorageKey(portal, targetId)
    );
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map(Number).filter((x) => Number.isInteger(x) && x > 0)
      : [];
  } catch {
    return [];
  }
}

function writeDismissedNotificationIds(
  portal: AppMode,
  targetId: number | null | undefined,
  ids: number[]
): void {
  try {
    window.localStorage.setItem(
      getDismissedStorageKey(portal, targetId),
      JSON.stringify(Array.from(new Set(ids)).slice(-300))
    );
  } catch {
    // ignore storage errors
  }
}

interface GfoodBellAndMenuProps {
  portal: AppMode;
  targetId?: number | null;
  notificacoes: Notificacao[];
  cupons?: Cupom[];
  admSupportCount?: number;
  signOutBlocked?: boolean;
  clienteProfile?: {
    nome?: string;
    email?: string;
    fotoUrl?: string;
  } | null;
  onMarkNotificationsRead: () => Promise<void>;
  onDeleteNotification?: (id: number) => Promise<void>;
  onDeleteAllNotifications?: () => Promise<void>;
  onOpenOrder?: (pedidoId: number) => void;
  onSelectMenuAction: (
    action:
      | 'PERFIL'
      | 'PEDIDOS'
      | 'ENDERECO'
      | 'MEU_VEICULO'
      | 'GPS_3D'
      | 'BAIXAR_MAPAS'
      | 'CARTOES'
      | 'TROCAR_SENHA'
      | 'CHAT'
      | 'FEEDBACK'
      | 'SUPORTE'
      | 'MENSAGENS_SUPORTE'
      | 'SAIR'
  ) => void;
}

function isSafeProfileImageSrc(src?: string | null): boolean {
  const s = String(src ?? '').trim();
  if (!s) return false;
  return (
    /^https:\/\//i.test(s) ||
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(s)
  );
}

function getInitialsFromName(name?: string | null): string {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}

export const GfoodBellAndMenu: React.FC<GfoodBellAndMenuProps> = ({
  portal,
  targetId,
  notificacoes,
  cupons = [],
  admSupportCount = 0,
  signOutBlocked = false,
  clienteProfile = null,
  onMarkNotificationsRead,
  onDeleteNotification,
  onDeleteAllNotifications,
  onOpenOrder,
  onSelectMenuAction,
}) => {
  const [bellOpen, setBellOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mapSubmenuOpen, setMapSubmenuOpen] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [dismissedIds, setDismissedIds] = useState<number[]>(() =>
    readDismissedNotificationIds(portal, targetId)
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDismissedIds(readDismissedNotificationIds(portal, targetId));
  }, [portal, targetId]);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const dismissedSet = useMemo(() => new Set(dismissedIds), [dismissedIds]);

  const visibleNotificationItems = useMemo(() => {
    return notificacoes
      .filter((n) => {
        if (n.portal !== 'ALL' && n.portal !== portal) return false;
        if (n.targetId && targetId && n.targetId !== targetId) return false;
        if (dismissedSet.has(n.id)) return false;
        return true;
      })
      .map((n) => ({
        n,
        expiry: getNotificationExpiryInfo(n, cupons, nowMs),
      }))
      .filter((entry) => !entry.expiry.expired)
      .slice(0, 30);
  }, [notificacoes, portal, targetId, dismissedSet, cupons, nowMs]);

  const unreadCount = useMemo(
    () => visibleNotificationItems.filter((entry) => !entry.n.lida).length,
    [visibleNotificationItems]
  );

  const handleConfirmDeleteSingle = async (id: number) => {
    setDeletingBusy(true);
    try {
      const next = [...dismissedIds, id];
      setDismissedIds(next);
      writeDismissedNotificationIds(portal, targetId, next);
      setConfirmDeleteId(null);
      if (onDeleteNotification) {
        await onDeleteNotification(id);
      }
    } finally {
      setDeletingBusy(false);
    }
  };

  const handleConfirmDeleteAll = async () => {
    setDeletingBusy(true);
    try {
      const allIds = visibleNotificationItems.map((entry) => entry.n.id);
      const next = [...dismissedIds, ...allIds];
      setDismissedIds(next);
      writeDismissedNotificationIds(portal, targetId, next);
      setConfirmDeleteAll(false);
      setConfirmDeleteId(null);
      if (onDeleteAllNotifications) {
        await onDeleteAllNotifications();
      }
    } finally {
      setDeletingBusy(false);
    }
  };

  useEffect(() => {
    if (!bellOpen && !menuOpen) return;

    const handleOutside = (ev: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(ev.target as Node)
      ) {
        setBellOpen(false);
        setMenuOpen(false);
        setMapSubmenuOpen(false);
        setConfirmDeleteId(null);
        setConfirmDeleteAll(false);
      }
    };
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setBellOpen(false);
        setMenuOpen(false);
        setMapSubmenuOpen(false);
        setConfirmDeleteId(null);
        setConfirmDeleteAll(false);
      }
    };
    const handlePopState = () => {
      setBellOpen(false);
      setMenuOpen(false);
      setMapSubmenuOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [bellOpen, menuOpen]);

  return (
    <div ref={containerRef} className="relative flex items-center gap-1.5 shrink-0">
      {/* Sininho de Notificações */}
      <button
        type="button"
        aria-label="Notificações do app"
        title="Notificações"
        onClick={() => {
          setMenuOpen(false);
          setMapSubmenuOpen(false);
          setNowMs(Date.now());
          setConfirmDeleteId(null);
          setConfirmDeleteAll(false);
          setBellOpen((prev) => !prev);
        }}
        className="relative w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-red-600 text-white border border-white text-[10px] font-black font-mono-num flex items-center justify-center shadow-sm">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Menu 3 Pontinhos */}
      <button
        type="button"
        aria-label="Menu do usuário"
        title="Menu"
        onClick={() => {
          setBellOpen(false);
          setMapSubmenuOpen(false);
          setMenuOpen((prev) => !prev);
        }}
        className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
      >
        <MoreVertical className="w-5 h-5" />
      </button>

      {/* Popover Sininho */}
      {bellOpen && (
        <div className="fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-96 max-w-[calc(100vw-1.5rem)] bg-white text-neutral-800 rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden z-50">
          <div className="bg-[#FF6A00] text-white px-3.5 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Bell className="w-4 h-4 shrink-0" />
              <span className="text-xs font-extrabold tracking-wide">
                Notificações ({visibleNotificationItems.length})
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={async () => {
                    await onMarkNotificationsRead();
                  }}
                  className="text-[11px] font-bold bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Marcar lidas
                </button>
              )}
              {visibleNotificationItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDeleteId(null);
                    setConfirmDeleteAll(true);
                  }}
                  className="text-[11px] font-extrabold bg-white text-[#FF6A00] hover:bg-[#FFF0E6] px-2.5 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <X className="w-3.5 h-3.5" />
                  Apagar todas
                </button>
              )}
            </div>
          </div>

          {confirmDeleteAll && (
            <div className="bg-red-50 border-b border-red-200 px-3.5 py-3 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-red-700">
                Apagar todas as notificações?
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={deletingBusy}
                  onClick={() => void handleConfirmDeleteAll()}
                  className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  SIM
                </button>
                <button
                  type="button"
                  disabled={deletingBusy}
                  onClick={() => setConfirmDeleteAll(false)}
                  className="h-8 px-3 rounded-lg bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold cursor-pointer"
                >
                  NÃO
                </button>
              </div>
            </div>
          )}

          <div className="max-h-80 overflow-y-auto divide-y divide-[#FFE5D4]">
            {visibleNotificationItems.length === 0 ? (
              <div className="p-6 text-center text-xs text-neutral-500">
                Nenhuma notificação no momento.
              </div>
            ) : (
              visibleNotificationItems.map(({ n, expiry }) => {
                const orderMatch =
                  portal === 'CLIENTE'
                    ? `${n.titulo} ${n.mensagem}`.match(/#(\d+)/)
                    : null;
                const linkedOrderId = orderMatch ? Number(orderMatch[1]) : null;
                const canOpenOrder = Boolean(
                  linkedOrderId && linkedOrderId > 0 && onOpenOrder
                );

                return (
                <div
                  key={n.id}
                  className={`p-3.5 space-y-1.5 ${
                    n.lida ? 'bg-white' : 'bg-[#FFF6EE]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      onClick={() => {
                        if (canOpenOrder && linkedOrderId && onOpenOrder) {
                          setBellOpen(false);
                          onOpenOrder(linkedOrderId);
                        }
                      }}
                      className={`min-w-0 flex-1 space-y-1 ${
                        canOpenOrder ? 'cursor-pointer group' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <p className="text-xs font-extrabold text-[#FF6A00] leading-snug group-hover:underline">
                          {n.titulo}
                        </p>
                        <span className="text-[10px] text-neutral-400 font-mono-num shrink-0">
                          {formatDateTime(n.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-700 leading-relaxed break-words">
                        {n.mensagem}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                        <p
                          className={`text-[11px] font-bold ${
                            expiry.kind === 'PROMO'
                              ? 'text-[#FF6A00]'
                              : expiry.kind === 'CUPOM'
                              ? 'text-emerald-700'
                              : 'text-neutral-500'
                          }`}
                        >
                          {expiry.caption}
                        </p>
                        {canOpenOrder && linkedOrderId && (
                          <span className="text-[11px] font-extrabold text-[#FF6A00]">
                            Abrir pedido #{linkedOrderId} →
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Apagar notificação"
                      title="Apagar notificação"
                      onClick={() => {
                        setConfirmDeleteAll(false);
                        setConfirmDeleteId(n.id);
                      }}
                      className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>

                  {confirmDeleteId === n.id && (
                    <div className="mt-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-red-700">
                        Apagar essa notificação?
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={deletingBusy}
                          onClick={() => void handleConfirmDeleteSingle(n.id)}
                          className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          SIM
                        </button>
                        <button
                          type="button"
                          disabled={deletingBusy}
                          onClick={() => setConfirmDeleteId(null)}
                          className="h-8 px-3 rounded-lg bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold cursor-pointer"
                        >
                          NÃO
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Dropdown 3 Pontinhos */}
      {menuOpen && (
        <div className="fixed right-3 top-16 sm:absolute sm:right-0 sm:top-12 w-60 max-w-[calc(100vw-1.5rem)] bg-white text-neutral-800 rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden z-50 py-1.5">
          {portal === 'ADM' ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('PERFIL');
                }}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
              >
                <User className="w-4 h-4 text-[#FF6A00]" />
                Meu perfil
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('TROCAR_SENHA');
                }}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
              >
                <KeyRound className="w-4 h-4 text-[#FF6A00]" />
                Trocar senha
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('MENSAGENS_SUPORTE');
                }}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center justify-between gap-2 transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#FF6A00]" />
                  Mensagens / Suporte
                </span>
                {admSupportCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#FF6A00] text-white text-[10px] font-extrabold font-mono-num inline-flex items-center justify-center">
                    {admSupportCount > 99 ? '99+' : admSupportCount}
                  </span>
                )}
              </button>

              <div className="my-1 border-t border-[#FFE5D4]" />

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('SAIR');
                }}
                className="w-full px-4 py-2.5 text-left text-xs font-extrabold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors"
              >
                <LogOut className="w-4 h-4 text-red-600" />
                Sair
              </button>
            </>
          ) : (
            <>
              {portal === 'CLIENTE' ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('PERFIL');
                  }}
                  className="w-full px-3.5 py-2.5 mb-1 border-b border-[#FFE5D4] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-left flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  {isSafeProfileImageSrc(clienteProfile?.fotoUrl) ? (
                    <img
                      src={clienteProfile?.fotoUrl}
                      alt={clienteProfile?.nome || 'Foto do perfil'}
                      className="w-9 h-9 rounded-full object-cover border border-[#FF6A00] shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#FFF0E6] border border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center shrink-0">
                      {getInitialsFromName(clienteProfile?.nome)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-neutral-900 truncate">
                      {clienteProfile?.nome || 'Cliente BTMFood'}
                    </p>
                    {clienteProfile?.email && (
                      <p className="text-[11px] font-medium text-neutral-500 truncate">
                        {clienteProfile.email}
                      </p>
                    )}
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('PERFIL');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <User className="w-4 h-4 text-[#FF6A00]" />
                  Meu perfil
                </button>
              )}

              {portal === 'ENTREGADOR' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('PEDIDOS');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <ClipboardList className="w-4 h-4 text-[#FF6A00]" />
                  Meus pedidos
                </button>
              )}

              {portal !== 'ENTREGADOR' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('ENDERECO');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#FF6A00]" />
                  Meu endereço
                </button>
              )}

              {portal === 'ENTREGADOR' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('MEU_VEICULO');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <Bike className="w-4 h-4 text-[#FF6A00]" />
                  Meu veículo
                </button>
              )}

              {portal === 'ENTREGADOR' && (
                <div>
                  <button
                    type="button"
                    aria-expanded={mapSubmenuOpen}
                    onClick={() => setMapSubmenuOpen((prev) => !prev)}
                    className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <MapIcon className="w-4 h-4 text-[#FF6A00]" />
                      Mapa
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 transition-transform ${
                        mapSubmenuOpen ? 'rotate-180 text-[#FF6A00]' : ''
                      }`}
                    />
                  </button>
                  {mapSubmenuOpen && (
                    <div className="bg-[#FFF8F3] border-y border-[#FFE5D4] py-1">
                      <button
                        type="button"
                        onClick={() => {
                          setMapSubmenuOpen(false);
                          setMenuOpen(false);
                          onSelectMenuAction('GPS_3D');
                        }}
                        className="w-full pl-10 pr-4 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#FF6A00]" />
                        GPS 3D
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMapSubmenuOpen(false);
                          setMenuOpen(false);
                          onSelectMenuAction('BAIXAR_MAPAS');
                        }}
                        className="w-full pl-10 pr-4 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#FF6A00]" />
                        Baixar mapas
                      </button>
                    </div>
                  )}
                </div>
              )}

              {portal === 'CLIENTE' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('CARTOES');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <CreditCard className="w-4 h-4 text-[#FF6A00]" />
                  Meus cartões
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('TROCAR_SENHA');
                }}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
              >
                <KeyRound className="w-4 h-4 text-[#FF6A00]" />
                Trocar senha
              </button>

              {portal === 'CLIENTE' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('CHAT');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#FF6A00]" />
                  Chat
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('FEEDBACK');
                }}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
              >
                <MessageSquareHeart className="w-4 h-4 text-[#FF6A00]" />
                Feedback
              </button>

              {portal !== 'CLIENTE' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectMenuAction('SUPORTE');
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors"
                >
                  <Headphones className="w-4 h-4 text-[#FF6A00]" />
                  Suporte
                </button>
              )}

              <div className="my-1 border-t border-[#FFE5D4]" />

              <button
                type="button"
                aria-disabled={signOutBlocked}
                onClick={() => {
                  setMenuOpen(false);
                  onSelectMenuAction('SAIR');
                }}
                className={`w-full px-4 py-2.5 text-left text-xs font-extrabold flex items-center justify-between gap-2 transition-colors ${
                  signOutBlocked
                    ? 'text-neutral-400 bg-neutral-50 hover:bg-red-50/60 cursor-not-allowed'
                    : 'text-red-600 hover:bg-red-50 cursor-pointer'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {signOutBlocked ? (
                    <Lock className="w-4 h-4 text-red-400" />
                  ) : (
                    <LogOut className="w-4 h-4 text-red-600" />
                  )}
                  Sair
                </span>
                {signOutBlocked && (
                  <span className="text-[10px] font-bold text-red-500">
                    Em rota
                  </span>
                )}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export const CheckboxCaptcha: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}> = ({ checked, onChange, disabled = false }) => (
  <label
    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors select-none ${
      checked
        ? 'border-emerald-300 bg-emerald-50/70'
        : 'border-[#FFD6BA] bg-[#FFF8F3]'
    } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    <span className="flex items-center gap-2.5">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="w-5 h-5 accent-[#FF6A00] rounded cursor-pointer shrink-0 disabled:cursor-not-allowed"
      />
      <span className="text-xs font-bold text-neutral-800">
        Não sou um robô
      </span>
    </span>
    <ShieldCheck
      className={`w-5 h-5 shrink-0 ${
        checked ? 'text-emerald-600' : 'text-[#FF6A00]/60'
      }`}
    />
  </label>
);

export const PasswordInput: React.FC<
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>
> = ({ className = '', ...props }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <input
        {...props}
        type={visible ? 'text' : 'password'}
        className={`${className} pr-11`}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? 'Esconder senha' : 'Mostrar senha'}
        title={visible ? 'Esconder senha' : 'Mostrar senha'}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:text-[#FF6A00] hover:bg-[#FFF0E6]/70 transition-colors cursor-pointer"
      >
        {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
};

function maskBirthDateInput(raw: string): string {
  const digits = String(raw ?? '').replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function toBirthDateDisplay(raw: string): string {
  const trimmed = String(raw ?? '').trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }
  return maskBirthDateInput(trimmed);
}

export const BirthDateAgeFields: React.FC<{
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
  labelClassName?: string;
  inputClassName?: string;
}> = ({
  value,
  onChange,
  compact = false,
  labelClassName = 'block text-xs font-bold text-[#FF6A00] mb-1',
  inputClassName = 'w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]',
}) => {
  const displayValue = toBirthDateDisplay(value);
  const age = calculateAgeFromBirthDate(displayValue);
  const isUnderage = age !== null && age < 18;
  const isCompleteInvalid = displayValue.length === 10 && age === null;

  return (
    <div className={compact ? 'space-y-1.5' : 'space-y-2'}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div>
          <label className={labelClassName}>Data de Nascimento *</label>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="bday"
            required
            maxLength={10}
            placeholder="DD/MM/AAAA"
            value={displayValue}
            onChange={(e) => onChange(maskBirthDateInput(e.target.value))}
            className={`${inputClassName} font-mono-num`}
          />
        </div>
        <div>
          <label className={labelClassName}>Idade</label>
          <input
            type="text"
            readOnly
            tabIndex={-1}
            value={age !== null ? `${age} anos` : ''}
            placeholder="Automática"
            className={`${inputClassName} font-bold ${
              isUnderage
                ? 'border-red-400 bg-red-50 text-red-700'
                : 'bg-neutral-100 text-neutral-800'
            }`}
          />
        </div>
      </div>
      {isCompleteInvalid && (
        <div className="rounded-xl bg-red-50 border border-red-300 px-3 py-2 text-xs font-bold text-red-700">
          Informe uma data válida no formato DD/MM/AAAA.
        </div>
      )}
      {isUnderage && (
        <div className="rounded-xl bg-red-50 border border-red-300 px-3 py-2 text-xs font-extrabold text-red-700">
          {ADULT_AGE_ERROR}
        </div>
      )}
    </div>
  );
};

export const TermsChecklistBox: React.FC<{
  title: string;
  items: string[];
  accepted: boolean;
  onAcceptChange: (accepted: boolean) => void;
  confirmText?: string;
}> = ({
  title,
  items,
  accepted,
  onAcceptChange,
  confirmText = 'Ao clicar em ACEITAR, confirmo que li e concordo com tudo.',
}) => {
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedMap({});
  }, [title]);

  const checkedCount = items.reduce(
    (sum, _, idx) => sum + (checkedMap[idx] ? 1 : 0),
    0
  );
  const allChecked = items.length > 0 && checkedCount === items.length;

  const toggleIndex = (idx: number) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      const stillAll = items.every((_, i) => Boolean(next[i]));
      if (!stillAll && accepted) {
        onAcceptChange(false);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allChecked) {
      const cleared: Record<number, boolean> = {};
      items.forEach((_, idx) => {
        cleared[idx] = false;
      });
      setCheckedMap(cleared);
      onAcceptChange(false);
    } else {
      const next: Record<number, boolean> = {};
      items.forEach((_, idx) => {
        next[idx] = true;
      });
      setCheckedMap(next);
    }
  };

  return (
    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-extrabold text-[#FF6A00]">{title}</p>
        <span className="text-[11px] font-bold text-neutral-600">
          {checkedCount}/{items.length} marcadas
        </span>
      </div>

      <p className="text-[11px] text-neutral-600">
        Ao marcar todas as caixinhas abaixo e clicar em <strong>ACEITAR</strong>,
        você concorda com tudo:
      </p>

      <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
        {items.map((text, idx) => (
          <label
            key={idx}
            className="flex items-start gap-2.5 bg-white border border-[#FFE5D4] rounded-xl p-2.5 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={Boolean(checkedMap[idx])}
              onChange={() => toggleIndex(idx)}
              className="mt-0.5 w-5 h-5 accent-[#FF6A00] shrink-0 cursor-pointer"
            />
            <span className="text-xs text-neutral-800 leading-relaxed">
              {text}
            </span>
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={handleToggleAll}
        className={`w-full min-h-[48px] px-4 py-3 rounded-xl border-2 text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer ${
          allChecked
            ? 'bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00] hover:bg-[#FFE3D1]'
            : 'bg-white border-[#FF6A00] text-[#FF6A00] hover:bg-[#FFF0E6]'
        }`}
      >
        {allChecked ? (
          <>
            <X className="w-5 h-5 shrink-0" />
            Desmarcar todas
          </>
        ) : (
          <>
            <CheckCheck className="w-5 h-5 shrink-0" />
            Marcar todas
          </>
        )}
      </button>

      <p className="text-[11px] text-neutral-600">{confirmText}</p>

      <button
        type="button"
        disabled={!allChecked}
        onClick={() => onAcceptChange(true)}
        className={`w-full h-12 rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors ${
          accepted && allChecked
            ? 'bg-emerald-600 text-white'
            : 'bg-[#FF6A00] hover:bg-[#E55F00] text-white disabled:opacity-40 disabled:cursor-not-allowed'
        }`}
      >
        {accepted && allChecked ? (
          <>
            <CheckCircle2 className="w-4 h-4" />
            TERMO ACEITO
          </>
        ) : (
          <>
            <Check className="w-4 h-4" />
            ACEITAR
          </>
        )}
      </button>
    </div>
  );
};

function resolveChangePasswordOtpUrl(path: string): string | null {
  const envOrigin = String(import.meta.env.VITE_BTM_BACKEND_ORIGIN ?? '')
    .trim()
    .replace(/\/+$/, '');
  if (envOrigin) return `${envOrigin}${path}`;
  const currentHost =
    typeof window !== 'undefined'
      ? (window.location.hostname || '').toLowerCase()
      : '';
  const isStaticHost =
    currentHost === 'btmfood.com.br' ||
    currentHost === 'www.btmfood.com.br' ||
    currentHost.endsWith('.github.io') ||
    (typeof window !== 'undefined' &&
      window.location.protocol === 'capacitor:');
  if (isStaticHost) return null;
  return path;
}

async function postChangePasswordOtp<T>(
  path: string,
  body: Record<string, unknown>
): Promise<{ ok: boolean; status: number; data: T | null }> {
  const targetUrl = resolveChangePasswordOtpUrl(path);
  if (!targetUrl) return { ok: false, status: 0, data: null };
  const isCrossOrigin =
    targetUrl.startsWith('http://') || targetUrl.startsWith('https://');
  try {
    const resp = await fetch(targetUrl, {
      method: 'POST',
      credentials: isCrossOrigin ? 'omit' : 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'BTMFood-App',
      },
      body: JSON.stringify(body),
    });
    const ct = (resp.headers.get('content-type') || '').toLowerCase();
    if (!ct.includes('application/json')) {
      return { ok: false, status: resp.status, data: null };
    }
    const parsed = (await resp.json().catch(() => null)) as T | null;
    return { ok: resp.ok, status: resp.status, data: parsed };
  } catch {
    return { ok: false, status: 0, data: null };
  }
}

export const ChangePasswordModal: React.FC<{
  open: boolean;
  portal: AppMode;
  targetId: number | null;
  email: string;
  apiFetch?: <T>(url: string, options?: RequestInit) => Promise<T>;
  onClose: () => void;
  onSubmit: (payload: {
    portal: AppMode;
    targetId: number | null;
    email: string;
    currentPassword: string;
    newPassword: string;
  }) => Promise<boolean>;
}> = ({ open, portal, email, onClose }) => {
  const [step, setStep] = useState<'request' | 'confirm' | 'done'>('request');
  const [confirmEmailInput, setConfirmEmailInput] = useState(email || '');
  const [emailCode, setEmailCode] = useState('');
  const [challengeToken, setChallengeToken] = useState('');
  const [verifiedToken, setVerifiedToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPasswordReauth, setCurrentPasswordReauth] = useState('');
  const [needsReauth, setNeedsReauth] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const codeInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setConfirmEmailInput(email || '');
      setStep('request');
      setEmailCode('');
      setChallengeToken('');
      setVerifiedToken('');
      setNewPassword('');
      setConfirmPassword('');
      setCurrentPasswordReauth('');
      setNeedsReauth(false);
      setShowNewPwd(false);
      setShowConfirmPwd(false);
      setShowCurrentPwd(false);
      setCooldown(0);
      setInfoMsg(null);
      setError(null);
    }
  }, [open, email]);

  useEffect(() => {
    if (!open || cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [open, cooldown]);

  if (!open) return null;

  const cleanEmail = confirmEmailInput.trim().toLowerCase();

  const handleRequestCode = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setInfoMsg(null);
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setError('Informe um e-mail válido cadastrado na sua conta.');
      return;
    }
    setBusy(true);
    try {
      if (!email) {
        const { exists } = await checkRegisteredAccountForPasswordReset(cleanEmail);
        if (!exists) {
          setError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
          return;
        }
      }
      const res = await postChangePasswordOtp<{
        ok?: boolean;
        challengeToken?: string;
        resendCooldownSeconds?: number;
        retryAfterSeconds?: number;
        error?: string;
      }>('/api/auth/email-otp/send', {
        email: cleanEmail,
        purpose: 'PASSWORD_RESET',
        portalLabel: 'BTMFood',
      });

      if (!res.data || !res.ok || !res.data.ok) {
        if (res.data?.retryAfterSeconds && res.data.retryAfterSeconds > 0) {
          setCooldown(res.data.retryAfterSeconds);
        }
        setError(
          res.data?.error || 'Não foi possível enviar o código agora. Tente novamente.'
        );
        return;
      }

      setChallengeToken(res.data.challengeToken || '');
      setVerifiedToken('');
      setEmailCode('');
      setNeedsReauth(false);
      setCurrentPasswordReauth('');
      setCooldown(res.data.resendCooldownSeconds ?? 60);
      setStep('confirm');
      setInfoMsg(null);
      setError(null);
      window.setTimeout(() => {
        codeInputRef.current?.focus();
      }, 60);
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmPasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMsg(null);

    const cleanCode = emailCode.replace(/\D/g, '').slice(0, 4);
    if (!verifiedToken && cleanCode.length !== 4) {
      setError('Digite o código de 4 dígitos enviado para o seu e-mail.');
      return;
    }
    if (!newPassword) {
      setError('Digite a nova senha.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('A nova senha e a confirmação precisam ser iguais.');
      return;
    }
    const strengthErr = validateStrongPassword(newPassword);
    if (strengthErr) {
      setError(strengthErr);
      return;
    }
    if (needsReauth && !currentPasswordReauth) {
      setError('Digite sua senha atual para confirmar a troca.');
      return;
    }

    setBusy(true);
    try {
      let activeVerificationToken = verifiedToken;
      if (!activeVerificationToken) {
        const verifyRes = await postChangePasswordOtp<{
          ok?: boolean;
          verificationToken?: string;
          error?: string;
        }>('/api/auth/email-otp/verify', {
          email: cleanEmail,
          purpose: 'PASSWORD_RESET',
          code: cleanCode,
          challengeToken: challengeToken || undefined,
        });

        if (!verifyRes.data || !verifyRes.ok || !verifyRes.data.ok || !verifyRes.data.verificationToken) {
          setError(
            verifyRes.data?.error ||
              'Código incorreto ou vencido. Verifique e tente novamente.'
          );
          return;
        }
        activeVerificationToken = verifyRes.data.verificationToken;
        setVerifiedToken(activeVerificationToken);
      }

      const fbUser = auth.currentUser;
      if (fbUser) {
        try {
          if (needsReauth && currentPasswordReauth && fbUser.email) {
            const cred = EmailAuthProvider.credential(
              fbUser.email,
              currentPasswordReauth
            );
            await reauthenticateWithCredential(fbUser, cred);
          }
          await updatePassword(fbUser, newPassword);
        } catch (fbErr: unknown) {
          const fbCode =
            typeof fbErr === 'object' && fbErr !== null && 'code' in fbErr
              ? String((fbErr as { code?: unknown }).code ?? '')
              : '';
          if (fbCode === 'auth/requires-recent-login') {
            // Tenta atualização direta via servidor (quando Admin SDK estiver ativo) antes de pedir senha atual
            const srvRes = await postChangePasswordOtp<{
              ok?: boolean;
              error?: string;
              adminSdkUnavailable?: boolean;
            }>('/api/auth/cliente-email-otp/reset-password', {
              email: cleanEmail,
              authEmail: fbUser.email || cleanEmail,
              portal: portal || 'CLIENTE',
              resetToken: activeVerificationToken,
              newPassword,
              confirmPassword,
            });
            if (srvRes.ok && srvRes.data?.ok) {
              setStep('done');
              setInfoMsg('Senha alterada com sucesso!');
              return;
            }
            setNeedsReauth(true);
            setError(
              'Por segurança, digite sua senha atual abaixo para concluir a troca da senha.'
            );
            return;
          }
          if (
            fbCode === 'auth/wrong-password' ||
            fbCode === 'auth/invalid-credential'
          ) {
            setError('Senha atual incorreta. Verifique e tente novamente.');
            return;
          }
          if (fbCode === 'auth/weak-password') {
            setError('Escolha uma senha mais forte (mínimo de 8 caracteres, com letras e números).');
            return;
          }
          if (fbCode === 'auth/too-many-requests') {
            setError('Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente.');
            return;
          }
          setError('Não foi possível alterar a senha agora. Tente novamente.');
          return;
        }

        // Consome o token de uso único no servidor após a troca concluída no Firebase Auth
        void postChangePasswordOtp('/api/auth/email-otp/consume', {
          email: cleanEmail,
          purpose: 'PASSWORD_RESET',
          verificationToken: activeVerificationToken,
        });

        setStep('done');
        setInfoMsg('Senha alterada com sucesso!');
        return;
      }

      // Fallback para sessão não-Firebase (usa servidor)
      const resetRes = await postChangePasswordOtp<{
        ok?: boolean;
        error?: string;
      }>('/api/auth/cliente-email-otp/reset-password', {
        email: cleanEmail,
        portal: portal || 'CLIENTE',
        resetToken: activeVerificationToken,
        newPassword,
        confirmPassword,
      });

      if (!resetRes.data || !resetRes.ok || !resetRes.data.ok) {
        setError(
          resetRes.data?.error ||
            'Não foi possível concluir a troca de senha agora. Tente novamente.'
        );
        return;
      }

      setStep('done');
      setInfoMsg('Senha alterada com sucesso!');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-md w-full bg-white rounded-3xl border-2 border-[#FF6A00] shadow-2xl overflow-hidden apk-modal-card"
      >
        <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
          {isAiStudioEditMode() && (
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              className="h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar
            </button>
          )}
          <div className="flex items-center gap-2 min-w-0">
            <KeyRound className="w-4 h-4 shrink-0" />
            <h3 className="text-sm sm:text-base font-extrabold truncate">
              Trocar senha
            </h3>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 'request' && (
          <form
            onSubmit={handleRequestCode}
            className="p-4 sm:p-5 space-y-3.5 apk-modal-scroll"
          >
            <div className="rounded-xl bg-[#FFF6EE] border border-[#FFD6BA] p-3 text-xs text-neutral-700 leading-relaxed">
              Enviaremos um código de <strong>4 dígitos</strong> para o seu e-mail
              cadastrado. Você troca a senha aqui dentro do app, sem sair para
              link nenhum.
            </div>

            <div>
              <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                E-mail da conta
              </label>
              <input
                type="email"
                required
                readOnly={Boolean(email)}
                value={confirmEmailInput}
                onChange={(e) => {
                  setConfirmEmailInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="seu@email.com"
                className={`w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] text-sm focus:outline-none focus:border-[#FF6A00] ${
                  email ? 'bg-neutral-100 text-neutral-700' : 'bg-[#FFF8F3]'
                }`}
              />
            </div>

            {error && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {error}
              </div>
            )}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={onClose}
                className="flex-1 h-11 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={busy || cooldown > 0}
                className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {busy
                  ? 'Enviando...'
                  : cooldown > 0
                  ? `Aguarde (${cooldown}s)`
                  : 'Enviar código'}
              </button>
            </div>
          </form>
        )}

        {step === 'confirm' && (
          <form
            onSubmit={handleConfirmPasswordChange}
            className="p-4 sm:p-5 space-y-3.5 apk-modal-scroll"
          >
            <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-center space-y-1">
              <p className="text-xs font-bold text-neutral-800 leading-relaxed">
                Enviamos um código de 4 dígitos para{' '}
                <span className="font-extrabold text-[#FF6A00] break-all">
                  {cleanEmail}
                </span>
              </p>
              <p className="text-[11px] font-medium text-neutral-500">
                Vale por 10 minutos e só pode ser usado uma vez.
              </p>
            </div>

            <div>
              <label
                htmlFor="change-pwd-otp-code"
                className="block text-xs font-bold text-neutral-700 mb-1 text-center"
              >
                Código de 4 dígitos
              </label>
              <input
                id="change-pwd-otp-code"
                ref={codeInputRef}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={4}
                required
                autoFocus
                readOnly={Boolean(verifiedToken)}
                placeholder="0000"
                value={emailCode}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setEmailCode(digits);
                  if (error) setError(null);
                }}
                className={`w-full h-12 px-4 rounded-xl border-2 text-center text-2xl font-extrabold font-mono-num tracking-[0.45em] focus:outline-none ${
                  verifiedToken
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : 'border-[#FFD6BA] bg-white text-[#FF6A00] focus:border-[#FF6A00]'
                }`}
              />
              {verifiedToken && (
                <p className="text-[11px] font-bold text-emerald-700 text-center mt-1">
                  Código confirmado
                </p>
              )}
            </div>

            {needsReauth && (
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Senha atual da conta
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPwd ? 'text' : 'password'}
                    required
                    value={currentPasswordReauth}
                    onChange={(e) => {
                      setCurrentPasswordReauth(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Digite sua senha atual"
                    className="w-full h-10 pl-3 pr-10 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPwd((v) => !v)}
                    aria-label="Mostrar ou ocultar senha atual"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                  >
                    {showCurrentPwd ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Nova senha
              </label>
              <div className="relative">
                <input
                  type={showNewPwd ? 'text' : 'password'}
                  required
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Mínimo 8 caracteres, letras e números"
                  className="w-full h-10 pl-3 pr-10 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPwd((v) => !v)}
                  aria-label="Mostrar ou ocultar nova senha"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                >
                  {showNewPwd ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Confirmar nova senha
              </label>
              <div className="relative">
                <input
                  type={showConfirmPwd ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Repita a nova senha"
                  className="w-full h-10 pl-3 pr-10 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPwd((v) => !v)}
                  aria-label="Mostrar ou ocultar confirmação da senha"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                >
                  {showConfirmPwd ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {infoMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
                {infoMsg}
              </div>
            )}

            {error && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy || (!verifiedToken && emailCode.length !== 4)}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" />}
              {busy ? 'Trocando senha...' : 'Confirmar nova senha'}
            </button>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setStep('request');
                  setError(null);
                  setInfoMsg(null);
                }}
                className="text-xs font-bold text-neutral-500 hover:text-neutral-800 cursor-pointer disabled:opacity-50"
              >
                Voltar
              </button>
              <button
                type="button"
                disabled={busy || cooldown > 0}
                onClick={() => void handleRequestCode()}
                className="text-xs font-extrabold text-[#FF6A00] hover:text-[#E55F00] inline-flex items-center gap-1 cursor-pointer disabled:text-neutral-400 disabled:cursor-not-allowed"
              >
                <RefreshCw className="w-3 h-3" />
                {cooldown > 0
                  ? `Reenviar código (${cooldown}s)`
                  : 'Reenviar código'}
              </button>
            </div>
          </form>
        )}

        {step === 'done' && (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-extrabold text-neutral-900">
                Senha alterada com sucesso!
              </h4>
              <p className="text-xs font-medium text-neutral-600">
                Sua nova senha já está valendo para os próximos acessos.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
            >
              Fechar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const FeedbackModal: React.FC<{
  open: boolean;
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
  defaultNome: string;
  onClose: () => void;
  onSubmit: (payload: {
    portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
    autorNome: string;
    nota: number;
    comentario: string;
  }) => Promise<boolean>;
}> = ({ open, portal, defaultNome, onClose, onSubmit }) => {
  const [autorNome, setAutorNome] = useState(defaultNome);
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) setAutorNome(defaultNome);
  }, [open, defaultNome]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comentario.trim()) return;
    setBusy(true);
    try {
      const ok = await onSubmit({
        portal,
        autorNome: autorNome.trim() || 'Usuário BTMFood',
        nota,
        comentario: comentario.trim(),
      });
      if (ok) {
        setComentario('');
        setNota(5);
        onClose();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl apk-modal-card">
        <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
          {isAiStudioEditMode() && (
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar
            </button>
          )}
          <h3 className="text-sm font-extrabold truncate">Enviar Feedback</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
          <div>
            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
              Seu Nome
            </label>
            <input
              type="text"
              required
              value={autorNome}
              onChange={(e) => setAutorNome(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#FF6A00] mb-1.5">
              Nota para o app (1 a 5)
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNota(star)}
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                    star <= nota
                      ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                      : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-400'
                  }`}
                >
                  <Star className="w-5 h-5 fill-current" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
              Seu comentário *
            </label>
            <textarea
              required
              rows={3}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Conte sua experiência com o BTMFood..."
              className="w-full p-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={busy || !comentario.trim()}
            className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50"
          >
            {busy ? 'Enviando...' : 'Enviar Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
};

export const AdmSupportMessagesModal: React.FC<{
  open: boolean;
  chamados: ChamadoSuporte[];
  busy?: boolean;
  onClose: () => void;
  onReply: (
    id: number,
    status: 'ABERTO' | 'EM_ATENDIMENTO' | 'RESOLVIDO',
    respostaAdm: string
  ) => Promise<void>;
}> = ({ open, chamados, busy = false, onClose, onReply }) => {
  const [originFilter, setOriginFilter] = useState<
    'TODOS' | 'CLIENTE' | 'LOJA' | 'ENTREGADOR'
  >('TODOS');
  const [statusFilter, setStatusFilter] = useState<
    'FILA_HUMANA' | 'TODOS' | 'RESOLVIDO_ROBO' | 'RESOLVIDO'
  >('FILA_HUMANA');
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  const enrichedChamados = useMemo(() => {
    return chamados.map((c) => ({
      ticket: c,
      meta: parseSupportTicketMeta(c.assunto, c.mensagem),
    }));
  }, [chamados]);

  const counts = useMemo(() => {
    let filaHumana = 0;
    let resolvidoRobo = 0;
    let resolvidoTotal = 0;
    for (const item of enrichedChamados) {
      if (item.ticket.status !== 'RESOLVIDO') {
        filaHumana += 1;
      } else {
        resolvidoTotal += 1;
        if (item.meta.resolvedByRobot) resolvidoRobo += 1;
      }
    }
    return {
      filaHumana,
      resolvidoRobo,
      resolvidoTotal,
      total: enrichedChamados.length,
    };
  }, [enrichedChamados]);

  const filteredChamados = useMemo(() => {
    const byStatus = enrichedChamados.filter(({ ticket, meta }) => {
      if (statusFilter === 'FILA_HUMANA') return ticket.status !== 'RESOLVIDO';
      if (statusFilter === 'RESOLVIDO_ROBO') {
        return ticket.status === 'RESOLVIDO' && meta.resolvedByRobot;
      }
      if (statusFilter === 'RESOLVIDO') return ticket.status === 'RESOLVIDO';
      return true;
    });

    const byOrigin =
      originFilter === 'TODOS'
        ? byStatus
        : byStatus.filter(({ ticket }) => ticket.origem === originFilter);

    return [...byOrigin].sort((a, b) => {
      const statusRank = (s: ChamadoSuporte['status']) =>
        s === 'ABERTO' ? 0 : s === 'EM_ATENDIMENTO' ? 1 : 2;
      const sDiff = statusRank(a.ticket.status) - statusRank(b.ticket.status);
      if (sDiff !== 0) return sDiff;

      const pA = a.meta.priority ? SUPPORT_PRIORITY_RANK[a.meta.priority] : 2;
      const pB = b.meta.priority ? SUPPORT_PRIORITY_RANK[b.meta.priority] : 2;
      if (pA !== pB) return pA - pB;

      return b.ticket.id - a.ticket.id;
    });
  }, [enrichedChamados, originFilter, statusFilter]);

  if (!open) return null;

  const handleSend = async (
    t: ChamadoSuporte,
    nextStatus: 'EM_ATENDIMENTO' | 'RESOLVIDO'
  ) => {
    const text = (drafts[t.id] ?? t.respostaAdm ?? '').trim();
    if (!text) return;
    setSavingId(t.id);
    try {
      await onReply(t.id, nextStatus, text);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
      <div className="max-w-3xl w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl apk-modal-card">
        <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <MessageSquare className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-base font-extrabold leading-tight truncate">
                Central de Suporte · Triagem Robô + Humano
              </h3>
              <p className="text-[11px] text-white/90 truncate">
                O Robô BTMFood resolve o máximo sozinho e organiza por prioridade o que precisa de você
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar mensagens de suporte"
            className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filtros de fila (Humana vs Robô) + Origem */}
        <div className="px-4 sm:px-5 py-3 bg-[#FFF8F3] border-b border-[#FFE5D4] space-y-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: 'FILA_HUMANA',
                  label: `Aguardando Humano (${counts.filaHumana})`,
                },
                {
                  id: 'RESOLVIDO_ROBO',
                  label: `Resolvidos pelo Robô (${counts.resolvidoRobo})`,
                },
                {
                  id: 'RESOLVIDO',
                  label: `Todos Resolvidos (${counts.resolvidoTotal})`,
                },
                { id: 'TODOS', label: `Todos (${counts.total})` },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`h-8 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                  statusFilter === s.id
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white border border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'TODOS', label: `Todos (${chamados.length})` },
                {
                  id: 'CLIENTE',
                  label: `Clientes (${chamados.filter((c) => c.origem === 'CLIENTE').length})`,
                },
                {
                  id: 'LOJA',
                  label: `Lojas (${chamados.filter((c) => c.origem === 'LOJA').length})`,
                },
                {
                  id: 'ENTREGADOR',
                  label: `Entregadores (${chamados.filter((c) => c.origem === 'ENTREGADOR').length})`,
                },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setOriginFilter(f.id)}
                className={`h-7 px-2.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  originFilter === f.id
                    ? 'bg-[#FF6A00] text-white'
                    : 'bg-white border border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-5 apk-modal-scroll space-y-3.5 bg-white">
          {filteredChamados.length === 0 ? (
            <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-8 text-center text-xs font-bold text-[#FF6A00]">
              {statusFilter === 'FILA_HUMANA'
                ? 'Nenhum chamado aguardando atendimento humano no momento!'
                : 'Nenhuma mensagem encontrada nesse filtro.'}
            </div>
          ) : (
            filteredChamados.map(({ ticket: t, meta }) => {
              const draft = drafts[t.id] ?? t.respostaAdm ?? '';
              const isSaving = savingId === t.id || busy;
              const origemLabel =
                t.origem === 'CLIENTE'
                  ? 'Cliente'
                  : t.origem === 'LOJA'
                  ? 'Loja'
                  : 'Entregador';

              const priorityStyle =
                meta.priority === 'URGENTE'
                  ? 'bg-red-600 text-white'
                  : meta.priority === 'ALTA'
                  ? 'bg-[#FF6A00] text-white'
                  : meta.priority === 'MEDIA'
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-neutral-100 text-neutral-700 border border-neutral-200';

              return (
                <div
                  key={t.id}
                  className="bg-white border border-[#FFD6BA] rounded-2xl p-4 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-mono-num text-[11px] font-black text-neutral-400">
                        #{t.id}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#FFF0E6] text-[#FF6A00] font-extrabold">
                        {origemLabel}
                      </span>
                      {meta.priority && !meta.resolvedByRobot && (
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${priorityStyle}`}
                        >
                          {SUPPORT_PRIORITY_LABELS[meta.priority]}
                        </span>
                      )}
                      {meta.categoryLabel && (
                        <span className="px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-800 text-[10px] font-extrabold">
                          {meta.categoryLabel}
                        </span>
                      )}
                      {meta.relatedOrder && (
                        <span className="px-2 py-0.5 rounded-md bg-orange-50 border border-orange-200 text-[#D94D00] text-[10px] font-black">
                          Pedido {meta.relatedOrder}
                        </span>
                      )}
                      {meta.resolvedByRobot && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold inline-flex items-center gap-1">
                          <Bot className="w-3 h-3" />
                          Resolvido pelo Robô
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md ${
                        t.status === 'RESOLVIDO'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : t.status === 'EM_ATENDIMENTO'
                          ? 'bg-amber-50 text-[#FF6A00] border border-amber-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {t.status === 'EM_ATENDIMENTO'
                        ? 'EM ATENDIMENTO'
                        : t.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-extrabold text-neutral-900">
                      {t.remetenteNome}
                    </span>
                    <span className="text-[11px] text-neutral-400 font-mono-num">
                      · {formatDateTime(t.createdAt)}
                    </span>
                  </div>

                  <div className="bg-[#FFF8F3] border border-[#FFE5D4] rounded-xl p-3 space-y-1.5">
                    <p className="text-xs font-extrabold text-[#FF6A00]">
                      {meta.cleanAssunto}
                    </p>
                    <p className="text-xs text-neutral-800 leading-relaxed whitespace-pre-wrap">
                      {meta.plainMessage}
                    </p>
                    {meta.escalationReason && (
                      <p className="text-[11px] font-bold text-[#B84700] bg-white border border-[#FFD6BA] rounded-lg px-2.5 py-1.5">
                        Motivo do encaminhamento: {meta.escalationReason}
                      </p>
                    )}
                    {meta.transcript && (
                      <details className="pt-1">
                        <summary className="text-[11px] font-extrabold text-neutral-600 hover:text-[#FF6A00] cursor-pointer select-none">
                          Ver conversa completa com o Robô BTMFood
                        </summary>
                        <pre className="mt-1.5 p-2.5 rounded-lg bg-white border border-[#FFE5D4] text-[11px] text-neutral-700 whitespace-pre-wrap font-sans leading-relaxed max-h-48 overflow-y-auto">
                          {meta.transcript}
                        </pre>
                      </details>
                    )}
                  </div>

                  {t.respostaAdm && (
                    <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-2.5 text-xs text-emerald-900">
                      <strong className="font-extrabold">
                        {meta.resolvedByRobot ? 'Robô BTMFood: ' : 'Sua resposta: '}
                      </strong>
                      {t.respostaAdm}
                    </div>
                  )}

                  <div className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      value={draft}
                      onChange={(e) =>
                        setDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))
                      }
                      placeholder="Escreva sua resposta aqui..."
                      className="w-full p-2.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-xs focus:outline-none focus:border-[#FF6A00] resize-none"
                    />
                    <div className="flex flex-wrap gap-2 justify-end">
                      <button
                        type="button"
                        disabled={isSaving || !draft.trim()}
                        onClick={() => void handleSend(t, 'EM_ATENDIMENTO')}
                        className="h-9 px-3.5 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold hover:bg-[#FFE3D1] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Responder
                      </button>
                      <button
                        type="button"
                        disabled={isSaving || !draft.trim()}
                        onClick={() => void handleSend(t, 'RESOLVIDO')}
                        className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Responder e Resolver
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

