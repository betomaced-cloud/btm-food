import 'dotenv/config';
import crypto from 'node:crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { eq } from 'drizzle-orm';
import { db } from './src/db/index.ts';
import {
  clientes,
  colaboradores,
  configuracoes,
  entregadores,
  lojas,
  pedidos,
  socios,
} from './src/db/schema.ts';
import {
  DEFAULT_TAXA_LOJA_APP_PCT,
  DRIVER_VEHICLE_OPTIONS,
  DRIVER_VEHICLE_REQUESTS_CONFIG_KEY,
  type DriverVehicleChangeRequest,
  OWNER_BYPASS_EMAIL,
  areSameCity,
  generateRandomBtmPixKey,
  getDriverVehicleDisplayLabel,
  isEmailLikePixKey,
  isOwnerBypassEmail,
  normalizeDriverVehicleType,
  normalizeOptionalCoverageKm,
  normalizeVehicleCoverageKm,
  parseDriverVehicleChangeRequests,
  validateStrongPassword,
} from './src/types/btm.ts';
import {
  type AuthRequest,
  clearPortalSessionCookie,
  extractBearerToken,
  readPortalSessionFromRequest,
  requireAuth,
  requireVerifiedEmail,
  setPortalSessionCookie,
} from './src/middleware/auth.ts';
import {
  adminAuth,
  adminProjectId,
  firebasePublicApiKey,
  isAdminAuthCredentialConfigured,
} from './src/lib/firebase-admin.ts';
import { AMBIENTE } from './src/lib/ambiente.ts';
import {
  hashPasswordScrypt,
  isSmtpConfigured,
  sendEmailChangedNoticeEmail,
  verifyResendEmailConfig,
} from './src/lib/mailer.ts';
import {
  consumeClienteVerifiedToken,
  normalizeOtpPurpose,
  requestClienteEmailOtp,
  verifyClienteEmailOtp,
  verifyClienteVerifiedToken,
} from './src/lib/cliente-email-otp.ts';
import {
  checkHeavyRainOpenMeteo,
  HEAVY_RAIN_DIRT_ROAD_MSG,
} from './src/lib/weather.ts';
import { geocodeBrazilianAddressServer } from './src/lib/server-geocoder.ts';
import {
  computeExactDeliveryRouteServer,
  computeRouteDistancesMatrixServer,
  isValidServerRouteCoord,
} from './src/lib/server-routes.ts';
import { runSupportRobotTurn } from './src/lib/support-robot.ts';
import { validateStoreLogoServer } from './src/lib/logo-moderation-server.ts';
import {
  getZeComeiaVoiceWav,
  isValidZeComeiaEvent,
} from './src/lib/ze-comeia-tts-server.ts';
import type {
  SupportCategoryId,
  SupportChatTurn,
  SupportPortalOrigin,
  SupportUserContext,
} from './src/lib/support-triage.ts';
import {
  decideSignatureReviewByAdm,
  getSignatureReviewForEntity,
  listAllSignatureReviewsForAdm,
  resubmitSignatureDocuments,
} from './src/lib/signature-review.ts';
import {
  getPublicPushConfig,
  getPushPreference,
  notifyClientePedidoEvent,
  notifyClientesPromocao,
  notifyEntregadoresNovoPedido,
  setPushPreference,
  upsertPushSubscription,
} from './src/lib/push-notifications.ts';
import {
  addPedidoMensagem,
  adminConfirmPortalUserEmail,
  admFinalizarPedido,
  approveLojaOutroCategory,
  autoConfirmarEntregaPedido,
  changeColaboradorSixDigitPin,
  changePortalPassword,
  checkAdmMercadoPagoTestPixStatus,
  checkClienteCpfExists,
  checkDirectMercadoPagoPixStatus,
  refundDirectMercadoPagoPaymentForAdm,
  syncMercadoPagoPaymentsStatusForAdm,
  completeFirstAdmSetup,
  confirmarChegadaEntregadorNaLoja,
  confirmarDevolucaoComCodigoLoja,
  confirmarRecebimentoAvaliarGorjeta,
  confirmClienteEmailPasswordReset,
  confirmEmailByToken,
  confirmPasswordRecovery,
  confirmWalletTopUpPix,
  corrigirClienteEstradaDeChaoPorLoja,
  createAdmMercadoPagoTestPix,
  createCupom,
  createDirectMercadoPagoCardForClient,
  createDirectMercadoPagoPixForClient,
  createFeedback,
  createNotificacao,
  createOrderMercadoPagoPix,
  createSocio,
  createWalletTopUp,
  deleteCliente,
  deleteClienteAccountByCpf,
  deleteCupom,
  deleteLoja,
  deleteNotificacao,
  deleteNotificacoesByPortal,
  deleteSavedMercadoPagoCardForClient,
  deleteSocio,
  alterarPinCaixa,
  ensurePedidoCaixaEntradaDb,
  generateGiftCardsBtm,
  gerarCodigoDevolucaoLoja,
  limparSaldosCaixa,
  listSavedMercadoPagoCardsForClient,
  migrarEntradasAntigasCaixa,
  estornarDevolucaoIndevidaCaixa,
  registrarDevolucaoClienteCaixa,
  registrarIncidenteBarroPedido,
  registrarPagamentoCaixa,
  completePasswordResetByLink,
  getAdmPasswordConfig,
  getFirstAdmSetupStatus,
  getLojaOwnerPinStatus,
  getMercadoPagoConfigSummary,
  getMercadoPagoPublicConfig,
  getPasswordResetLinkInfo,
  handleMercadoPagoWebhookPayment,
  isAdmMasterPasswordConfigured,
  isCaixaPinConfiguredDb,
  isPortalEmailVerifiedInDb,
  issuePortalEmailOtp,
  saveLojaOwnerPin,
  saveMercadoPagoCardForClient,
  verifyLojaOwnerPin,
  listGiftCardsBtm,
  markNotificacoesLidas,
  pagarSocio,
  payOrderWithMercadoPagoCard,
  portalLogin,
  portalSignup,
  redeemGiftCardBtm,
  requestClienteEmailPasswordReset,
  requestPasswordRecovery,
  resetClientePasswordByWhatsapp,
  resetEntityTempPassword,
  resolveAuthoritativePortalSessionFromDb,
  resolvePortalSessionByFirebaseEmail,
  saveMercadoPagoConfig,
  setAdmMasterPassword,
  settleEntityFinance,
  updateEntregadorBalancesByAdm,
  syncOrderMercadoPagoPaymentStatus,
  syncWalletTopUpStatus,
  toggleClienteBloqueado,
  toggleCupom,
  toggleGiftCardBtm,
  updateClienteFlags,
  updateColaboradorAdmin,
  updateEntregadorAdmin,
  updateEntregadorVehicle,
  updateSocio,
  verifyAdmPassword,
  verifyClienteEmailResetCode,
  verifyClienteWhatsappForReset,
  verifyPortalEmailCodePublic,
} from './src/db/gfood-repository.ts';
import {
  addClienteCreditos,
  buildLojasBackupCsv,
  calculatePedidoQuoteServer,
  chamarEntregadorPedido,
  checkEntregadorLockout,
  cityMatchesTarget,
  confirmarColetaPedidoLoja,
  confirmarDevolucaoPedido,
  confirmEntregadorSensitiveChange,
  confirmarPixPedido,
  createAutomaticProductionBackup,
  createChamadoSuporte,
  createCliente,
  createColaborador,
  createEntregador,
  createLoja,
  createPedido,
  deleteColaborador,
  deleteEntregador,
  deletePedido,
  FakeGpsError,
  generateEntregadorCameraBypassCode,
  getBootstrapData,
  getEntregadorSecurityStatus,
  getMaintenanceMode,
  getPublicCatalogBootstrapData,
  iniciarDevolucaoPedido,
  issueEmailVerification,
  issueNewDeviceVerificationCode,
  logRegistro,
  marcarChegadaClientePedido,
  syncRegisteredStoresRealLocations,
  pagarTodasLojas,
  pagarTodosEntregadores,
  recordEntregadorFailedPassword,
  reconvocarEntregadorPedido,
  recusarPedidoEntregador,
  registerPortalAccount,
  requestEntregadorSensitiveChange,
  resolverTrocaVeiculoSuporte,
  reverterChamadaEntregadorSeExpirada,
  saveConfiguracoes,
  setMaintenanceMode,
  solicitarTrocaVeiculoPedido,
  syncVerifiedEmailFromFirebase,
  timeoutAceitePedido,
  unlockEntregadorSecurity,
  updateChamadoSuporte,
  updateCliente,
  updateEntregadorGps,
  updateEntregadorStatus,
  updateLojaConfig,
  updatePedidoStatus,
  ValidationError,
  type VerificationTipo,
  verifyEmailCode,
  verifyEntregadorCameraCodeAndLogin,
  verifyEntregadorFaceAndLogin,
  verifyNewDeviceEmailCode,
} from './src/db/repository.ts';

const app = express();
app.set('trust proxy', 1);
const PORT = 3000;

const OFFICIAL_PUBLIC_HOSTS = new Set(['btmfood.com.br', 'www.btmfood.com.br']);
const PRIVATE_PUBLISH_ROBOTS_CONTENT =
  'noindex, nofollow, noarchive, nosnippet, noimageindex';

function getRequestHostName(req: express.Request): string {
  const raw = req.headers['x-forwarded-host'] || req.headers.host || '';
  const first = (Array.isArray(raw) ? raw[0] : String(raw))
    .split(',')[0]
    .trim()
    .toLowerCase();
  return first.replace(/:\d+$/, '');
}

function isOfficialPublicDomainRequest(req: express.Request): boolean {
  return OFFICIAL_PUBLIC_HOSTS.has(getRequestHostName(req));
}

const ADM_SECRET_PATH = '/administracaobtm1234567';

function isBlockedLegacyAdmPath(pathname: string, queryApp?: unknown): boolean {
  const clean = (pathname || '/').replace(/\/+$/, '').toLowerCase();
  if (
    clean === '/adm' ||
    clean.startsWith('/adm/') ||
    clean === '/admin' ||
    clean.startsWith('/admin/') ||
    clean === '/painel' ||
    clean.startsWith('/painel/')
  ) {
    return true;
  }
  const appVal = typeof queryApp === 'string' ? queryApp.trim().toLowerCase() : '';
  return appVal === 'adm' || appVal === 'admin' || appVal === 'painel';
}

function isNoIndexPrivatePath(pathname: string): boolean {
  const clean = (pathname || '/').replace(/\/+$/, '').toLowerCase();
  return (
    clean === ADM_SECRET_PATH ||
    clean.startsWith(`${ADM_SECRET_PATH}/`) ||
    clean === '/adm' ||
    clean.startsWith('/adm/') ||
    clean === '/admin' ||
    clean.startsWith('/admin/') ||
    clean === '/painel' ||
    clean.startsWith('/painel/') ||
    clean === '/entregador' ||
    clean.startsWith('/entregador/') ||
    clean === '/delivery' ||
    clean.startsWith('/delivery/')
  );
}

const NOT_FOUND_HTML = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 - Página não encontrada</title>
    <meta name="robots" content="noindex, nofollow" />
    <meta name="googlebot" content="noindex, nofollow" />
    <style>
      body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;background:#fff;color:#171717;padding:24px;text-align:center}
      main{max-width:420px}
      h1{font-size:56px;line-height:1;margin:0 0 12px;font-weight:900}
      h2{font-size:20px;margin:0 0 8px;font-weight:700}
      p{font-size:14px;color:#737373;margin:0}
    </style>
  </head>
  <body>
    <main>
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>O endereço que você tentou acessar não existe ou foi removido.</p>
    </main>
  </body>
</html>
`;

function applyHtmlRobotsMeta(html: string, allowIndex: boolean): string {
  const robotsValue = allowIndex ? 'index, follow' : 'noindex, nofollow';
  let out = html;
  if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i.test(out)) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robotsValue}" />`
    );
  } else {
    out = out.replace(
      /<head>/i,
      `<head>\n    <meta name="robots" content="${robotsValue}" />`
    );
  }
  if (/<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i.test(out)) {
    out = out.replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="googlebot" content="${robotsValue}" />`
    );
  } else {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robotsValue}" />\n    <meta name="googlebot" content="${robotsValue}" />`
    );
  }
  return out;
}

function getRuntimeFirebaseApiKey(): string {
  return (
    process.env.FIREBASE_API_KEY ||
    process.env.VITE_FIREBASE_API_KEY ||
    ''
  ).trim();
}

function injectRuntimeFirebaseApiKey(html: string): string {
  const key = getRuntimeFirebaseApiKey();
  if (!key) return html;
  const safeJson = JSON.stringify(key).replace(/</g, '\\u003c');
  const scriptTag = `<script>window.__BTM_FIREBASE_API_KEY__=${safeJson};</script>`;
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `    ${scriptTag}\n  </head>`);
  }
  return `${scriptTag}${html}`;
}

app.get('/firebase-messaging-sw.js', (_req, res, next) => {
  const key = getRuntimeFirebaseApiKey();
  if (!key) {
    next();
    return;
  }
  const swCandidates = [
    path.resolve(process.cwd(), 'dist', 'firebase-messaging-sw.js'),
    path.resolve(process.cwd(), 'public', 'firebase-messaging-sw.js'),
  ];
  const swFile = swCandidates.find((p) => fs.existsSync(p));
  if (!swFile) {
    next();
    return;
  }
  const raw = fs.readFileSync(swFile, 'utf8');
  const patched = raw.replace(
    /apiKey:\s*['"][^'"]*['"]/,
    `apiKey: ${JSON.stringify(key)}`
  );
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.status(200).send(patched);
});

// Bloqueia indexação no Google e buscadores em qualquer link de publish/preview/staging
// (ex.: *.run.app, ais-pre-*, ais-dev-*, *.ai.studio) e nas rotas privadas.
// Também retorna 404 imediato para /adm, /admin e /painel como se nada existisse.
app.use((req, res, next) => {
  if (!isOfficialPublicDomainRequest(req)) {
    res.setHeader('X-Robots-Tag', PRIVATE_PUBLISH_ROBOTS_CONTENT);
  } else if (isNoIndexPrivatePath(req.path)) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    !req.path.startsWith('/api/') &&
    isBlockedLegacyAdmPath(req.path, req.query?.app)
  ) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(404).send(req.method === 'HEAD' ? '' : NOT_FOUND_HTML);
    return;
  }
  next();
});

app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (!isOfficialPublicDomainRequest(req)) {
    res.setHeader('X-Robots-Tag', PRIVATE_PUBLISH_ROBOTS_CONTENT);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send('User-agent: *\nDisallow: /\n');
    return;
  }
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res
    .status(200)
    .send(
      'User-agent: *\nDisallow: /adm\nDisallow: /adm/\nDisallow: /admin\nDisallow: /admin/\nDisallow: /painel\nDisallow: /painel/\nDisallow: /entregador\nDisallow: /entregador/\n\nSitemap: https://btmfood.com.br/sitemap.xml\n'
    );
});

app.get('/sitemap.xml', (req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  if (!isOfficialPublicDomainRequest(req)) {
    res.setHeader('X-Robots-Tag', PRIVATE_PUBLISH_ROBOTS_CONTENT);
    res.setHeader('Cache-Control', 'no-store');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=3600');
  }
  res.status(200).send(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      '  <url>\n' +
      '    <loc>https://btmfood.com.br/cliente</loc>\n' +
      '    <changefreq>daily</changefreq>\n' +
      '    <priority>1.0</priority>\n' +
      '  </url>\n' +
      '  <url>\n' +
      '    <loc>https://btmfood.com.br/loja</loc>\n' +
      '    <changefreq>weekly</changefreq>\n' +
      '    <priority>0.8</priority>\n' +
      '  </url>\n' +
      '</urlset>\n'
  );
});

app.use(express.json({ limit: '16mb' }));

// Real-time sync hub (Server-Sent Events): notifies all 4 separated BTM apps
// instantly when any order, status, store, driver, or ADM record changes.
const realtimeClients = new Set<express.Response>();

function broadcastRealtimeSync(topicPath: string) {
  if (realtimeClients.size === 0) return;
  const payload = `event: sync\ndata: ${JSON.stringify({
    path: topicPath,
    ts: Date.now(),
  })}\n\n`;
  for (const clientRes of realtimeClients) {
    try {
      clientRes.write(payload);
    } catch {
      realtimeClients.delete(clientRes);
    }
  }
}

app.get('/api/realtime/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();
  res.write(`event: connected\ndata: ${JSON.stringify({ ts: Date.now() })}\n\n`);

  realtimeClients.add(res);
  const keepAlive = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(keepAlive);
      realtimeClients.delete(res);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(keepAlive);
    realtimeClients.delete(res);
  });
});

// Disable HTTP caching on API responses and broadcast instant sync on writes
app.use('/api', (req, res, next) => {
  if (req.path !== '/realtime/events') {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
    const reqPath = req.path || '';
    res.on('finish', () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        broadcastRealtimeSync(reqPath);
      }
    });
  }
  next();
});

// Global maintenance mode guard (persisted in PostgreSQL configuracoes for all devices)
app.use('/api', async (req, res, next) => {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    next();
    return;
  }
  const urlPath = req.path || '';
  if (urlPath === '/auth/logout' || urlPath === '/auth/adm-first-setup') {
    next();
    return;
  }
  const inMaintenance = await getMaintenanceMode();
  if (!inMaintenance) {
    next();
    return;
  }
  const session = readPortalSessionFromRequest(req);
  if (session?.portal === 'ADM') {
    next();
    return;
  }
  const bodyPortal = String((req.body as Record<string, unknown> | undefined)?.portal ?? '')
    .trim()
    .toUpperCase();
  if (
    bodyPortal === 'ADM' &&
    (urlPath === '/auth/portal-login' ||
      urlPath === '/auth/password-recovery/request' ||
      urlPath === '/auth/password-recovery/confirm')
  ) {
    next();
    return;
  }
  res.status(503).json({
    error: 'BTMFOOD em manutenção, voltamos já!',
    maintenanceMode: true,
  });
});

app.get('/api/maintenance-status', async (_req, res) => {
  const maintenanceMode = await getMaintenanceMode();
  res.json({
    maintenanceMode,
    message: 'BTMFOOD em manutenção, voltamos já!',
  });
});

// Consulta pública de CEP com validação estrita de 8 dígitos e cache em memória (ViaCEP + fallback BrasilAPI + geocodificação real)
interface CachedCepEntry {
  data: {
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    uf: string;
    complemento: string;
    enderecoFormatado: string;
    lat: number | null;
    lng: number | null;
  };
  expiresAt: number;
}
const CEP_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CEP_CACHE_MAX_ENTRIES = 2000;
const serverCepCache = new Map<string, CachedCepEntry>();

function formatServerCepAddress(parts: {
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
}): string {
  const segs: string[] = [];
  if (parts.logradouro) segs.push(parts.logradouro);
  if (parts.bairro) segs.push(parts.bairro);
  if (parts.cidade) segs.push(parts.uf ? `${parts.cidade}/${parts.uf}` : parts.cidade);
  if (parts.cep) segs.push(`CEP ${parts.cep}`);
  return segs.join(' - ');
}

const publicEndpointRateBucket = new Map<string, { count: number; resetAt: number }>();
function checkPublicRateLimit(
  req: express.Request,
  res: express.Response,
  scope: string,
  maxPerMin: number
): boolean {
  const ip =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0].trim()
      : req.ip || 'unknown') || 'unknown';
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const bucket = publicEndpointRateBucket.get(key);
  if (bucket && bucket.resetAt > now) {
    if (bucket.count >= maxPerMin) {
      res.status(429).json({
        error: 'Muitas solicitações em pouco tempo. Aguarde alguns instantes.',
      });
      return false;
    }
    bucket.count += 1;
  } else {
    if (publicEndpointRateBucket.size > 4000) {
      publicEndpointRateBucket.clear();
    }
    publicEndpointRateBucket.set(key, { count: 1, resetAt: now + 60_000 });
  }
  return true;
}

app.get('/api/cep/:cep', async (req, res) => {
  if (!checkPublicRateLimit(req, res, 'cep', 120)) return;
  const digits = String(req.params.cep || '').replace(/\D/g, '');
  if (!/^\d{8}$/.test(digits)) {
    res.status(400).json({ error: 'CEP inválido. Informe 8 dígitos.' });
    return;
  }

  const now = Date.now();
  const cached = serverCepCache.get(digits);
  if (cached && cached.expiresAt > now) {
    res.json(cached.data);
    return;
  }

  const formattedCep = `${digits.slice(0, 5)}-${digits.slice(5)}`;
  const saveAndSend = (payload: CachedCepEntry['data']) => {
    if (!serverCepCache.has(digits) && serverCepCache.size >= CEP_CACHE_MAX_ENTRIES) {
      const oldest = serverCepCache.keys().next().value;
      if (oldest) serverCepCache.delete(oldest);
    }
    serverCepCache.set(digits, { data: payload, expiresAt: now + CEP_CACHE_TTL_MS });
    res.json(payload);
  };

  let resolved: {
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    uf: string;
    complemento: string;
    lat?: number | null;
    lng?: number | null;
  } | null = null;

  // 1. ViaCEP (host fixo HTTPS)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const viaRes = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    }).finally(() => clearTimeout(timer));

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
        res.status(404).json({ error: 'CEP não encontrado.' });
        return;
      }
      if (data?.localidade || data?.logradouro) {
        resolved = {
          cep: String(data.cep || formattedCep).trim(),
          logradouro: String(data.logradouro || '').trim(),
          bairro: String(data.bairro || '').trim(),
          cidade: String(data.localidade || '').trim(),
          uf: String(data.uf || '').trim().toUpperCase(),
          complemento: String(data.complemento || '').trim(),
        };
      }
    }
  } catch {
    // Tenta fallback BrasilAPI
  }

  // 2. Fallback BrasilAPI v2 (retorna coordenadas quando disponíveis)
  if (!resolved) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const brRes = await fetch(`https://brasilapi.com.br/api/cep/v2/${digits}`, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      }).finally(() => clearTimeout(timer));

      if (brRes.ok) {
        const data = (await brRes.json()) as {
          cep?: string;
          street?: string;
          neighborhood?: string;
          city?: string;
          state?: string;
          location?: {
            coordinates?: {
              latitude?: string | number;
              longitude?: string | number;
            };
          };
        };
        if (data?.city || data?.street) {
          const latNum = Number(data.location?.coordinates?.latitude);
          const lngNum = Number(data.location?.coordinates?.longitude);
          resolved = {
            cep: formattedCep,
            logradouro: String(data.street || '').trim(),
            bairro: String(data.neighborhood || '').trim(),
            cidade: String(data.city || '').trim(),
            uf: String(data.state || '').trim().toUpperCase(),
            complemento: '',
            lat: Number.isFinite(latNum) && latNum !== 0 ? latNum : null,
            lng: Number.isFinite(lngNum) && lngNum !== 0 ? lngNum : null,
          };
        }
      }
    } catch {
      // ignore
    }
  }

  if (!resolved) {
    res.status(404).json({ error: 'CEP não encontrado.' });
    return;
  }

  let lat = resolved.lat ?? null;
  let lng = resolved.lng ?? null;

  // Geocodifica o CEP + rua/bairro/cidade no servidor (Google Maps API -> fallback Nominatim)
  const geocoded = await geocodeBrazilianAddressServer({
    endereco: resolved.logradouro,
    bairro: resolved.bairro,
    cidade: resolved.cidade,
    estado: resolved.uf,
    cep: resolved.cep,
  });
  if (geocoded) {
    lat = geocoded.lat;
    lng = geocoded.lng;
  }

  saveAndSend({
    cep: resolved.cep,
    logradouro: resolved.logradouro,
    bairro: resolved.bairro,
    cidade: resolved.cidade,
    uf: resolved.uf,
    complemento: resolved.complemento,
    enderecoFormatado: formatServerCepAddress({
      logradouro: resolved.logradouro,
      bairro: resolved.bairro,
      cidade: resolved.cidade,
      uf: resolved.uf,
      cep: resolved.cep,
    }),
    lat,
    lng,
  });
});

// Geocodificação de endereço brasileiro (usada para refinar o alfinete no mapa ao informar rua e número)
app.get('/api/geocode', async (req, res) => {
  if (!checkPublicRateLimit(req, res, 'geocode', 120)) return;
  const endereco = String(req.query.endereco ?? '').trim().slice(0, 180);
  const bairro = String(req.query.bairro ?? '').trim().slice(0, 100);
  const cidade = String(req.query.cidade ?? '').trim().slice(0, 100);
  const estado = String(req.query.estado ?? '').trim().toUpperCase().slice(0, 2);
  const cep = String(req.query.cep ?? '').replace(/\D/g, '').slice(0, 8);

  if (!endereco && !cidade && cep.length !== 8) {
    res.status(400).json({ error: 'Informe um endereço, cidade ou CEP válido.' });
    return;
  }

  const point = await geocodeBrazilianAddressServer({
    endereco,
    bairro,
    cidade,
    estado,
    cep,
  });

  if (!point) {
    res.status(404).json({ error: 'Localização exata não encontrada para este endereço.' });
    return;
  }

  res.json({
    lat: point.lat,
    lng: point.lng,
    source: point.source,
    formattedAddress: point.formattedAddress ?? null,
  });
});

// Cálculo de distância real pela rota rodoviária (Google Maps Platform Routes API computeRouteMatrix + fallback OSRM)
app.post('/api/rotas/distancias', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  if (!checkPublicRateLimit(req, res, 'rotas', 120)) return;
  try {
    const rawOrigin = req.body?.origin;
    const rawDestinations = req.body?.destinations;

    if (
      !rawOrigin ||
      !isValidServerRouteCoord(rawOrigin.lat, rawOrigin.lng)
    ) {
      res.status(400).json({ error: 'Coordenadas de origem (cliente) inválidas.' });
      return;
    }
    if (!Array.isArray(rawDestinations) || rawDestinations.length === 0) {
      res.status(400).json({ error: 'Informe ao menos uma loja de destino.' });
      return;
    }

    const sanitizedDestinations = rawDestinations
      .slice(0, 100)
      .map((item: { id?: unknown; lat?: unknown; lng?: unknown }) => ({
        id: Number(item?.id),
        lat: Number(item?.lat),
        lng: Number(item?.lng),
      }))
      .filter((d) => Number.isFinite(d.id));

    const matrix = await computeRouteDistancesMatrixServer(
      { lat: Number(rawOrigin.lat), lng: Number(rawOrigin.lng) },
      sanitizedDestinations
    );

    res.json(matrix);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Não foi possível calcular as rotas rodoviárias.';
    res.status(500).json({ error: message });
  }
});

// Rota exata (desenho + distância) para frete e navegação do pedido aceito seguirem o mesmo caminho
app.post('/api/rotas/rota', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  if (!checkPublicRateLimit(req, res, 'rotas', 120)) return;
  try {
    const rawOrigin = req.body?.origin;
    const rawDestination = req.body?.destination;
    if (
      !rawOrigin ||
      !isValidServerRouteCoord(rawOrigin.lat, rawOrigin.lng) ||
      !rawDestination ||
      !isValidServerRouteCoord(rawDestination.lat, rawDestination.lng)
    ) {
      res.status(400).json({ error: 'Coordenadas de origem/destino inválidas.' });
      return;
    }

    const exact = await computeExactDeliveryRouteServer(
      { lat: Number(rawOrigin.lat), lng: Number(rawOrigin.lng) },
      { lat: Number(rawDestination.lat), lng: Number(rawDestination.lng) }
    );
    if (!exact) {
      res.status(404).json({ error: 'Não foi possível calcular a rota rodoviária.' });
      return;
    }
    res.json(exact);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Não foi possível calcular a rota rodoviária.';
    res.status(500).json({ error: message });
  }
});

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = Array.isArray(protoHeader)
    ? protoHeader[0]
    : typeof protoHeader === 'string' && protoHeader
    ? protoHeader.split(',')[0].trim()
    : req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`;
  const hostStr = Array.isArray(host) ? host[0] : host;
  return `${proto}://${hostStr}`.replace(/\/+$/, '');
}

function getAdmActorName(req: AuthRequest): string {
  return String(
    req.customSession?.nome || req.dbUser?.nome || 'Gilberto Macedo'
  ).trim();
}

function isAdmPortalSession(req: AuthRequest): boolean {
  const s = req.customSession;
  if (!s || s.portal !== 'ADM') return false;
  return Boolean(
    s.isAdmin === true ||
      (s.isSocio === true && Boolean(s.cidadeTravada)) ||
      (Array.isArray(s.permissoes) && s.permissoes.length > 0)
  );
}

function assertAdmPortalSession(req: AuthRequest, res: express.Response): boolean {
  if (!isAdmPortalSession(req)) {
    res.status(403).json({
      error: 'Acesso negado. Esta conta não é administradora.',
    });
    return false;
  }
  return true;
}

function isMainAdmSession(req: AuthRequest): boolean {
  if (!req.customSession) return false;
  if (req.customSession.portal !== 'ADM') return false;
  if (req.customSession.isSocio) return false;
  return Boolean(req.customSession.isAdmin);
}

function assertMainAdmOnly(req: AuthRequest, res: express.Response): boolean {
  if (req.customSession?.isSocio) {
    res.status(403).json({
      error: `Você só tem permissão para ${
        req.customSession.cidadeTravada || 'sua cidade'
      }`,
    });
    return false;
  }
  if (!isMainAdmSession(req)) {
    res.status(403).json({
      error: 'Acesso negado. Esta conta não é administradora.',
    });
    return false;
  }
  return true;
}

async function assertMaintenanceAuthorized(
  req: AuthRequest,
  res: express.Response
): Promise<boolean> {
  const session = req.customSession;
  if (!session || session.portal !== 'ADM' || session.isSocio) {
    res.status(403).json({
      error:
        'Acesso negado. Apenas ADM, dono ou colaborador autorizado pode alterar o modo manutenção.',
    });
    return false;
  }

  if (session.targetId && Number.isInteger(session.targetId)) {
    const [colab] = await db
      .select({ id: colaboradores.id, ativo: colaboradores.ativo })
      .from(colaboradores)
      .where(eq(colaboradores.id, session.targetId))
      .limit(1);
    if (colab && colab.ativo) {
      return true;
    }
  }

  if (session.isAdmin) {
    const [admEmailCfg] = await db
      .select({ valor: configuracoes.valor })
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1);
    const masterEmail = String(admEmailCfg?.valor || OWNER_BYPASS_EMAIL)
      .trim()
      .toLowerCase();
    const sessionEmail = String(session.email || '')
      .trim()
      .toLowerCase();
    if (sessionEmail && sessionEmail === masterEmail) {
      return true;
    }
  }

  res.status(403).json({
    error:
      'Acesso negado. Apenas ADM, dono ou colaborador autorizado pode alterar o modo manutenção.',
  });
  return false;
}

function assertSocioEntityCity(
  req: AuthRequest,
  res: express.Response,
  entityCity: string | null | undefined,
  entityAddress?: string | null
): boolean {
  if (!req.customSession?.isSocio) return true;
  const allowedCity = String(req.customSession.cidadeTravada ?? '').trim();
  if (!allowedCity || !cityMatchesTarget(entityCity, entityAddress, allowedCity)) {
    res.status(403).json({
      error: `Você só tem permissão para ${allowedCity || 'sua cidade'}`,
    });
    return false;
  }
  return true;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ALLOWED_OTP_CORS_ORIGINS = new Set([
  'https://btmfood.com.br',
  'https://www.btmfood.com.br',
  'capacitor://localhost',
  'https://localhost',
  'http://localhost',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

function isTrustedOtpOrigin(origin: string, req: express.Request): boolean {
  const cleanOrigin = origin.trim();
  if (!cleanOrigin) return true;
  if (ALLOWED_OTP_CORS_ORIGINS.has(cleanOrigin)) return true;

  let parsed: URL;
  try {
    parsed = new URL(cleanOrigin);
  } catch {
    return false;
  }

  const originHost = parsed.host.toLowerCase();
  const originHostname = parsed.hostname.toLowerCase();

  // Permite mesma origem (incluindo proxies com x-forwarded-host separado por vírgula)
  const rawForwardedHost = req.headers['x-forwarded-host'];
  const rawHost = req.headers.host;
  const candidateHosts = [
    ...(Array.isArray(rawForwardedHost)
      ? rawForwardedHost
      : typeof rawForwardedHost === 'string'
      ? rawForwardedHost.split(',')
      : []),
    ...(Array.isArray(rawHost)
      ? rawHost
      : typeof rawHost === 'string'
      ? rawHost.split(',')
      : []),
  ]
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);

  if (
    candidateHosts.some(
      (h) => h === originHost || h.replace(/:\d+$/, '') === originHostname
    )
  ) {
    return true;
  }

  // Permite APP_URL configurada no Cloud Run publicado
  const configuredAppUrl = String(process.env.APP_URL ?? '').trim();
  if (configuredAppUrl) {
    try {
      if (new URL(configuredAppUrl).origin.toLowerCase() === parsed.origin.toLowerCase()) {
        return true;
      }
    } catch {
      // ignora APP_URL inválida
    }
  }

  // Permite origens HTTPS oficiais do BTMFood / AI Studio / Cloud Run / Firebase Hosting / GitHub Pages / Capacitor
  if (parsed.protocol === 'capacitor:' && originHostname === 'localhost') {
    return true;
  }
  if (parsed.protocol === 'https:') {
    if (
      originHostname === 'localhost' ||
      originHostname === 'btmfood.com.br' ||
      originHostname.endsWith('.btmfood.com.br') ||
      originHostname.endsWith('.github.io') ||
      originHostname.endsWith('.run.app') ||
      originHostname.endsWith('.ai.studio') ||
      originHostname.endsWith('.web.app') ||
      originHostname.endsWith('.firebaseapp.com')
    ) {
      return true;
    }
  }

  return false;
}

function isSameOriginRequest(req: express.Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true;
  return isTrustedOtpOrigin(origin, req);
}

const applyEmailOtpCors: express.RequestHandler = (req, res, next) => {
  const origin = req.headers.origin;
  if (origin && isTrustedOtpOrigin(origin, req)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, X-Requested-With, X-Btm-Portal, X-Meli-Session-Id'
    );
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// VOZ DE PERSONAGEM ZÉ COMEIA (EXCLUSIVA DO GPS DO ENTREGADOR BTM)
app.get('/api/driver-gps/ze-comeia-voice/:event', async (req, res) => {
  const rawEvent = String(req.params.event || '').trim();
  if (!isValidZeComeiaEvent(rawEvent)) {
    res.status(400).json({ error: 'Evento de voz do Zé Comeia inválido.' });
    return;
  }
  try {
    const wavBuffer = await getZeComeiaVoiceWav(rawEvent);
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
    res.setHeader('Content-Length', String(wavBuffer.length));
    res.status(200).send(wavBuffer);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Não foi possível gerar a voz do Zé Comeia agora.';
    res.status(502).json({ error: message });
  }
});

// CATÁLOGO PÚBLICO SOMENTE LEITURA (estilo iFood: cliente vê lojas e promoções sem login, sem expor dados privados)
app.get('/api/public/catalog', async (_req, res) => {
  try {
    const data = await getPublicCatalogBootstrapData();
    res.json(data);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao carregar catálogo público do BTMFood.';
    res.status(500).json({ error: message });
  }
});

// NOTIFICAÇÕES PUSH PWA (FCM + Web Push VAPID)
app.get('/api/push/config', async (_req, res) => {
  try {
    const cfg = await getPublicPushConfig();
    res.json(cfg);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao carregar configuração de push.';
    res.status(500).json({ error: message });
  }
});

function isForeignScopedPushDeviceId(
  deviceId: string,
  session: ReturnType<typeof readPortalSessionFromRequest>
): boolean {
  const lower = deviceId.trim().toLowerCase();
  if (!lower) return false;
  if (session?.portal === 'ADM') return false;
  if (lower.startsWith('cliente:')) {
    const target = lower.slice('cliente:'.length);
    return !(session?.portal === 'CLIENTE' && String(session.targetId ?? '') === target);
  }
  if (lower.startsWith('entregador:') || lower.startsWith('driver:')) {
    const rest = lower.startsWith('entregador:')
      ? lower.slice('entregador:'.length)
      : lower.slice('driver:'.length).split(':')[0] || '';
    if (rest === 'anon') return false;
    return !(session?.portal === 'ENTREGADOR' && String(session.targetId ?? '') === rest);
  }
  return false;
}

app.post('/api/push/subscribe', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  if (!checkPublicRateLimit(req, res, 'push-sub', 60)) return;
  try {
    const session = readPortalSessionFromRequest(req);
    const clienteId =
      session?.portal === 'CLIENTE' && session.targetId ? Number(session.targetId) : null;
    const bodyPortalRaw =
      typeof req.body?.portal === 'string'
        ? req.body.portal.trim().toUpperCase()
        : '';
    // Somente sessões autenticadas de ENTREGADOR ou ADM podem vincular um entregadorId a alertas de corrida
    if (
      (bodyPortalRaw === 'ENTREGADOR' || req.body?.entregadorId) &&
      session?.portal !== 'ENTREGADOR' &&
      session?.portal !== 'ADM'
    ) {
      res.status(403).json({
        error: 'Autenticação de entregador obrigatória para registrar notificações de corridas.',
      });
      return;
    }
    const resolvedPortal: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM' =
      session?.portal === 'ENTREGADOR'
        ? 'ENTREGADOR'
        : session?.portal === 'LOJA'
        ? 'LOJA'
        : session?.portal === 'ADM'
        ? bodyPortalRaw === 'ENTREGADOR'
          ? 'ENTREGADOR'
          : 'ADM'
        : 'CLIENTE';
    const bodyEntregadorId = Number(req.body?.entregadorId);
    const entregadorId =
      session?.portal === 'ENTREGADOR' && session.targetId
        ? Number(session.targetId)
        : session?.portal === 'ADM' &&
          Number.isInteger(bodyEntregadorId) &&
          bodyEntregadorId > 0
        ? bodyEntregadorId
        : null;
    const { deviceId, fcmToken, webPushSubscription, enabled } = req.body ?? {};
    const rawDeviceId = typeof deviceId === 'string' ? deviceId.trim().slice(0, 180) : '';
    if (rawDeviceId && isForeignScopedPushDeviceId(rawDeviceId, session)) {
      res.status(403).json({
        error: 'Dispositivo vinculado a outra conta não autorizado.',
      });
      return;
    }
    const resolvedDeviceId =
      rawDeviceId
        ? rawDeviceId
        : typeof webPushSubscription?.endpoint === 'string'
        ? `ep:${webPushSubscription.endpoint.slice(-48)}`
        : typeof fcmToken === 'string' && fcmToken.trim()
        ? `fcm:${fcmToken.trim().slice(-48)}`
        : entregadorId
        ? `entregador:${entregadorId}`
        : clienteId
        ? `cliente:${clienteId}`
        : '';

    if (!resolvedDeviceId) {
      res.status(400).json({ error: 'Dispositivo inválido para ativar notificações.' });
      return;
    }

    const saved = await upsertPushSubscription({
      deviceId: resolvedDeviceId,
      portal: resolvedPortal,
      clienteId,
      entregadorId,
      enabled: typeof enabled === 'boolean' ? enabled : true,
      fcmToken: typeof fcmToken === 'string' ? fcmToken : undefined,
      webPushSubscription:
        webPushSubscription && typeof webPushSubscription === 'object'
          ? webPushSubscription
          : undefined,
      userAgent: String(req.headers['user-agent'] ?? ''),
    });

    res.json({
      ok: true,
      portal: saved.portal,
      enabled: saved.enabled,
      hasFcm: Boolean(saved.fcmToken),
      hasWebPush: Boolean(saved.webPushSubscription?.endpoint),
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao registrar notificações push.';
    res.status(400).json({ error: message });
  }
});

app.post('/api/push/notify-driver-order', requireAuth, async (req: AuthRequest, res) => {
  try {
    const portal = req.customSession?.portal;
    if (portal !== 'LOJA' && portal !== 'ADM' && portal !== 'ENTREGADOR') {
      res.status(403).json({ error: 'Sem permissão para disparar alerta de entrega.' });
      return;
    }
    const pedidoId = Number(req.body?.pedidoId);
    if (!Number.isInteger(pedidoId) || pedidoId <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const lojaId = Number(req.body?.lojaId) || null;
    const lojaNome =
      typeof req.body?.lojaNome === 'string' ? req.body.lojaNome.trim().slice(0, 120) : null;
    const bairro =
      typeof req.body?.bairro === 'string' ? req.body.bairro.trim().slice(0, 120) : null;
    const rawEntregadorId = Number(req.body?.entregadorId);
    const targetDriverId =
      portal === 'ENTREGADOR' && req.customSession?.targetId
        ? Number(req.customSession.targetId)
        : Number.isInteger(rawEntregadorId) && rawEntregadorId > 0
        ? rawEntregadorId
        : null;

    const result = await notifyEntregadoresNovoPedido({
      id: pedidoId,
      lojaId,
      lojaNome,
      bairro,
      entregadorId: targetDriverId,
    });
    res.json({ ok: true, ...result });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao enviar alerta ao entregador.';
    res.status(500).json({ error: message });
  }
});

app.get('/api/push/preference', async (req, res) => {
  if (!checkPublicRateLimit(req, res, 'push-pref', 120)) return;
  try {
    const session = readPortalSessionFromRequest(req);
    const clienteId =
      session?.portal === 'CLIENTE' && session.targetId ? Number(session.targetId) : null;
    const deviceId =
      typeof req.query?.deviceId === 'string' ? req.query.deviceId.trim().slice(0, 180) : '';
    if (deviceId && isForeignScopedPushDeviceId(deviceId, session)) {
      res.status(403).json({ error: 'Sem permissão para consultar este dispositivo.' });
      return;
    }
    const pref = await getPushPreference({ deviceId, clienteId });
    res.json(pref);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar preferência de push.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/push/preference', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  if (!checkPublicRateLimit(req, res, 'push-pref-w', 60)) return;
  try {
    const session = readPortalSessionFromRequest(req);
    const clienteId =
      session?.portal === 'CLIENTE' && session.targetId ? Number(session.targetId) : null;
    const deviceId =
      typeof req.body?.deviceId === 'string' ? req.body.deviceId.trim().slice(0, 180) : '';
    const enabled = Boolean(req.body?.enabled);

    if (deviceId && isForeignScopedPushDeviceId(deviceId, session)) {
      res.status(403).json({ error: 'Sem permissão para alterar este dispositivo.' });
      return;
    }

    if (!deviceId && !clienteId) {
      res.status(400).json({ error: 'Identificador do dispositivo ou conta obrigatório.' });
      return;
    }

    const result = await setPushPreference({ deviceId, clienteId, enabled });
    res.json({ ok: true, ...result });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao salvar preferência de notificações.';
    res.status(400).json({ error: message });
  }
});

// AUTH & CONFIRMAÇÃO DE EMAIL — sempre consulta o perfil real no PostgreSQL pelo ID
app.get('/api/auth/status', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.customSession) {
      clearPortalSessionCookie(req, res);
      res.status(401).json({
        error: 'Sessão inválida. Faça login novamente.',
        code: 'SESSION_EXPIRED',
      });
      return;
    }

    let dbSession = await resolveAuthoritativePortalSessionFromDb(req.customSession);
    if (
      !dbSession &&
      req.user?.uid &&
      !String(req.user.uid).startsWith('portal:') &&
      req.customSession.email
    ) {
      dbSession = await resolvePortalSessionByFirebaseEmail({
        email: req.customSession.email,
        portal: req.customSession.portal,
        displayName: req.customSession.nome,
      });
    }
    if (!dbSession) {
      clearPortalSessionCookie(req, res);
      res.status(401).json({
        error: 'Conta não encontrada ou sessão expirada. Entre novamente.',
        code: 'SESSION_EXPIRED',
      });
      return;
    }

    let emailVerificado = Boolean(
      dbSession.emailVerificado || (dbSession.portal === 'ADM' && dbSession.isAdmin)
    );
    if (!emailVerificado) {
      const dbVerified = await isPortalEmailVerifiedInDb(
        dbSession.portal,
        dbSession.targetId,
        dbSession.email
      );
      if (dbVerified) {
        emailVerificado = true;
      }
    }

    const updatedSession = {
      ...dbSession,
      emailVerificado,
    };
    const token = setPortalSessionCookie(req, res, updatedSession);
    res.json({
      uid: `portal:${updatedSession.portal}:${updatedSession.targetId ?? updatedSession.email}`,
      email: updatedSession.email,
      emailVerificado,
      portal: updatedSession.portal,
      smtpConfigured: isSmtpConfigured(),
      token,
      customSession: updatedSession,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar status de verificação.';
    res.status(500).json({ error: message });
  }
});

app.get('/api/auth/confirm-email', async (req, res) => {
  const token = String(req.query.token ?? '').trim();
  if (!token) {
    res.status(400).send(
      `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><title>BTMFood - Link inválido</title></head><body style="font-family:Arial,sans-serif;background:#FFF6EE;padding:32px;text-align:center;"><div style="max-width:440px;margin:0 auto;background:#fff;padding:28px;border-radius:16px;border:1px solid #FFD6BA;"><h2 style="color:#FF6A00;margin:0 0 8px;">Link inválido</h2><p style="color:#444;font-size:14px;">Solicite um novo e-mail de confirmação pelo aplicativo BTMFood.</p><a href="/" style="display:inline-block;margin-top:14px;background:#FF6A00;color:#fff;text-decoration:none;font-weight:bold;padding:10px 20px;border-radius:10px;">Voltar para o BTMFood</a></div></body></html>`
    );
    return;
  }
  try {
    const result = await confirmEmailByToken(token);
    res.status(200).send(
      `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>E-mail confirmado - BTMFood</title></head><body style="font-family:Arial,sans-serif;background:#FFF6EE;padding:32px;text-align:center;"><div style="max-width:460px;margin:24px auto;background:#fff;padding:32px;border-radius:20px;border:1px solid #FFD6BA;"><div style="width:56px;height:56px;border-radius:14px;background:#10B981;color:#fff;font-size:28px;line-height:56px;margin:0 auto 14px;">&#10003;</div><h2 style="color:#111;margin:0 0 8px;">E-mail confirmado com sucesso!</h2><p style="color:#555;font-size:14px;line-height:1.5;">O endereço <strong>${escapeHtml(
        result.email
      )}</strong> foi confirmado no BTMFood. Seu acesso já está liberado — volte ao aplicativo para entrar.</p><a href="/" style="display:inline-block;margin-top:18px;background:#FF6A00;color:#fff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:12px;font-size:14px;">VOLTAR AO BTMFOOD</a></div></body></html>`
    );
  } catch (error: unknown) {
    const msg =
      error instanceof Error
        ? error.message
        : 'Link inválido ou expirado. Clique em REENVIAR E-MAIL DE CONFIRMAÇÃO no app.';
    res.status(400).send(
      `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>BTMFood - Confirmação</title></head><body style="font-family:Arial,sans-serif;background:#FFF6EE;padding:32px;text-align:center;"><div style="max-width:460px;margin:24px auto;background:#fff;padding:32px;border-radius:20px;border:1px solid #FFD6BA;"><h2 style="color:#DC2626;margin:0 0 8px;">Não foi possível confirmar</h2><p style="color:#555;font-size:14px;line-height:1.5;">${escapeHtml(
        msg
      )}</p><a href="/" style="display:inline-block;margin-top:18px;background:#FF6A00;color:#fff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:12px;font-size:14px;">Voltar para o BTMFood</a></div></body></html>`
    );
  }
});

app.post('/api/auth/portal-signup', async (req, res) => {
  try {
    if (String(req.body?.portal ?? '').trim().toUpperCase() === 'ADM') {
      res.status(403).json({
        error: 'Acesso negado. Não é permitido criar conta de ADM pelo login.',
      });
      return;
    }
    const result = await portalSignup({
      ...(req.body ?? {}),
      baseUrl: getBaseUrl(req),
    });
    const token = result.session
      ? setPortalSessionCookie(req, res, result.session)
      : undefined;
    res.status(201).json({ ...result, ...(token ? { token } : {}) });
  } catch (error: unknown) {
    const code = error instanceof ValidationError ? error.code : undefined;
    const status =
      error instanceof ValidationError
        ? code === 'CPF_ALREADY_EXISTS' || code === 'EMAIL_ALREADY_EXISTS'
          ? 409
          : 400
        : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao criar cadastro no BTMFood.';
    res.status(status).json({ error: message, ...(code ? { code } : {}) });
  }
});

app.post('/api/auth/cliente-cpf-check', async (req, res) => {
  try {
    const { cpf } = req.body ?? {};
    const result = await checkClienteCpfExists(String(cpf ?? ''));
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao verificar CPF.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/auth/cliente-verify-whatsapp', async (_req, res) => {
  res.status(410).json({
    error:
      'A verificação por WhatsApp foi desativada no app Cliente. Use a verificação por e-mail com código de 6 números.',
  });
});

app.post('/api/auth/cliente-reset-password-whatsapp', async (_req, res) => {
  res.status(410).json({
    error:
      'A recuperação por WhatsApp foi desativada no app Cliente. Use a recuperação de senha por e-mail.',
  });
});

const handleSendEmailOtpRoute = async (
  req: express.Request,
  res: express.Response
) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const purpose = normalizeOtpPurpose(req.body?.purpose);
    if (purpose === 'EMAIL_CHANGE') {
      res.status(400).json({
        ok: false,
        sent: false,
        error: 'Use o fluxo oficial de alteração de e-mail para solicitar este código.',
      });
      return;
    }
    const portalLabel = String(req.body?.portalLabel ?? '')
      .trim()
      .slice(0, 40);
    const forwardedFor = req.headers['x-forwarded-for'];
    const clientIp =
      (Array.isArray(forwardedFor)
        ? forwardedFor[0]
        : String(forwardedFor ?? '')
      )
        .split(',')[0]
        ?.trim() ||
      req.ip ||
      '';

    const result = await requestClienteEmailOtp({
      email,
      purpose,
      portalLabel: portalLabel || undefined,
      clientIp,
    });
    res.status(result.status).json(result);
  } catch (error: unknown) {
    console.error('[Email OTP Send Route Error]', error);
    res.status(500).json({
      ok: false,
      sent: false,
      error: 'Não foi possível enviar agora, tente novamente',
    });
  }
};

const handleVerifyEmailOtpRoute = async (
  req: express.Request,
  res: express.Response
) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const purpose = normalizeOtpPurpose(req.body?.purpose);
    const code = String(req.body?.code ?? '');
    const challengeToken = String(req.body?.challengeToken ?? '').trim() || undefined;

    const result = await verifyClienteEmailOtp({
      email,
      purpose,
      code,
      challengeToken,
    });

    if (result.ok && purpose === 'CLIENTE_LOGIN' && result.email) {
      let targetId: number | null = null;
      let nome = result.email.split('@')[0] || 'Cliente BTMFood';
      try {
        const [cliRow] = await db
          .select({ id: clientes.id, nome: clientes.nome })
          .from(clientes)
          .where(eq(clientes.email, result.email))
          .limit(1);
        if (cliRow) {
          targetId = cliRow.id;
          if (cliRow.nome?.trim()) nome = cliRow.nome.trim();
        }
      } catch {
        // Perfil principal reside no Cloud Firestore; mantém login normalmente
      }

      const session = {
        portal: 'CLIENTE' as const,
        targetId,
        email: result.email,
        nome,
        isAdmin: false,
        emailVerificado: true,
      };
      const token = setPortalSessionCookie(req, res, session);
      res.status(result.status).json({
        ...result,
        session,
        token,
      });
      return;
    }

    res.status(result.status).json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao validar o código de verificação.';
    res.status(500).json({ ok: false, error: message });
  }
};

const handleConsumeEmailOtpRoute = (
  req: express.Request,
  res: express.Response
) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const purpose = normalizeOtpPurpose(req.body?.purpose);
  const verificationToken = String(req.body?.verificationToken ?? '').trim();
  const consumed = consumeClienteVerifiedToken({
    email,
    purpose,
    token: verificationToken,
  });
  if (!consumed.ok) {
    res.status(400).json({ ok: false, error: consumed.error });
    return;
  }
  res.json({ ok: true });
};

app.use('/api/auth/cliente-email-otp', applyEmailOtpCors);
app.use('/api/auth/email-otp', applyEmailOtpCors);
app.use('/api/auth/cliente-reset-email', applyEmailOtpCors);
app.use('/api/auth/cliente-email-change', applyEmailOtpCors);
app.use('/api/auth/portal-resend-otp', applyEmailOtpCors);
app.use('/api/auth/verify-code', applyEmailOtpCors);

app.post('/api/auth/cliente-email-otp/send', handleSendEmailOtpRoute);
app.post('/api/auth/cliente-email-otp/verify', handleVerifyEmailOtpRoute);
app.post('/api/auth/cliente-email-otp/consume-signup', (req, res) => {
  req.body = { ...(req.body ?? {}), purpose: 'SIGNUP' };
  handleConsumeEmailOtpRoute(req, res);
});

app.get('/api/auth/email-otp/health', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ ok: false, error: 'Origem não autorizada.' });
    return;
  }
  const diag = await verifyResendEmailConfig();
  res.status(diag.ok ? 200 : 503).json({
    ...diag,
    adminAuthConfigured: isAdminAuthCredentialConfigured(),
  });
});

app.post('/api/auth/email-otp/send', handleSendEmailOtpRoute);
app.post('/api/auth/email-otp/verify', handleVerifyEmailOtpRoute);
app.post('/api/auth/email-otp/consume', handleConsumeEmailOtpRoute);

const handleResetPasswordWithEmailOtpRoute = async (
  req: express.Request,
  res: express.Response
) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const authEmail = String(req.body?.authEmail ?? '').trim().toLowerCase();
    const portalRaw = String(req.body?.portal ?? 'CLIENTE').trim().toUpperCase();
    const resetToken = String(req.body?.resetToken ?? '').trim();
    const newPassword = String(req.body?.newPassword ?? '');
    const confirmPassword = String(req.body?.confirmPassword ?? '');

    if (portalRaw === 'ADM') {
      res.status(403).json({
        ok: false,
        error:
          'No App ADM a troca de senha é feita somente logado. Funcionário ou Sócio deve solicitar uma senha provisória ao ADM.',
      });
      return;
    }

    if (!newPassword || newPassword !== confirmPassword) {
      res.status(400).json({
        ok: false,
        error: 'A nova senha e a confirmação precisam ser iguais.',
      });
      return;
    }

    const strengthError = validateStrongPassword(newPassword);
    if (strengthError) {
      res.status(400).json({ ok: false, error: strengthError });
      return;
    }

    const verified = verifyClienteVerifiedToken({
      email,
      purpose: 'PASSWORD_RESET',
      token: resetToken,
    });
    if (!verified.ok) {
      res.status(400).json({ ok: false, error: verified.error });
      return;
    }

    // Atualiza a senha no Firebase Authentication via Admin SDK
    let firebaseUpdated = false;
    let adminSdkUnavailable = false;
    let lastAuthErrorCode = '';
    const credentialConfigured = isAdminAuthCredentialConfigured();
    const candidates = Array.from(
      new Set([authEmail, email].filter((v) => v && v.includes('@')))
    );
    const webApiKey = getRuntimeFirebaseApiKey() || firebasePublicApiKey;

    for (const candidate of candidates) {
      try {
        const fbUser = await adminAuth.getUserByEmail(candidate);

        // Impede definir uma nova senha igual à atual usando Identity Toolkit REST API (signInWithPassword)
        if (webApiKey) {
          const checkEmail = String(fbUser.email || candidate).trim().toLowerCase();
          try {
            const signInResp = await fetch(
              `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(webApiKey)}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email: checkEmail,
                  password: newPassword,
                  returnSecureToken: false,
                }),
                signal: AbortSignal.timeout(6000),
              }
            );
            if (signInResp.ok) {
              res.status(400).json({
                ok: false,
                errorCode: 'same-password',
                error: 'A nova senha não pode ser igual à senha atual.',
              });
              return;
            }
            const errBody = (await signInResp.json().catch(() => null)) as {
              error?: { message?: string };
            } | null;
            const idToolkitCode = String(errBody?.error?.message ?? '')
              .trim()
              .split(':')[0];
            const isInvalidCred =
              idToolkitCode === 'INVALID_LOGIN_CREDENTIALS' ||
              idToolkitCode === 'INVALID_PASSWORD' ||
              idToolkitCode === 'WRONG_PASSWORD' ||
              idToolkitCode === 'EMAIL_NOT_FOUND' ||
              idToolkitCode === 'INVALID_EMAIL';
            if (!isInvalidCred) {
              console.warn(
                '[Email OTP Reset Password] Verificação de senha atual retornou erro inesperado; prosseguindo:',
                {
                  portal: portalRaw,
                  status: signInResp.status,
                  errorCode: idToolkitCode || 'unknown',
                }
              );
            }
          } catch (netErr: unknown) {
            console.warn(
              '[Email OTP Reset Password] Falha de rede ao verificar senha atual; prosseguindo:',
              {
                portal: portalRaw,
                errorName: netErr instanceof Error ? netErr.name : 'NETWORK_ERROR',
              }
            );
          }
        } else {
          console.warn(
            '[Email OTP Reset Password] apiKey pública do Firebase ausente; pulando verificação de senha atual.'
          );
        }

        const consumed = consumeClienteVerifiedToken({
          email,
          purpose: 'PASSWORD_RESET',
          token: resetToken,
        });
        if (!consumed.ok) {
          res.status(400).json({ ok: false, error: consumed.error });
          return;
        }

        await adminAuth.updateUser(fbUser.uid, {
          password: newPassword,
          emailVerified: true,
        });
        firebaseUpdated = true;
        break;
      } catch (err: unknown) {
        const errCode =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: unknown }).code ?? '')
            : '';
        const errMsg = err instanceof Error ? err.message : String(err ?? '');
        if (
          errCode === 'auth/user-not-found' ||
          errMsg.includes('no user record')
        ) {
          lastAuthErrorCode = 'auth/user-not-found';
          continue;
        }
        lastAuthErrorCode = errCode || 'admin-sdk-error';
        adminSdkUnavailable = true;
        console.error('[Email OTP Reset Password] Erro Firebase Admin:', {
          portal: portalRaw,
          projectId: adminProjectId,
          credentialConfigured,
          errorCode: lastAuthErrorCode,
        });
      }
    }

    // Sincroniza também no PostgreSQL caso Cloud SQL / DATABASE_URL esteja ativo (sem tocar na coluna telefone)
    let pgUpdated = false;
    if (process.env.DATABASE_URL || process.env.SQL_HOST) {
      try {
        const newHash = hashPasswordScrypt(newPassword);
        if (portalRaw === 'LOJA') {
          const updatedRows = await db
            .update(lojas)
            .set({ senhaHash: newHash, emailVerificado: true })
            .where(eq(lojas.email, email))
            .returning({ id: lojas.id });
          pgUpdated = updatedRows.length > 0;
        } else if (portalRaw === 'ENTREGADOR') {
          const updatedRows = await db
            .update(entregadores)
            .set({ senhaHash: newHash, emailVerificado: true })
            .where(eq(entregadores.email, email))
            .returning({ id: entregadores.id });
          pgUpdated = updatedRows.length > 0;
        } else if (portalRaw === 'CLIENTE') {
          const updatedRows = await db
            .update(clientes)
            .set({ senhaHash: newHash, emailVerificado: true })
            .where(eq(clientes.email, email))
            .returning({ id: clientes.id });
          pgUpdated = updatedRows.length > 0;
        }
      } catch {
        // Ignora caso PostgreSQL não esteja ativo no ambiente
      }
    }

    if (!firebaseUpdated) {
      if (!adminSdkUnavailable && lastAuthErrorCode === 'auth/user-not-found') {
        console.error('[Email OTP Reset Password] Usuário não encontrado no Firebase Auth:', {
          portal: portalRaw,
          projectId: adminProjectId,
          credentialConfigured,
          errorCode: 'auth/user-not-found',
        });
        res.status(404).json({
          ok: false,
          firebaseUpdated: false,
          pgUpdated,
          adminSdkUnavailable: false,
          errorCode: 'auth/user-not-found',
          error: 'Não encontramos uma conta cadastrada com esse e-mail.',
        });
        return;
      }

      if (!lastAuthErrorCode) {
        console.error('[Email OTP Reset Password] Falha sem código específico:', {
          portal: portalRaw,
          projectId: adminProjectId,
          credentialConfigured,
          errorCode: 'admin-sdk-unavailable',
        });
      }

      res.status(503).json({
        ok: false,
        firebaseUpdated: false,
        pgUpdated,
        adminSdkUnavailable: true,
        errorCode: lastAuthErrorCode || 'admin-sdk-unavailable',
        error:
          'Código confirmado, mas não foi possível atualizar a senha automaticamente no servidor agora. Tente novamente mais tarde ou use o envio manual de link de redefinição.',
      });
      return;
    }

    res.json({
      ok: true,
      firebaseUpdated: true,
      pgUpdated,
      adminSdkUnavailable: false,
      message: 'Senha alterada com sucesso!',
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao alterar a senha.';
    res.status(500).json({ ok: false, error: message });
  }
};

app.post('/api/auth/cliente-email-otp/reset-password', handleResetPasswordWithEmailOtpRoute);
app.post('/api/auth/email-otp/reset-password', handleResetPasswordWithEmailOtpRoute);

const EMAIL_CHANGE_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PORTAL_SCOPED_AUTH_SUFFIX = '@portal.btmfood.app';

function buildClienteScopedAuthEmailServer(email: string): string {
  const clean = String(email ?? '').trim().toLowerCase();
  const atIdx = clean.lastIndexOf('@');
  if (atIdx <= 0) return clean;
  const local = clean.slice(0, atIdx).replace(/[^a-z0-9._+-]/g, '_');
  const domain = clean.slice(atIdx + 1).replace(/[^a-z0-9.-]/g, '_');
  return `${local}__${domain}.cliente${PORTAL_SCOPED_AUTH_SUFFIX}`;
}

function isPortalScopedAuthEmailServer(email: string): boolean {
  return String(email ?? '')
    .trim()
    .toLowerCase()
    .endsWith(PORTAL_SCOPED_AUTH_SUFFIX);
}

async function verifySinglePasswordWithIdentityToolkit(
  email: string,
  password: string
): Promise<
  | { ok: true; uid: string; email: string; idToken: string }
  | { ok: false; status: number; code: string; error: string }
> {
  const webApiKey = getRuntimeFirebaseApiKey() || firebasePublicApiKey;
  if (!webApiKey) {
    console.error('[Cliente Email Change] Firebase Web API Key não configurada no servidor.');
    return {
      ok: false,
      status: 503,
      code: 'API_KEY_MISSING',
      error: 'Não foi possível validar sua senha agora. Tente novamente.',
    };
  }
  try {
    const signInResp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(webApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          returnSecureToken: true,
        }),
        signal: AbortSignal.timeout(7000),
      }
    );
    const body = (await signInResp.json().catch(() => null)) as {
      localId?: string;
      email?: string;
      idToken?: string;
      error?: { message?: string };
    } | null;

    if (signInResp.ok && body?.localId) {
      return {
        ok: true,
        uid: String(body.localId),
        email: String(body.email || email).trim().toLowerCase(),
        idToken: String(body.idToken || ''),
      };
    }

    const code = String(body?.error?.message ?? '')
      .trim()
      .split(':')[0];
    if (
      code === 'INVALID_LOGIN_CREDENTIALS' ||
      code === 'INVALID_PASSWORD' ||
      code === 'WRONG_PASSWORD' ||
      code === 'EMAIL_NOT_FOUND' ||
      code === 'INVALID_EMAIL'
    ) {
      return {
        ok: false,
        status: 401,
        code,
        error: 'Senha atual incorreta',
      };
    }
    if (code === 'TOO_MANY_ATTEMPTS_TRY_LATER') {
      return {
        ok: false,
        status: 429,
        code,
        error: 'Muitas tentativas incorretas. Aguarde alguns minutos e tente novamente.',
      };
    }
    if (code === 'USER_DISABLED') {
      return {
        ok: false,
        status: 403,
        code,
        error: 'Esta conta está desativada.',
      };
    }
    console.error('[Cliente Email Change] Identity Toolkit retornou erro inesperado ao validar senha:', {
      status: signInResp.status,
      code: code || 'UNKNOWN',
    });
    return {
      ok: false,
      status: 503,
      code: code || 'UNKNOWN',
      error: 'Não foi possível confirmar sua senha atual agora. Tente novamente.',
    };
  } catch (err: unknown) {
    console.error('[Cliente Email Change] Falha de rede ao verificar senha atual:', {
      errorName: err instanceof Error ? err.name : 'NETWORK_ERROR',
      errorMessage: err instanceof Error ? err.message : String(err),
    });
    return {
      ok: false,
      status: 503,
      code: 'NETWORK_ERROR',
      error: 'Erro de conexão ao verificar sua senha atual. Tente novamente.',
    };
  }
}

async function verifyPasswordWithIdentityToolkit(
  candidateEmails: string[],
  password: string
): Promise<
  | { ok: true; uid: string; email: string; idToken: string }
  | { ok: false; status: number; error: string }
> {
  const uniqueCandidates = Array.from(
    new Set(
      candidateEmails
        .map((e) => String(e ?? '').trim().toLowerCase())
        .filter((e) => e && EMAIL_CHANGE_REGEX.test(e))
    )
  );
  if (uniqueCandidates.length === 0) {
    return {
      ok: false,
      status: 400,
      error: 'E-mail atual da conta não identificado.',
    };
  }

  let lastFailure: { status: number; error: string } = {
    status: 401,
    error: 'Senha atual incorreta',
  };

  for (const candidate of uniqueCandidates) {
    const attempt = await verifySinglePasswordWithIdentityToolkit(candidate, password);
    if (attempt.ok) {
      return attempt;
    }
    lastFailure = { status: attempt.status, error: attempt.error };
    // Se não for credencial inválida/inexistente (ex.: rate limit, conta desativada, rede), interrompe imediatamente
    if (attempt.status !== 401) {
      break;
    }
  }

  return { ok: false, status: lastFailure.status, error: lastFailure.error };
}

async function resolveEmailChangeCaller(req: express.Request): Promise<
  | {
      ok: true;
      uid: string | null;
      displayEmail: string;
      authEmail: string;
      authCandidates: string[];
    }
  | { ok: false; status: number; error: string }
> {
  const bearerToken = extractBearerToken(req);
  let verifiedUid: string | null = null;
  let verifiedAuthEmail = '';

  if (bearerToken) {
    try {
      const decoded = await adminAuth.verifyIdToken(bearerToken);
      verifiedUid = decoded.uid || null;
      verifiedAuthEmail = String(decoded.email ?? '').trim().toLowerCase();
    } catch (err: unknown) {
      console.warn('[Cliente Email Change] Falha ao validar Bearer token:', {
        errorCode:
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: unknown }).code ?? '')
            : 'INVALID_TOKEN',
      });
      return {
        ok: false,
        status: 401,
        error: 'Sua sessão expirou. Saia e entre novamente antes de alterar o e-mail.',
      };
    }
  }

  const bodyCurrentEmail = String(req.body?.currentEmail ?? '')
    .trim()
    .toLowerCase();
  const bodyAuthEmail = String(req.body?.currentAuthEmail ?? '')
    .trim()
    .toLowerCase();

  const verifiedIsScoped =
    Boolean(verifiedAuthEmail) && isPortalScopedAuthEmailServer(verifiedAuthEmail);

  const displayEmail =
    verifiedAuthEmail && !verifiedIsScoped
      ? verifiedAuthEmail
      : EMAIL_CHANGE_REGEX.test(bodyCurrentEmail)
      ? bodyCurrentEmail
      : verifiedAuthEmail;

  const authEmail =
    verifiedAuthEmail ||
    (EMAIL_CHANGE_REGEX.test(bodyAuthEmail) ? bodyAuthEmail : '') ||
    displayEmail;

  if (!displayEmail || !EMAIL_CHANGE_REGEX.test(displayEmail)) {
    return {
      ok: false,
      status: 400,
      error: 'E-mail atual da conta não identificado.',
    };
  }

  const authCandidates = Array.from(
    new Set(
      [
        verifiedAuthEmail,
        bodyAuthEmail,
        displayEmail,
        !isPortalScopedAuthEmailServer(displayEmail)
          ? buildClienteScopedAuthEmailServer(displayEmail)
          : '',
      ].filter((v) => v && EMAIL_CHANGE_REGEX.test(v))
    )
  );

  return {
    ok: true,
    uid: verifiedUid,
    displayEmail,
    authEmail,
    authCandidates,
  };
}

interface PendingEmailChangeMigration {
  oldUid: string;
  oldIdToken: string;
  newUid: string;
  newAuthEmail: string;
  expiresAt: number;
}

const pendingEmailChangeMigrations = new Map<string, PendingEmailChangeMigration>();

function prunePendingEmailChangeMigrations(): void {
  const now = Date.now();
  for (const [k, entry] of pendingEmailChangeMigrations.entries()) {
    if (now > entry.expiresAt) {
      pendingEmailChangeMigrations.delete(k);
    }
  }
}

async function lookupFirestoreAccountEmailIndex(
  email: string
): Promise<{ exists: boolean; hasClientePortal: boolean } | null> {
  const clean = String(email ?? '').trim().toLowerCase();
  if (!clean || !adminProjectId) return null;
  const emailHash = crypto
    .createHash('sha256')
    .update(`btmfood-account-email-v1::${clean}`)
    .digest('hex');
  try {
    const resp = await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(adminProjectId)}/databases/(default)/documents/accountEmails/${encodeURIComponent(emailHash)}`,
      { method: 'GET', signal: AbortSignal.timeout(5000) }
    );
    if (resp.status === 404) {
      return { exists: false, hasClientePortal: false };
    }
    if (!resp.ok) return null;
    const doc = (await resp.json().catch(() => null)) as {
      fields?: {
        exists?: { booleanValue?: boolean };
        portals?: {
          mapValue?: {
            fields?: Record<string, { booleanValue?: boolean }>;
          };
        };
      };
    } | null;
    const exists = doc?.fields?.exists?.booleanValue === true;
    const hasClientePortal =
      doc?.fields?.portals?.mapValue?.fields?.CLIENTE?.booleanValue === true;
    return { exists, hasClientePortal };
  } catch {
    return null;
  }
}

async function isEmailRegisteredInAnotherAccount(
  newEmail: string,
  excludeUid: string,
  currentDisplayEmail: string,
  callerUsesScopedAlias: boolean
): Promise<{ taken: boolean; useScopedTarget: boolean }> {
  let primaryTakenByOther = false;
  const scopedCandidate = buildClienteScopedAuthEmailServer(newEmail);

  try {
    const existingFb = await adminAuth.getUserByEmail(newEmail);
    if (existingFb && existingFb.uid !== excludeUid) {
      primaryTakenByOther = true;
    }
  } catch (err: unknown) {
    const errCode =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    if (errCode && errCode !== 'auth/user-not-found') {
      console.warn('[Cliente Email Change] Falha ao consultar e-mail no Firebase Auth:', {
        errorCode: errCode,
      });
    }
  }

  try {
    const existingScoped = await adminAuth.getUserByEmail(scopedCandidate);
    if (existingScoped && existingScoped.uid !== excludeUid) {
      return { taken: true, useScopedTarget: false };
    }
  } catch (err: unknown) {
    const errCode =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    if (errCode && errCode !== 'auth/user-not-found') {
      console.warn('[Cliente Email Change] Falha ao consultar alias no Firebase Auth:', {
        errorCode: errCode,
      });
    }
  }

  // Consulta também o índice público hash-only accountEmails no Cloud Firestore (funciona mesmo sem Admin SDK IAM)
  const fsIndex = await lookupFirestoreAccountEmailIndex(newEmail);
  if (fsIndex?.exists) {
    if (fsIndex.hasClientePortal) {
      return { taken: true, useScopedTarget: false };
    }
    primaryTakenByOther = true;
  }

  if (process.env.DATABASE_URL || process.env.SQL_HOST) {
    try {
      const [row] = await db
        .select({ id: clientes.id, email: clientes.email })
        .from(clientes)
        .where(eq(clientes.email, newEmail))
        .limit(1);
      if (row && String(row.email ?? '').trim().toLowerCase() !== currentDisplayEmail) {
        return { taken: true, useScopedTarget: false };
      }
    } catch {
      // Ignora se PostgreSQL não estiver ativo
    }
  }

  if (primaryTakenByOther) {
    if (callerUsesScopedAlias) {
      // O usuário já utiliza alias exclusivo de Cliente e nenhum outro Cliente usa esse e-mail
      return { taken: false, useScopedTarget: true };
    }
    return { taken: true, useScopedTarget: false };
  }

  return { taken: false, useScopedTarget: false };
}

async function updateFirebaseAuthEmailForChange(params: {
  uid: string;
  newEmail: string;
  targetAuthEmail: string;
  currentPassword: string;
  freshIdToken: string;
  callerUsesScopedAlias: boolean;
}): Promise<
  | {
      ok: true;
      updatedAuthEmail: string;
      migratedNewUid?: string;
      migrationFinalizeToken?: string;
    }
  | { ok: false; status: number; error: string }
> {
  const {
    uid,
    newEmail,
    targetAuthEmail,
    currentPassword,
    freshIdToken,
    callerUsesScopedAlias,
  } = params;

  // 1) Caminho principal: Firebase Admin SDK (quando configurado com Service Account, mantém o mesmo UID)
  if (isAdminAuthCredentialConfigured()) {
    try {
      await adminAuth.updateUser(uid, {
        email: targetAuthEmail,
        emailVerified: true,
      });
      return { ok: true, updatedAuthEmail: targetAuthEmail };
    } catch (err: unknown) {
      const errCode =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      if (errCode === 'auth/email-already-exists') {
        return {
          ok: false,
          status: 409,
          error: 'Esse e-mail já está cadastrado em outra conta',
        };
      }
      console.warn('[Cliente Email Change] adminAuth.updateUser falhou, tentando Identity Toolkit:', {
        projectId: adminProjectId,
        errorCode: errCode || 'admin-sdk-error',
        errorMessage: err instanceof Error ? err.message : String(err),
      });
    }
  }

  const webApiKey = getRuntimeFirebaseApiKey() || firebasePublicApiKey;
  if (!webApiKey || !freshIdToken) {
    return {
      ok: false,
      status: 503,
      error: 'Não foi possível concluir a troca de e-mail no servidor agora. Tente novamente.',
    };
  }

  // 2) Tentativa direta via Identity Toolkit accounts:update com o idToken recém-autenticado
  try {
    const updateResp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${encodeURIComponent(webApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken: freshIdToken,
          email: targetAuthEmail,
          returnSecureToken: true,
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    const body = (await updateResp.json().catch(() => null)) as {
      email?: string;
      error?: { message?: string };
    } | null;

    if (updateResp.ok && body?.email) {
      return { ok: true, updatedAuthEmail: targetAuthEmail };
    }

    const code = String(body?.error?.message ?? '')
      .trim()
      .split(':')[0];
    if (code === 'EMAIL_EXISTS') {
      return {
        ok: false,
        status: 409,
        error: 'Esse e-mail já está cadastrado em outra conta',
      };
    }

    // 3) Quando o projeto Firebase exige Verify-Before-Update (OPERATION_NOT_ALLOWED) e não há Service Account IAM,
    // cria a nova credencial autenticada após o OTP de 4 dígitos e devolve token único para finalizar após sincronizar Firestore.
    if (code === 'OPERATION_NOT_ALLOWED') {
      const signUpCandidates =
        callerUsesScopedAlias && targetAuthEmail === newEmail
          ? [newEmail, buildClienteScopedAuthEmailServer(newEmail)]
          : [targetAuthEmail];

      for (const candidateAuthEmail of signUpCandidates) {
        const signUpResp = await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(webApiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: candidateAuthEmail,
              password: currentPassword,
              returnSecureToken: true,
            }),
            signal: AbortSignal.timeout(8000),
          }
        );
        const signUpBody = (await signUpResp.json().catch(() => null)) as {
          localId?: string;
          email?: string;
          idToken?: string;
          error?: { message?: string };
        } | null;

        if (signUpResp.ok && signUpBody?.localId) {
          prunePendingEmailChangeMigrations();
          const migrationFinalizeToken = crypto.randomBytes(24).toString('hex');
          pendingEmailChangeMigrations.set(migrationFinalizeToken, {
            oldUid: uid,
            oldIdToken: freshIdToken,
            newUid: String(signUpBody.localId),
            newAuthEmail: candidateAuthEmail,
            expiresAt: Date.now() + 5 * 60_000,
          });
          return {
            ok: true,
            updatedAuthEmail: candidateAuthEmail,
            migratedNewUid: String(signUpBody.localId),
            migrationFinalizeToken,
          };
        }

        const signUpCode = String(signUpBody?.error?.message ?? '')
          .trim()
          .split(':')[0];
        if (signUpCode === 'EMAIL_EXISTS') {
          if (candidateAuthEmail !== signUpCandidates[signUpCandidates.length - 1]) {
            continue;
          }
          return {
            ok: false,
            status: 409,
            error: 'Esse e-mail já está cadastrado em outra conta',
          };
        }

        console.error('[Cliente Email Change] Identity Toolkit accounts:signUp falhou:', {
          status: signUpResp.status,
          code: signUpCode || 'UNKNOWN',
        });
        break;
      }
    } else {
      console.error('[Cliente Email Change] Identity Toolkit accounts:update falhou:', {
        status: updateResp.status,
        code: code || 'UNKNOWN',
      });
    }
  } catch (netErr: unknown) {
    console.error('[Cliente Email Change] Erro de rede ao atualizar e-mail no Identity Toolkit:', {
      errorMessage: netErr instanceof Error ? netErr.message : String(netErr),
    });
  }

  return {
    ok: false,
    status: 503,
    error: 'Não foi possível concluir a troca de e-mail no servidor agora. Tente novamente.',
  };
}

const ADMIN_EMAIL_LOCKED_MSG =
  'Conta administrativa: e-mail não pode ser alterado por aqui.';

async function isAdminOrStaffAccountForEmailChange(
  uid: string | null,
  emails: string[]
): Promise<boolean> {
  const cleanEmails = Array.from(
    new Set(
      emails
        .map((e) => String(e || '').trim().toLowerCase())
        .filter(Boolean)
    )
  );
  if (cleanEmails.includes(OWNER_BYPASS_EMAIL.toLowerCase())) {
    return true;
  }

  if (process.env.DATABASE_URL || process.env.SQL_HOST) {
    try {
      const [admEmailCfg] = await db
        .select({ valor: configuracoes.valor })
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_email'))
        .limit(1);
      const masterEmail = String(admEmailCfg?.valor || '').trim().toLowerCase();
      if (masterEmail && cleanEmails.includes(masterEmail)) {
        return true;
      }

      const [colabRows, socioRows] = await Promise.all([
        db.select({ email: colaboradores.email }).from(colaboradores),
        db.select({ email: socios.email }).from(socios),
      ]);
      for (const row of colabRows) {
        const em = String(row.email || '').trim().toLowerCase();
        if (em && cleanEmails.includes(em)) return true;
      }
      for (const row of socioRows) {
        const em = String(row.email || '').trim().toLowerCase();
        if (em && cleanEmails.includes(em)) return true;
      }
    } catch {
      // ignora se Postgres não estiver disponível
    }
  }

  try {
    const { getApps } = await import('firebase-admin/app');
    const { getFirestore } = await import('firebase-admin/firestore');
    const app = getApps()[0];
    if (app) {
      const fsDb = getFirestore(app);
      if (uid) {
        const admSnap = await fsDb.collection('admins').doc(uid).get();
        if (
          admSnap.exists &&
          String(admSnap.data()?.role || '').trim().toUpperCase() === 'ADM'
        ) {
          return true;
        }
      }
      const cfgSnap = await fsDb.collection('settings').doc('config').get();
      if (cfgSnap.exists) {
        const cfg = cfgSnap.data() || {};
        if (uid && String(cfg.firstAdmUid || '') === uid) return true;
        const cfgEmail = String(cfg.adminEmail || '').trim().toLowerCase();
        if (cfgEmail && cleanEmails.includes(cfgEmail)) return true;
      }
      for (const colName of ['colaboradores', 'socios'] as const) {
        for (const em of cleanEmails) {
          const snap = await fsDb
            .collection(colName)
            .where('email', '==', em)
            .limit(1)
            .get();
          if (snap.docs.some((d) => d.id !== '_init' && d.data()?._initialized !== true)) {
            return true;
          }
        }
      }
    }
  } catch {
    // Firestore Admin indisponível neste ambiente — segue com as checagens acima
  }

  return false;
}

app.post('/api/auth/cliente-email-change/request', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ ok: false, error: 'Origem não autorizada.' });
    return;
  }
  try {
    const caller = await resolveEmailChangeCaller(req);
    if (!caller.ok) {
      res.status(caller.status).json({ ok: false, error: caller.error });
      return;
    }

    if (
      await isAdminOrStaffAccountForEmailChange(caller.uid, [
        caller.displayEmail,
        caller.authEmail,
      ])
    ) {
      res.status(403).json({
        ok: false,
        error: ADMIN_EMAIL_LOCKED_MSG,
      });
      return;
    }

    const newEmail = String(req.body?.newEmail ?? '').trim().toLowerCase();
    const currentPassword = String(req.body?.currentPassword ?? '');

    if (!newEmail || !EMAIL_CHANGE_REGEX.test(newEmail)) {
      res.status(400).json({
        ok: false,
        error: 'Digite um novo e-mail válido.',
      });
      return;
    }

    if (newEmail === caller.displayEmail || newEmail === caller.authEmail) {
      res.status(400).json({
        ok: false,
        error: 'Esse já é o e-mail da sua conta',
      });
      return;
    }

    if (!currentPassword) {
      res.status(400).json({
        ok: false,
        error: 'Informe sua senha atual para confirmar a alteração.',
      });
      return;
    }

    const passCheck = await verifyPasswordWithIdentityToolkit(
      caller.authCandidates,
      currentPassword
    );
    if (!passCheck.ok) {
      res.status(passCheck.status).json({ ok: false, error: passCheck.error });
      return;
    }

    if (caller.uid && passCheck.uid !== caller.uid) {
      res.status(403).json({
        ok: false,
        error: 'Não foi possível validar a titularidade da conta.',
      });
      return;
    }

    const callerUsesScopedAlias = isPortalScopedAuthEmailServer(passCheck.email);
    const emailCheck = await isEmailRegisteredInAnotherAccount(
      newEmail,
      passCheck.uid,
      caller.displayEmail,
      callerUsesScopedAlias
    );
    if (emailCheck.taken) {
      res.status(409).json({
        ok: false,
        error: 'Esse e-mail já está cadastrado em outra conta',
      });
      return;
    }

    const forwardedFor = req.headers['x-forwarded-for'];
    const clientIp =
      (Array.isArray(forwardedFor)
        ? forwardedFor[0]
        : String(forwardedFor ?? '')
      )
        .split(',')[0]
        ?.trim() ||
      req.ip ||
      '';

    const otpResult = await requestClienteEmailOtp({
      email: newEmail,
      purpose: 'EMAIL_CHANGE',
      clientIp,
    });

    if (!otpResult.ok) {
      console.error('[Cliente Email Change] Falha ao enviar código OTP:', {
        newEmail,
        status: otpResult.status,
        provider: otpResult.provider,
        errorCode: otpResult.errorCode || 'OTP_SEND_FAILED',
        smtpConfigured: otpResult.smtpConfigured,
        resendConfigured: otpResult.resendConfigured,
        error: otpResult.error,
      });
      if (otpResult.status === 400 || otpResult.status === 429) {
        res.status(otpResult.status).json(otpResult);
        return;
      }
      res.status(otpResult.status >= 400 ? otpResult.status : 502).json({
        ...otpResult,
        ok: false,
        sent: false,
        error: 'Não foi possível enviar agora, tente novamente',
      });
      return;
    }

    res.status(otpResult.status).json(otpResult);
  } catch (error: unknown) {
    console.error('[Cliente Email Change Request Error]', error);
    res.status(500).json({
      ok: false,
      error: 'Não foi possível enviar agora, tente novamente',
    });
  }
});

app.post('/api/auth/cliente-email-change/confirm', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ ok: false, error: 'Origem não autorizada.' });
    return;
  }
  try {
    const caller = await resolveEmailChangeCaller(req);
    if (!caller.ok) {
      res.status(caller.status).json({ ok: false, error: caller.error });
      return;
    }

    if (
      await isAdminOrStaffAccountForEmailChange(caller.uid, [
        caller.displayEmail,
        caller.authEmail,
      ])
    ) {
      res.status(403).json({
        ok: false,
        error: ADMIN_EMAIL_LOCKED_MSG,
      });
      return;
    }

    const newEmail = String(req.body?.newEmail ?? '').trim().toLowerCase();
    const currentPassword = String(req.body?.currentPassword ?? '');
    const code = String(req.body?.code ?? '').trim();
    const challengeToken = String(req.body?.challengeToken ?? '').trim() || undefined;
    const nome = String(req.body?.nome ?? '').trim().slice(0, 120);

    if (!newEmail || !EMAIL_CHANGE_REGEX.test(newEmail)) {
      res.status(400).json({ ok: false, error: 'Novo e-mail inválido.' });
      return;
    }

    if (newEmail === caller.displayEmail || newEmail === caller.authEmail) {
      res.status(400).json({
        ok: false,
        error: 'Esse já é o e-mail da sua conta',
      });
      return;
    }

    if (!currentPassword) {
      res.status(400).json({
        ok: false,
        error: 'Informe sua senha atual para concluir a alteração.',
      });
      return;
    }

    const passCheck = await verifyPasswordWithIdentityToolkit(
      caller.authCandidates,
      currentPassword
    );
    if (!passCheck.ok) {
      res.status(passCheck.status).json({ ok: false, error: passCheck.error });
      return;
    }

    if (caller.uid && passCheck.uid !== caller.uid) {
      res.status(403).json({
        ok: false,
        error: 'Não foi possível validar a titularidade da conta.',
      });
      return;
    }

    const otpResult = await verifyClienteEmailOtp({
      email: newEmail,
      purpose: 'EMAIL_CHANGE',
      code,
      challengeToken,
    });
    if (!otpResult.ok || !otpResult.verificationToken) {
      res.status(otpResult.status).json(otpResult);
      return;
    }

    const callerUsesScopedAlias = isPortalScopedAuthEmailServer(passCheck.email);
    const emailCheck = await isEmailRegisteredInAnotherAccount(
      newEmail,
      passCheck.uid,
      caller.displayEmail,
      callerUsesScopedAlias
    );
    if (emailCheck.taken) {
      res.status(409).json({
        ok: false,
        error: 'Esse e-mail já está cadastrado em outra conta',
      });
      return;
    }

    const consumed = consumeClienteVerifiedToken({
      email: newEmail,
      purpose: 'EMAIL_CHANGE',
      token: otpResult.verificationToken,
    });
    if (!consumed.ok) {
      res.status(400).json({ ok: false, error: consumed.error });
      return;
    }

    const targetAuthEmail = emailCheck.useScopedTarget
      ? buildClienteScopedAuthEmailServer(newEmail)
      : newEmail;

    const authUpdate = await updateFirebaseAuthEmailForChange({
      uid: passCheck.uid,
      newEmail,
      targetAuthEmail,
      currentPassword,
      freshIdToken: passCheck.idToken,
      callerUsesScopedAlias,
    });
    if (!authUpdate.ok) {
      res.status(authUpdate.status).json({
        ok: false,
        error: authUpdate.error,
      });
      return;
    }

    if (process.env.DATABASE_URL || process.env.SQL_HOST) {
      try {
        await db
          .update(clientes)
          .set({ email: newEmail, emailVerificado: true })
          .where(eq(clientes.email, caller.displayEmail));
      } catch {
        // Ignora caso PostgreSQL não esteja ativo no ambiente
      }
    }

    // Avisa o e-mail anterior sobre a alteração (sem bloquear o retorno em caso de falha externa)
    void sendEmailChangedNoticeEmail({
      to: caller.displayEmail,
      newEmail,
      nome: nome || undefined,
    }).catch(() => {});

    res.json({
      ok: true,
      oldEmail: caller.displayEmail,
      newEmail,
      updatedAuthEmail: authUpdate.updatedAuthEmail,
      ...(authUpdate.migratedNewUid
        ? {
            migratedNewUid: authUpdate.migratedNewUid,
            migrationFinalizeToken: authUpdate.migrationFinalizeToken,
          }
        : {}),
      message: 'E-mail atualizado com sucesso',
    });
  } catch (error: unknown) {
    console.error('[Cliente Email Change Confirm Error]', error);
    res.status(500).json({
      ok: false,
      error: 'Erro ao confirmar a alteração de e-mail. Tente novamente.',
    });
  }
});

app.post('/api/auth/cliente-email-change/finalize-migration', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ ok: false, error: 'Origem não autorizada.' });
    return;
  }
  try {
    prunePendingEmailChangeMigrations();
    const token = String(req.body?.migrationFinalizeToken ?? '').trim();
    if (!token) {
      res.status(400).json({ ok: false, error: 'Token de finalização ausente.' });
      return;
    }
    const entry = pendingEmailChangeMigrations.get(token);
    if (!entry) {
      res.status(404).json({ ok: false, error: 'Finalização expirada ou já concluída.' });
      return;
    }

    const bearerToken = extractBearerToken(req);
    if (!bearerToken) {
      res.status(401).json({ ok: false, error: 'Autenticação obrigatória para finalizar.' });
      return;
    }
    const decoded = await adminAuth.verifyIdToken(bearerToken);
    if (decoded.uid !== entry.newUid) {
      res.status(403).json({ ok: false, error: 'Sessão não corresponde à nova credencial.' });
      return;
    }

    pendingEmailChangeMigrations.delete(token);

    const webApiKey = getRuntimeFirebaseApiKey() || firebasePublicApiKey;
    let oldDeleted = false;
    if (webApiKey && entry.oldIdToken) {
      try {
        const delResp = await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${encodeURIComponent(webApiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken: entry.oldIdToken }),
            signal: AbortSignal.timeout(8000),
          }
        );
        oldDeleted = delResp.ok;
        if (!delResp.ok) {
          console.warn('[Cliente Email Change] Falha ao remover credencial antiga após migração:', {
            status: delResp.status,
          });
        }
      } catch (err: unknown) {
        console.warn('[Cliente Email Change] Erro de rede ao remover credencial antiga:', {
          errorMessage: err instanceof Error ? err.message : String(err),
        });
      }
    }

    res.json({ ok: true, oldDeleted });
  } catch (error: unknown) {
    console.error('[Cliente Email Change Finalize Error]', error);
    res.status(500).json({ ok: false, error: 'Erro ao finalizar troca de e-mail.' });
  }
});

app.post('/api/auth/cliente-delete-by-cpf', async (_req: AuthRequest, res) => {
  res.status(403).json({
    error:
      'Clientes reais só podem ser excluídos pelo Administrador com senha no Painel ADM.',
  });
});

app.post('/api/auth/cliente-reset-email/request', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const { cpf, email } = req.body ?? {};
    const result = await requestClienteEmailPasswordReset({
      cpf: String(cpf ?? ''),
      email: String(email ?? '').trim().toLowerCase(),
      baseUrl: getBaseUrl(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao enviar link de redefinição para o e-mail.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/cliente-reset-email/verify-code', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const { cpf, email, code } = req.body ?? {};
    const result = await verifyClienteEmailResetCode({
      cpf: String(cpf ?? ''),
      email: String(email ?? ''),
      code: String(code ?? ''),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao validar o código de 6 números.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/cliente-reset-email/confirm', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const { cpf, email, resetToken, newPassword, confirmPassword } = req.body ?? {};
    const session = await confirmClienteEmailPasswordReset({
      cpf: String(cpf ?? ''),
      email: String(email ?? ''),
      resetToken: String(resetToken ?? ''),
      newPassword: String(newPassword ?? ''),
      confirmPassword:
        typeof confirmPassword === 'string' ? confirmPassword : undefined,
    });
    const token = setPortalSessionCookie(req, res, session);
    res.json({
      ok: true,
      session,
      token,
      smtpConfigured: isSmtpConfigured(),
    });
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao trocar a senha.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/auth/adm-first-setup-status', async (_req, res) => {
  try {
    const status = await getFirstAdmSetupStatus();
    res.json(status);
  } catch {
    res.status(500).json({ error: 'Erro ao verificar status inicial do ADM.' });
  }
});

app.post('/api/auth/adm-first-setup', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const bearer = extractBearerToken(req);
    if (!bearer) {
      res.status(401).json({ error: 'Autenticação obrigatória para configurar o ADM.' });
      return;
    }
    const decoded = await adminAuth.verifyIdToken(bearer);
    const verifiedEmail = String(decoded.email || '').trim().toLowerCase();
    if (!verifiedEmail || !decoded.email_verified || !isOwnerBypassEmail(verifiedEmail)) {
      res.status(403).json({ error: 'Apenas o e-mail master verificado pode configurar o primeiro ADM.' });
      return;
    }
    const { password, dataNascimento } = req.body ?? {};
    const session = await completeFirstAdmSetup({
      email: verifiedEmail,
      password: String(password ?? ''),
      dataNascimento: typeof dataNascimento === 'string' ? dataNascimento : '',
    });
    const token = setPortalSessionCookie(req, res, session);
    res.status(201).json({
      session,
      token,
      needsFirstAdmSetup: false,
      smtpConfigured: isSmtpConfigured(),
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao criar o primeiro ADM.';
    const status =
      error instanceof ValidationError
        ? message.toLowerCase().startsWith('acesso negado')
          ? 403
          : 400
        : 500;
    res.status(status).json({ error: message });
  }
});

// Proteção Anti-Hack (server-side): bloqueia após 3 senhas incorretas consecutivas por IP/portal/conta
interface PasswordAntiHackRecord {
  failedAttempts: number;
  totalStrikes: number;
  lastFailedAt: number;
  lockedUntil: number;
}

const ANTI_HACK_MAX_ATTEMPTS = 3;
const ANTI_HACK_WINDOW_MS = 15 * 60 * 1000;
const ANTI_HACK_FIRST_COOLDOWN_MS = 15 * 1000;
const ANTI_HACK_REPEAT_COOLDOWN_MS = 5 * 60 * 1000;
const ANTI_HACK_MAX_TRACKED_KEYS = 5000;
const passwordAntiHackMap = new Map<string, PasswordAntiHackRecord>();

function getAntiHackClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string' && forwarded
    ? forwarded.split(',')[0]
    : req.socket.remoteAddress || 'unknown';
  return String(raw || 'unknown').trim().toLowerCase().slice(0, 120);
}

function getAntiHackKeys(
  req: express.Request,
  portal: string,
  identifier?: string
): string[] {
  const ip = getAntiHackClientIp(req);
  const cleanPortal = String(portal || 'CLIENTE').trim().toUpperCase();
  const cleanId = String(identifier || '').trim().toLowerCase().slice(0, 160);
  const keys = [`${ip}::${cleanPortal}`];
  if (cleanId) {
    keys.push(`${ip}::${cleanPortal}::${cleanId}`);
  }
  return keys;
}

function getFreshAntiHackRecord(key: string, now: number): PasswordAntiHackRecord {
  const existing = passwordAntiHackMap.get(key);
  if (!existing) {
    return { failedAttempts: 0, totalStrikes: 0, lastFailedAt: 0, lockedUntil: 0 };
  }
  if (now - existing.lastFailedAt > ANTI_HACK_WINDOW_MS && existing.lockedUntil <= now) {
    passwordAntiHackMap.delete(key);
    return { failedAttempts: 0, totalStrikes: 0, lastFailedAt: 0, lockedUntil: 0 };
  }
  return existing;
}

function setAntiHackRecord(key: string, record: PasswordAntiHackRecord): void {
  if (!passwordAntiHackMap.has(key) && passwordAntiHackMap.size >= ANTI_HACK_MAX_TRACKED_KEYS) {
    const oldestKey = passwordAntiHackMap.keys().next().value;
    if (oldestKey) passwordAntiHackMap.delete(oldestKey);
  }
  passwordAntiHackMap.set(key, record);
}

function checkAntiHackLockout(
  req: express.Request,
  portal: string,
  identifier?: string
): { locked: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  let maxLockedUntil = 0;
  for (const key of getAntiHackKeys(req, portal, identifier)) {
    const rec = getFreshAntiHackRecord(key, now);
    if (rec.lockedUntil > maxLockedUntil) {
      maxLockedUntil = rec.lockedUntil;
    }
  }
  if (maxLockedUntil > now) {
    return {
      locked: true,
      retryAfterSeconds: Math.max(1, Math.ceil((maxLockedUntil - now) / 1000)),
    };
  }
  return { locked: false, retryAfterSeconds: 0 };
}

function recordWrongPasswordAttempt(
  req: express.Request,
  portal: string,
  identifier?: string
): { locked: boolean; failedAttempts: number; retryAfterSeconds: number } {
  const now = Date.now();
  const keys = getAntiHackKeys(req, portal, identifier);
  let highestAttempts = 0;
  let highestStrikes = 0;

  for (const key of keys) {
    const rec = getFreshAntiHackRecord(key, now);
    highestAttempts = Math.max(highestAttempts, rec.failedAttempts);
    highestStrikes = Math.max(highestStrikes, rec.totalStrikes);
  }

  const nextAttempts = highestAttempts + 1;
  if (nextAttempts >= ANTI_HACK_MAX_ATTEMPTS) {
    const nextStrikes = highestStrikes + 1;
    const isAdmPortal = String(portal || '').trim().toUpperCase() === 'ADM';
    const cooldownMs = isAdmPortal
      ? 15 * 60 * 1000
      : nextStrikes >= 2
      ? ANTI_HACK_REPEAT_COOLDOWN_MS
      : ANTI_HACK_FIRST_COOLDOWN_MS;
    const lockedUntil = now + cooldownMs;
    for (const key of keys) {
      setAntiHackRecord(key, {
        failedAttempts: 0,
        totalStrikes: nextStrikes,
        lastFailedAt: now,
        lockedUntil,
      });
    }
    return {
      locked: true,
      failedAttempts: ANTI_HACK_MAX_ATTEMPTS,
      retryAfterSeconds: Math.ceil(cooldownMs / 1000),
    };
  }

  for (const key of keys) {
    setAntiHackRecord(key, {
      failedAttempts: nextAttempts,
      totalStrikes: highestStrikes,
      lastFailedAt: now,
      lockedUntil: 0,
    });
  }
  return { locked: false, failedAttempts: nextAttempts, retryAfterSeconds: 0 };
}

function clearWrongPasswordAttempts(
  req: express.Request,
  portal: string,
  identifier?: string
): void {
  for (const key of getAntiHackKeys(req, portal, identifier)) {
    passwordAntiHackMap.delete(key);
  }
}

app.post('/api/auth/portal-login', async (req, res) => {
  const body = req.body ?? {};
  const normalizedPortal = String(body.portal ?? 'CLIENTE')
    .trim()
    .toUpperCase() as 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  const normalizedIdentifier = String(body.identifier ?? '').trim().toLowerCase();

  const existingLock = checkAntiHackLockout(
    req,
    normalizedPortal,
    normalizedIdentifier
  );
  if (existingLock.locked) {
    clearPortalSessionCookie(req, res, normalizedPortal);
    res.status(429).json({
      error: `Bloqueio anti-hack ativo. Reinicie o aplicativo e aguarde ${existingLock.retryAfterSeconds}s antes de tentar novamente.`,
      code: 'ANTI_HACK_LOCKOUT',
      locked: true,
      failedAttempts: ANTI_HACK_MAX_ATTEMPTS,
      maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
      retryAfterSeconds: existingLock.retryAfterSeconds,
    });
    return;
  }

  try {
    const session = await portalLogin({
      ...body,
      identifier: normalizedIdentifier,
    });
    clearWrongPasswordAttempts(req, normalizedPortal, normalizedIdentifier);
    const token = setPortalSessionCookie(req, res, session);
    res.json({
      session,
      token,
      smtpConfigured: isSmtpConfigured(),
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao entrar no BTMFood.';
    const code = error instanceof ValidationError ? error.code : undefined;

    if (error instanceof ValidationError && code === 'WRONG_PASSWORD') {
      const strike = recordWrongPasswordAttempt(
        req,
        normalizedPortal,
        normalizedIdentifier
      );
      if (strike.locked) {
        clearPortalSessionCookie(req, res, normalizedPortal);
        res.status(429).json({
          error:
            'Você errou a senha 3 vezes seguidas. Por segurança (anti-hack), sua sessão foi encerrada e a página foi bloqueada. Reinicie o aplicativo.',
          code: 'ANTI_HACK_LOCKOUT',
          locked: true,
          failedAttempts: ANTI_HACK_MAX_ATTEMPTS,
          maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
          retryAfterSeconds: strike.retryAfterSeconds,
        });
        return;
      }
      const attemptMsg =
        strike.failedAttempts === 2
          ? 'Senha incorreta (2/3). Última tentativa antes do bloqueio anti-hack. Clique em Esqueci a senha.'
          : 'Senha incorreta (1/3). Clique em Esqueci a senha.';
      res.status(401).json({
        error: attemptMsg,
        code: 'WRONG_PASSWORD',
        failedAttempts: strike.failedAttempts,
        maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
      });
      return;
    }

    const status =
      error instanceof ValidationError
        ? message.toLowerCase().startsWith('acesso negado')
          ? 403
          : 400
        : 500;
    res.status(status).json({ error: message, ...(code ? { code } : {}) });
  }
});

app.post('/api/auth/firebase-session', async (req, res) => {
  const bearer = extractBearerToken(req);
  if (!bearer) {
    res.status(401).json({ error: 'Token Firebase ausente.' });
    return;
  }
  try {
    const decoded = await adminAuth.verifyIdToken(bearer);
    const email = String(decoded.email ?? '').trim().toLowerCase();
    if (!email) {
      res.status(401).json({ error: 'Conta Firebase sem e-mail associado.' });
      return;
    }
    const rawPortal = String(req.body?.portal ?? req.headers['x-btm-portal'] ?? 'CLIENTE')
      .trim()
      .toUpperCase();
    const portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM' =
      rawPortal === 'ADM' || rawPortal === 'LOJA' || rawPortal === 'ENTREGADOR'
        ? rawPortal
        : 'CLIENTE';

    const session = await resolvePortalSessionByFirebaseEmail({
      email,
      portal,
      emailVerified: decoded.email_verified === true,
      displayName: typeof decoded.name === 'string' ? decoded.name : null,
    });
    if (!session) {
      res.status(403).json({
        error:
          portal === 'ADM'
            ? 'Acesso negado. Esta conta não é administradora.'
            : 'Sua conta não está liberada para acessar este portal.',
      });
      return;
    }

    const token = setPortalSessionCookie(req, res, session);
    res.json({
      session,
      token,
      smtpConfigured: isSmtpConfigured(),
    });
  } catch {
    res.status(401).json({ error: 'Sessão Firebase inválida ou expirada.' });
  }
});

app.post('/api/auth/portal-verify-email', async (req: AuthRequest, res) => {
  try {
    const { email, tipo, code } = req.body ?? {};
    const resolvedTipo = String(tipo || 'CLIENTE').trim().toUpperCase();
    const result = await verifyPortalEmailCodePublic({
      email: String(email ?? ''),
      tipo: (resolvedTipo || 'CLIENTE') as 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM' | 'USER',
      code: String(code ?? ''),
    });
    let token: string | undefined;
    const activeSession = req.customSession ?? readPortalSessionFromRequest(req);
    if (
      activeSession &&
      activeSession.email.toLowerCase() === result.email &&
      activeSession.portal === result.tipo
    ) {
      token = setPortalSessionCookie(req, res, {
        ...activeSession,
        emailVerificado: true,
      });
    }
    res.json({ ...result, ...(token ? { token } : {}) });
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Código inválido ou expirado.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/portal-resend-otp', async (req, res) => {
  try {
    const { email, tipo, nome } = req.body ?? {};
    const result = await issuePortalEmailOtp({
      email: String(email ?? ''),
      tipo: tipo || 'CLIENTE',
      nome: typeof nome === 'string' ? nome : undefined,
      baseUrl: getBaseUrl(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao reenviar e-mail.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/password-recovery/request', async (req, res) => {
  try {
    const { portal, email, cpf } = req.body ?? {};
    const result = await requestPasswordRecovery({
      portal,
      email: String(email ?? '').trim().toLowerCase(),
      cpf: typeof cpf === 'string' ? cpf : undefined,
      baseUrl: getBaseUrl(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao solicitar recuperação de senha.';
    res.status(status).json({ error: message });
  }
});

function escapeResetHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.get('/api/auth/reset-password-link', async (req, res) => {
  const token = String(req.query.token ?? '').trim();
  if (!token) {
    res.status(400).send(
      '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>BTMFood - Link inválido</title></head><body style="font-family:Arial,sans-serif;background:#FFF6EE;padding:24px;text-align:center;"><div style="max-width:420px;margin:24px auto;background:#fff;padding:28px;border-radius:16px;border:1px solid #FFD6BA;"><h2 style="color:#FF6A00;margin:0 0 8px;">Link inválido</h2><p style="color:#444;font-size:14px;">Solicite um novo link de redefinição de senha pelo aplicativo BTMFood.</p><a href="/" style="display:inline-block;margin-top:14px;background:#FF6A00;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:12px;">Voltar para o BTMFood</a></div></body></html>'
    );
    return;
  }
  try {
    const info = await getPasswordResetLinkInfo(token);
    const safeToken = escapeResetHtml(token);
    const safeEmail = escapeResetHtml(info.email);
    res.status(200).send(
      `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>BTMFood - Redefinir Senha</title></head><body style="font-family:Arial,sans-serif;background:#FFF6EE;padding:20px;margin:0;"><div style="max-width:420px;margin:24px auto;background:#fff;padding:28px;border-radius:20px;border:1px solid #FFD6BA;box-shadow:0 8px 24px rgba(0,0,0,0.06);"><h2 style="color:#FF6A00;margin:0 0 6px;font-size:20px;">Redefinir senha · BTMFood</h2><p style="color:#555;font-size:13px;margin:0 0 18px;">Conta: <strong>${safeEmail}</strong></p><form id="rf" style="display:flex;flex-direction:column;gap:12px;"><input type="hidden" name="token" value="${safeToken}" /><div><label style="display:block;font-size:12px;font-weight:bold;color:#333;margin-bottom:4px;">Nova senha (mín. 8 caracteres, letras e números)</label><input id="p1" type="password" required minlength="8" placeholder="Digite a nova senha" style="width:100%;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #FFD6BA;border-radius:12px;font-size:15px;" /></div><div><label style="display:block;font-size:12px;font-weight:bold;color:#333;margin-bottom:4px;">Confirmar nova senha</label><input id="p2" type="password" required minlength="8" placeholder="Repita a nova senha" style="width:100%;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #FFD6BA;border-radius:12px;font-size:15px;" /></div><div id="msg" style="font-size:13px;font-weight:bold;display:none;padding:10px;border-radius:10px;"></div><button id="btn" type="submit" style="height:46px;border:none;border-radius:12px;background:#FF6A00;color:#fff;font-weight:800;font-size:14px;cursor:pointer;">Salvar Nova Senha</button></form><script>document.getElementById('rf').addEventListener('submit',async function(e){e.preventDefault();var msg=document.getElementById('msg');var btn=document.getElementById('btn');msg.style.display='none';btn.disabled=true;btn.textContent='Salvando...';try{var r=await fetch('/api/auth/reset-password-link',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:this.token.value,newPassword:document.getElementById('p1').value,confirmPassword:document.getElementById('p2').value})});var j=await r.json().catch(function(){return {};});if(!r.ok){msg.style.display='block';msg.style.background='#FEF2F2';msg.style.color='#B91C1C';msg.textContent=j.error||'Erro ao redefinir senha.';btn.disabled=false;btn.textContent='Salvar Nova Senha';}else{msg.style.display='block';msg.style.background='#ECFDF5';msg.style.color='#065F46';msg.textContent='Senha atualizada com sucesso! Agora você já pode entrar no BTMFood.';btn.style.display='none';setTimeout(function(){window.location.href='/';},2000);}}catch(err){msg.style.display='block';msg.style.background='#FEF2F2';msg.style.color='#B91C1C';msg.textContent='Erro de conexão.';btn.disabled=false;btn.textContent='Salvar Nova Senha';}});</script></div></body></html>`
    );
  } catch (error: unknown) {
    const safeMsg = escapeResetHtml(
      error instanceof Error ? error.message : 'Link inválido ou expirado.'
    );
    res.status(400).send(
      `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>BTMFood - Link expirado</title></head><body style="font-family:Arial,sans-serif;background:#FFF6EE;padding:24px;text-align:center;"><div style="max-width:420px;margin:24px auto;background:#fff;padding:28px;border-radius:16px;border:1px solid #FFD6BA;"><h2 style="color:#FF6A00;margin:0 0 8px;">Link expirado</h2><p style="color:#444;font-size:14px;">${safeMsg}</p><a href="/" style="display:inline-block;margin-top:14px;background:#FF6A00;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:12px;">Voltar para o BTMFood</a></div></body></html>`
    );
  }
});

app.post('/api/auth/reset-password-link', async (req, res) => {
  try {
    const { token, newPassword, confirmPassword } = req.body ?? {};
    const result = await completePasswordResetByLink({
      token: String(token ?? ''),
      newPassword: String(newPassword ?? ''),
      confirmPassword:
        typeof confirmPassword === 'string' ? confirmPassword : undefined,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao redefinir senha.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/password-recovery/confirm', async (req, res) => {
  try {
    const { portal, email, cpf, code, newPassword, confirmPassword } = req.body ?? {};
    const result = await confirmPasswordRecovery({
      portal,
      email: String(email ?? '').trim().toLowerCase(),
      cpf: typeof cpf === 'string' ? cpf : undefined,
      code: String(code ?? ''),
      newPassword: String(newPassword ?? ''),
      confirmPassword:
        typeof confirmPassword === 'string' ? confirmPassword : undefined,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao redefinir senha.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/change-password', requireAuth, async (req: AuthRequest, res) => {
  const session = req.customSession;
  if (!session) {
    res.status(401).json({ error: 'Sessão inválida. Faça login novamente.' });
    return;
  }
  const normalizedEmail = String(session.email || req.user?.email || '').trim().toLowerCase();
  try {
    const { currentPassword, newPassword } = req.body ?? {};
    const result = await changePortalPassword({
      portal: session.portal,
      targetId: session.targetId ?? null,
      email: normalizedEmail,
      currentPassword: typeof currentPassword === 'string' ? currentPassword : undefined,
      newPassword: String(newPassword ?? ''),
    });
    clearWrongPasswordAttempts(req, session.portal, normalizedEmail);
    res.json(result);
  } catch (error: unknown) {
    if (error instanceof ValidationError && error.code === 'WRONG_PASSWORD') {
      const strike = recordWrongPasswordAttempt(req, session.portal, normalizedEmail);
      if (strike.locked) {
        clearPortalSessionCookie(req, res, session.portal);
        res.status(429).json({
          error:
            'Você errou a senha 3 vezes seguidas. Por segurança (anti-hack), sua sessão foi encerrada. Reinicie o aplicativo.',
          code: 'ANTI_HACK_LOCKOUT',
          locked: true,
          failedAttempts: ANTI_HACK_MAX_ATTEMPTS,
          maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
          retryAfterSeconds: strike.retryAfterSeconds,
        });
        return;
      }
      res.status(400).json({
        error: `Senha atual incorreta (${strike.failedAttempts}/${ANTI_HACK_MAX_ATTEMPTS}).`,
        code: 'WRONG_PASSWORD',
        failedAttempts: strike.failedAttempts,
        maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
      });
      return;
    }
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao trocar senha.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/loja/pin-status', requireAuth, async (req: AuthRequest, res) => {
  const session = req.customSession;
  const email = String(session?.email || req.user?.email || '')
    .trim()
    .toLowerCase();
  if (!email) {
    res.json({ hasPin: false });
    return;
  }
  try {
    const status = await getLojaOwnerPinStatus(email);
    res.json(status);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar PIN da loja.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/loja/pin', requireAuth, async (req: AuthRequest, res) => {
  const session = req.customSession;
  const email = String(session?.email || req.user?.email || '')
    .trim()
    .toLowerCase();
  if (!email) {
    res.status(401).json({ error: 'Sessão inválida. Faça login novamente.' });
    return;
  }
  try {
    const { pin, currentPassword } = req.body ?? {};
    const result = await saveLojaOwnerPin({
      email,
      targetId: session?.targetId ?? null,
      pin: String(pin ?? ''),
      currentPassword:
        typeof currentPassword === 'string' ? currentPassword : undefined,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao salvar PIN da loja.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/loja/pin/verify', requireAuth, async (req: AuthRequest, res) => {
  const session = req.customSession;
  const email = String(session?.email || req.user?.email || '')
    .trim()
    .toLowerCase();
  if (!email) {
    res.status(401).json({ error: 'Sessão inválida. Faça login novamente.' });
    return;
  }
  try {
    const { pin } = req.body ?? {};
    const result = await verifyLojaOwnerPin({
      email,
      pin: String(pin ?? ''),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'PIN incorreto, tente novamente, ou trocar em configurações com senha de login';
    res.status(status).json({ error: message });
  }
});

app.post('/api/colaborador/change-pin', requireAuth, async (req: AuthRequest, res) => {
  const session = req.customSession;
  const colabKey = String(session?.email || req.body?.colaboradorId || '').trim().toLowerCase();
  try {
    const colaboradorId = Number(
      req.body?.colaboradorId ?? req.customSession?.targetId
    );
    const { currentPassword, newPin6 } = req.body ?? {};
    if (!Number.isInteger(colaboradorId) || colaboradorId <= 0) {
      res.status(400).json({ error: 'Colaborador não identificado.' });
      return;
    }
    const updated = await changeColaboradorSixDigitPin({
      colaboradorId,
      currentPassword: typeof currentPassword === 'string' ? currentPassword : undefined,
      newPin6: String(newPin6 ?? ''),
    });
    clearWrongPasswordAttempts(req, session?.portal || 'ADM', colabKey);
    let token: string | undefined;
    if (req.customSession) {
      token = setPortalSessionCookie(req, res, {
        ...req.customSession,
        senhaNumeric6Changed: true,
      });
    }
    res.json({ ...updated, ...(token ? { token } : {}) });
  } catch (error: unknown) {
    if (error instanceof ValidationError && error.code === 'WRONG_PASSWORD') {
      const strike = recordWrongPasswordAttempt(req, session?.portal || 'ADM', colabKey);
      if (strike.locked) {
        clearPortalSessionCookie(req, res, session?.portal || 'ADM');
        res.status(429).json({
          error:
            'Você errou a senha 3 vezes seguidas. Por segurança (anti-hack), sua sessão foi encerrada. Reinicie o aplicativo.',
          code: 'ANTI_HACK_LOCKOUT',
          locked: true,
          failedAttempts: ANTI_HACK_MAX_ATTEMPTS,
          maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
          retryAfterSeconds: strike.retryAfterSeconds,
        });
        return;
      }
      res.status(400).json({
        error: `Senha atual do colaborador incorreta (${strike.failedAttempts}/${ANTI_HACK_MAX_ATTEMPTS}).`,
        code: 'WRONG_PASSWORD',
        failedAttempts: strike.failedAttempts,
        maxAttempts: ANTI_HACK_MAX_ATTEMPTS,
      });
      return;
    }
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao definir senha de 6 dígitos.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/logout', (req, res) => {
  clearPortalSessionCookie(req, res);
  res.json({ ok: true });
});

app.post('/api/auth/register-portal', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { portal, data } = req.body ?? {};
    if (portal === 'LOJA' || portal === 'ADM') {
      res.status(403).json({
        error:
          portal === 'LOJA'
            ? 'Lojas só podem ser cadastradas pelo Administrador no Painel ADM.'
            : 'Acesso negado. Não é permitido criar conta de ADM por esta rota.',
      });
      return;
    }
    if (portal !== 'CLIENTE' && portal !== 'ENTREGADOR') {
      res.status(400).json({ error: 'Plataforma de cadastro inválida.' });
      return;
    }

    const email = String(req.user?.email || data?.email || '').trim().toLowerCase();
    const result = await registerPortalAccount({
      uid: req.user!.uid,
      email,
      portal,
      data: data ?? {},
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao registrar cadastro.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/send-verification', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { email, tipo, targetId, nome } = req.body ?? {};
    const validTipos: VerificationTipo[] = [
      'USER',
      'CLIENTE',
      'ENTREGADOR',
      'LOJA',
      'ADM',
    ];
    const resolvedTipo: VerificationTipo = validTipos.includes(tipo) ? tipo : 'USER';
    if (resolvedTipo !== 'USER') {
      const callerVerified = Boolean(
        req.user?.email_verified || req.dbUser?.emailVerificado
      );
      if (!callerVerified) {
        res.status(403).json({
          error: 'Verifique seu e-mail e clique no link para confirmar',
          code: 'EMAIL_NOT_VERIFIED',
        });
        return;
      }
    }

    const resolvedEmail =
      resolvedTipo === 'USER'
        ? String(req.user?.email || email || '').trim()
        : String(email || '').trim();

    const result = await issueEmailVerification({
      email: resolvedEmail,
      tipo: resolvedTipo,
      targetId: targetId ? Number(targetId) : null,
      nome: typeof nome === 'string' ? nome.trim() : req.dbUser?.nome || '',
      baseUrl: getBaseUrl(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao enviar e-mail de confirmação.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/verify-code', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { email, tipo, targetId, code } = req.body ?? {};
    const validTipos: VerificationTipo[] = [
      'USER',
      'CLIENTE',
      'ENTREGADOR',
      'LOJA',
      'ADM',
    ];
    const resolvedTipo: VerificationTipo = validTipos.includes(tipo) ? tipo : 'USER';
    if (resolvedTipo !== 'USER') {
      const callerVerified = Boolean(
        req.user?.email_verified || req.dbUser?.emailVerificado
      );
      if (!callerVerified) {
        res.status(403).json({
          error: 'Verifique seu e-mail e clique no link para confirmar',
          code: 'EMAIL_NOT_VERIFIED',
        });
        return;
      }
    }

    const resolvedEmail =
      resolvedTipo === 'USER'
        ? String(req.user?.email || email || '').trim()
        : String(email || '').trim();

    const result = await verifyEmailCode({
      email: resolvedEmail,
      tipo: resolvedTipo,
      targetId: targetId ? Number(targetId) : null,
      code: String(code ?? ''),
      uid: resolvedTipo === 'USER' ? req.user?.uid : null,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao confirmar código de e-mail.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/sync-verification', requireAuth, async (req: AuthRequest, res) => {
  try {
    const fbUser = await adminAuth.getUser(req.user!.uid);
    const verified = Boolean(
      fbUser.emailVerified ||
        req.user?.email_verified ||
        req.dbUser?.emailVerificado
    );
    if (!verified) {
      res.status(400).json({
        verified: false,
        error:
          'Seu e-mail ainda não foi confirmado. Clique no link enviado ou digite o código de 6 dígitos.',
      });
      return;
    }
    await syncVerifiedEmailFromFirebase({
      uid: req.user!.uid,
      email: fbUser.email || req.user?.email || '',
    });
    res.json({ verified: true });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao sincronizar confirmação.';
    res.status(500).json({ error: message });
  }
});

app.get('/api/bootstrap', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!req.customSession) {
      res.status(401).json({ error: 'Não autorizado. Faça login com E-mail ou CPF e Senha.' });
      return;
    }
    const requestedPortal = String(req.query.portal ?? '').trim().toUpperCase();
    if (requestedPortal === 'ADM' && req.customSession.portal !== 'ADM') {
      res.status(403).json({
        error: 'Acesso negado. Faça login com E-mail Administrativo e Senha cadastrados.',
      });
      return;
    }
    if (
      requestedPortal &&
      ['CLIENTE', 'LOJA', 'ENTREGADOR', 'ADM'].includes(requestedPortal) &&
      req.customSession.portal !== 'ADM' &&
      requestedPortal !== req.customSession.portal
    ) {
      res.status(403).json({
        error: 'Acesso negado. Faça login com sua conta cadastrada neste aplicativo.',
      });
      return;
    }
    const callerPortal = req.customSession.portal;
    const allowedCity = req.customSession.isSocio
      ? req.customSession.cidadeTravada
      : undefined;
    const data = await getBootstrapData(callerPortal, {
      allowedCity,
      callerTargetId: req.customSession.targetId ?? null,
    });
    res.json(data);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao carregar dados.';
    res.status(500).json({ error: message });
  }
});

// SISTEMA ANTI-HACK + RECONHECIMENTO FACIAL (ENTREGADOR)
app.post('/api/entregador/security/precheck', async (req, res) => {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const status = await checkEntregadorLockout(email);
    res.json(status);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao verificar bloqueio.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/entregador/security/failed-login', async (req, res) => {
  try {
    const { email, deviceId, deviceInfo, lat, lng } = req.body ?? {};
    const forwarded = req.headers['x-forwarded-for'];
    const ipAddress = Array.isArray(forwarded)
      ? forwarded[0]
      : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket.remoteAddress || '';

    const result = await recordEntregadorFailedPassword({
      email: String(email ?? ''),
      deviceId: typeof deviceId === 'string' ? deviceId : '',
      deviceInfo: typeof deviceInfo === 'string' ? deviceInfo : '',
      ipAddress,
      lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : null,
      lng: typeof lng === 'number' && Number.isFinite(lng) ? lng : null,
    });
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao registrar tentativa.';
    res.status(500).json({ error: message });
  }
});

app.get(
  '/api/signature-review/me',
  requireAuth,
  async (req: AuthRequest, res) => {
    try {
      const session = req.customSession;
      if (
        !session ||
        (session.portal !== 'LOJA' && session.portal !== 'ENTREGADOR') ||
        !session.targetId
      ) {
        res.status(403).json({
          error: 'Análise de assinatura disponível apenas para Loja ou Entregador.',
        });
        return;
      }
      const review = await getSignatureReviewForEntity(
        session.portal,
        session.targetId
      );
      res.json(review);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao consultar análise de assinatura.';
      res.status(500).json({ error: message });
    }
  }
);

app.post(
  '/api/signature-review/resubmit',
  requireAuth,
  async (req: AuthRequest, res) => {
    try {
      const session = req.customSession;
      if (
        !session ||
        (session.portal !== 'LOJA' && session.portal !== 'ENTREGADOR') ||
        !session.targetId
      ) {
        res.status(403).json({
          error: 'Apenas Loja ou Entregador autenticado pode reenviar documentos.',
        });
        return;
      }
      const updated = await resubmitSignatureDocuments({
        portal: session.portal,
        targetId: session.targetId,
        termoAssinadoDataUrl:
          typeof req.body?.termoAssinadoDataUrl === 'string'
            ? req.body.termoAssinadoDataUrl
            : undefined,
        termoAssinadoNome:
          typeof req.body?.termoAssinadoNome === 'string'
            ? req.body.termoAssinadoNome
            : undefined,
        rgIdentidadeDataUrl:
          typeof req.body?.rgIdentidadeDataUrl === 'string'
            ? req.body.rgIdentidadeDataUrl
            : undefined,
        rgIdentidadeNome:
          typeof req.body?.rgIdentidadeNome === 'string'
            ? req.body.rgIdentidadeNome
            : undefined,
        cnhArquivoDataUrl:
          typeof req.body?.cnhArquivoDataUrl === 'string'
            ? req.body.cnhArquivoDataUrl
            : undefined,
        cnhArquivoNome:
          typeof req.body?.cnhArquivoNome === 'string'
            ? req.body.cnhArquivoNome
            : undefined,
        crlvArquivoDataUrl:
          typeof req.body?.crlvArquivoDataUrl === 'string'
            ? req.body.crlvArquivoDataUrl
            : undefined,
        crlvArquivoNome:
          typeof req.body?.crlvArquivoNome === 'string'
            ? req.body.crlvArquivoNome
            : undefined,
      });
      res.json(updated);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao reenviar documentos de assinatura.';
      res.status(status).json({ error: message });
    }
  }
);

app.get(
  '/api/adm/signature-reviews',
  requireAuth,
  async (req: AuthRequest, res) => {
    if (!assertAdmPortalSession(req, res)) return;
    try {
      const list = await listAllSignatureReviewsForAdm();
      res.json(list);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao listar análises de assinatura.';
      res.status(500).json({ error: message });
    }
  }
);

app.patch(
  '/api/adm/signature-reviews/:portal/:targetId',
  requireAuth,
  async (req: AuthRequest, res) => {
    if (!assertAdmPortalSession(req, res)) return;
    try {
      const portalRaw = String(req.params.portal ?? '').trim().toUpperCase();
      if (portalRaw !== 'LOJA' && portalRaw !== 'ENTREGADOR') {
        res.status(400).json({ error: 'Portal inválido para análise de assinatura.' });
        return;
      }
      const targetId = Number(req.params.targetId);
      if (!Number.isInteger(targetId) || targetId <= 0) {
        res.status(400).json({ error: 'ID inválido.' });
        return;
      }
      const status = String(req.body?.status ?? '').trim().toUpperCase();
      if (
        status !== 'EM_ANALISE' &&
        status !== 'APROVADO' &&
        status !== 'PENDENCIA_ASSINATURA'
      ) {
        res.status(400).json({ error: 'Status de análise inválido.' });
        return;
      }
      const updated = await decideSignatureReviewByAdm({
        portal: portalRaw,
        targetId,
        status,
        motivoPendencia:
          typeof req.body?.motivoPendencia === 'string'
            ? req.body.motivoPendencia
            : undefined,
        reviewedBy: getAdmActorName(req),
      });
      res.json(updated);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao atualizar análise de assinatura.';
      res.status(status).json({ error: message });
    }
  }
);

app.get(
  '/api/entregador/security/session-status',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const deviceId = String(req.query.deviceId ?? '').trim();
      const sessionEntId =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId
          ? req.customSession.targetId
          : null;
      const queryEntId = req.query.entregadorId
        ? Number(req.query.entregadorId)
        : null;
      const resolvedEntId =
        sessionEntId ??
        (queryEntId && Number.isInteger(queryEntId) && queryEntId > 0
          ? queryEntId
          : null);
      const email = String(
        req.customSession?.email || req.user?.email || req.dbUser?.email || ''
      ).trim();
      const status = await getEntregadorSecurityStatus({
        email,
        deviceId,
        entregadorId: resolvedEntId,
      });
      res.json(status);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Erro ao checar segurança.';
      res.status(500).json({ error: message });
    }
  }
);

app.post(
  '/api/entregador/security/send-device-code',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const isAdm = isAdmPortalSession(req);
      const sessionEntId =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId
          ? req.customSession.targetId
          : null;
      const bodyEntId = req.body?.entregadorId
        ? Number(req.body.entregadorId)
        : null;
      if (!isAdm && sessionEntId && bodyEntId && bodyEntId !== sessionEntId) {
        res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
        return;
      }
      const verifiedEmail = String(
        req.user?.email || req.customSession?.email || req.dbUser?.email || ''
      )
        .trim()
        .toLowerCase();
      let resolvedEntId = isAdm ? (bodyEntId ?? sessionEntId) : sessionEntId;
      if (!isAdm && !resolvedEntId && bodyEntId && Number.isInteger(bodyEntId) && bodyEntId > 0) {
        const [entRow] = await db
          .select({ id: entregadores.id, email: entregadores.email })
          .from(entregadores)
          .where(eq(entregadores.id, bodyEntId))
          .limit(1);
        if (!entRow || String(entRow.email || '').trim().toLowerCase() !== verifiedEmail) {
          res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
          return;
        }
        resolvedEntId = entRow.id;
      }
      const result = await issueNewDeviceVerificationCode({
        email: verifiedEmail,
        entregadorId: resolvedEntId,
      });
      res.json(result);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error ? error.message : 'Erro ao enviar código.';
      res.status(status).json({ error: message });
    }
  }
);

app.post(
  '/api/entregador/security/verify-device-code',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const { entregadorId, deviceId, code } = req.body ?? {};
      const isAdm = isAdmPortalSession(req);
      const sessionEntId =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId
          ? req.customSession.targetId
          : null;
      const bodyEntId =
        entregadorId && Number.isInteger(Number(entregadorId))
          ? Number(entregadorId)
          : null;
      if (!isAdm && sessionEntId && bodyEntId && bodyEntId !== sessionEntId) {
        res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
        return;
      }
      const verifiedEmail = String(
        req.user?.email || req.customSession?.email || req.dbUser?.email || ''
      )
        .trim()
        .toLowerCase();
      let resolvedEntId = isAdm ? (bodyEntId ?? sessionEntId) : sessionEntId;
      if (!isAdm && !resolvedEntId && bodyEntId && bodyEntId > 0) {
        const [entRow] = await db
          .select({ id: entregadores.id, email: entregadores.email })
          .from(entregadores)
          .where(eq(entregadores.id, bodyEntId))
          .limit(1);
        if (!entRow || String(entRow.email || '').trim().toLowerCase() !== verifiedEmail) {
          res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
          return;
        }
        resolvedEntId = entRow.id;
      }
      const result = await verifyNewDeviceEmailCode({
        email: verifiedEmail,
        entregadorId: resolvedEntId,
        deviceId: String(deviceId ?? ''),
        code: String(code ?? ''),
      });
      res.json(result);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error ? error.message : 'Código inválido.';
      res.status(status).json({ error: message });
    }
  }
);

app.post(
  '/api/entregador/security/verify-face',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const { entregadorId, deviceId, deviceInfo, lat, lng, liveFotoBase64 } =
        req.body ?? {};
      if (!liveFotoBase64 || typeof liveFotoBase64 !== 'string') {
        res.status(400).json({ error: 'Capture a foto do rosto pela câmera frontal.' });
        return;
      }
      const forwarded = req.headers['x-forwarded-for'];
      const ipAddress = Array.isArray(forwarded)
        ? forwarded[0]
        : typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : req.socket.remoteAddress || '';

      const isAdm = isAdmPortalSession(req);
      const sessionEntId =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId
          ? req.customSession.targetId
          : null;
      const bodyEntId =
        entregadorId && Number.isInteger(Number(entregadorId))
          ? Number(entregadorId)
          : null;
      if (!isAdm && sessionEntId && bodyEntId && bodyEntId !== sessionEntId) {
        res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
        return;
      }
      const verifiedEmail = String(
        req.user?.email || req.customSession?.email || req.dbUser?.email || ''
      )
        .trim()
        .toLowerCase();
      let resolvedEntId = isAdm ? (bodyEntId ?? sessionEntId) : sessionEntId;
      if (!isAdm && !resolvedEntId && bodyEntId && bodyEntId > 0) {
        const [entRow] = await db
          .select({ id: entregadores.id, email: entregadores.email })
          .from(entregadores)
          .where(eq(entregadores.id, bodyEntId))
          .limit(1);
        if (!entRow || String(entRow.email || '').trim().toLowerCase() !== verifiedEmail) {
          res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
          return;
        }
        resolvedEntId = entRow.id;
      }
      const result = await verifyEntregadorFaceAndLogin({
        email: verifiedEmail,
        entregadorId: resolvedEntId,
        deviceId: String(deviceId ?? ''),
        deviceInfo: String(deviceInfo ?? ''),
        ipAddress,
        lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : null,
        lng: typeof lng === 'number' && Number.isFinite(lng) ? lng : null,
        liveFotoBase64,
      });
      res.json(result);
    } catch (error: unknown) {
      const msg =
        error instanceof Error ? error.message : 'Erro no reconhecimento facial.';
      const status =
        msg === 'Rosto não reconhecido'
          ? 403
          : error instanceof ValidationError
          ? 400
          : 500;
      res.status(status).json({ error: msg });
    }
  }
);

app.post(
  '/api/entregador/security/verify-camera-code',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const { entregadorId, deviceId, deviceInfo, lat, lng, code } =
        req.body ?? {};
      if (!code || typeof code !== 'string') {
        res.status(400).json({ error: 'Informe o código fornecido pelo ADM.' });
        return;
      }
      const forwarded = req.headers['x-forwarded-for'];
      const ipAddress = Array.isArray(forwarded)
        ? forwarded[0]
        : typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : req.socket.remoteAddress || '';

      const isAdm = isAdmPortalSession(req);
      const sessionEntId =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId
          ? req.customSession.targetId
          : null;
      const bodyEntId =
        entregadorId && Number.isInteger(Number(entregadorId))
          ? Number(entregadorId)
          : null;
      if (!isAdm && sessionEntId && bodyEntId && bodyEntId !== sessionEntId) {
        res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
        return;
      }
      const email = String(req.user?.email || req.dbUser?.email || '').trim().toLowerCase();
      let resolvedEntId = isAdm ? (bodyEntId ?? sessionEntId) : sessionEntId;
      if (!isAdm && !resolvedEntId && bodyEntId && bodyEntId > 0) {
        const [entRow] = await db
          .select({ id: entregadores.id, email: entregadores.email })
          .from(entregadores)
          .where(eq(entregadores.id, bodyEntId))
          .limit(1);
        if (!entRow || String(entRow.email || '').trim().toLowerCase() !== email) {
          res.status(403).json({ error: 'Acesso negado a conta de outro entregador.' });
          return;
        }
        resolvedEntId = entRow.id;
      }
      const result = await verifyEntregadorCameraCodeAndLogin({
        email,
        entregadorId: resolvedEntId,
        deviceId: String(deviceId ?? ''),
        deviceInfo: String(deviceInfo ?? ''),
        ipAddress,
        lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : null,
        lng: typeof lng === 'number' && Number.isFinite(lng) ? lng : null,
        code,
      });
      res.json(result);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error ? error.message : 'Código sem câmera inválido.';
      res.status(status).json({ error: message });
    }
  }
);

app.post(
  '/api/entregadores/:id/security/gerar-codigo-sem-camera',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      if (!assertAdmPortalSession(req, res)) return;
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'ID de entregador inválido.' });
        return;
      }
      if (req.customSession?.isSocio) {
        const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
        if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
      }
      const generated = await generateEntregadorCameraBypassCode(id);
      if (!generated) {
        res.status(404).json({ error: 'Entregador não encontrado.' });
        return;
      }
      res.json(generated);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao gerar código de acesso sem câmera.';
      res.status(500).json({ error: message });
    }
  }
);

app.post(
  '/api/entregadores/:id/security/request-change',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params.id);
      const isAdm = isAdmPortalSession(req);
      const isOwnDriver =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId === id;
      if (!isAdm && !isOwnDriver) {
        res.status(403).json({ error: 'Sem permissão para alterar dados de outro entregador.' });
        return;
      }
      const { campo, novoValor } = req.body ?? {};
      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        (campo !== 'CPF' && campo !== 'FOTO_ROSTO') ||
        typeof novoValor !== 'string'
      ) {
        res.status(400).json({ error: 'Dados de alteração inválidos.' });
        return;
      }
      const result = await requestEntregadorSensitiveChange({
        entregadorId: id,
        campo,
        novoValor,
      });
      res.json(result);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error ? error.message : 'Erro ao solicitar alteração.';
      res.status(status).json({ error: message });
    }
  }
);

app.post(
  '/api/entregadores/:id/security/confirm-change',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params.id);
      const isAdm = isAdmPortalSession(req);
      const isOwnDriver =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId === id;
      if (!isAdm && !isOwnDriver) {
        res.status(403).json({ error: 'Sem permissão para confirmar alteração de outro entregador.' });
        return;
      }
      const { campo, code } = req.body ?? {};
      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        (campo !== 'CPF' && campo !== 'FOTO_ROSTO')
      ) {
        res.status(400).json({ error: 'Parâmetros inválidos.' });
        return;
      }
      const updated = await confirmEntregadorSensitiveChange({
        entregadorId: id,
        campo,
        code: String(code ?? ''),
      });
      res.json(updated);
    } catch (error: unknown) {
      const status = error instanceof ValidationError ? 400 : 500;
      const message =
        error instanceof Error ? error.message : 'Código de confirmação inválido.';
      res.status(status).json({ error: message });
    }
  }
);

app.post(
  '/api/entregadores/:id/security/unlock',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      if (!assertAdmPortalSession(req, res)) return;
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'ID inválido.' });
        return;
      }
      if (req.customSession?.isSocio) {
        const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
        if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
      }
      const updated = await unlockEntregadorSecurity(id);
      if (!updated) {
        res.status(404).json({ error: 'Entregador não encontrado.' });
        return;
      }
      res.json(updated);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Erro ao desbloquear conta.';
      res.status(500).json({ error: message });
    }
  }
);

// ROTAS DE SEGURANÇA & AÇÕES DO ADM
app.get('/api/adm/password-status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const configured = await isAdmMasterPasswordConfigured();
    res.json({ configured });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar senha do ADM.';
    res.status(500).json({ error: message });
  }
});

app.get('/api/adm/password-config', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const cfg = await getAdmPasswordConfig();
    res.json(cfg);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao carregar senha do ADM.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/adm/verify-password', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    await verifyAdmPassword(String(req.body?.password ?? ''));
    res.json({ ok: true });
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 403 : 500;
    const message = error instanceof Error ? error.message : 'Senha ADM incorreta.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/verify-login-password', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    await verifyAdmPassword(String(req.body?.password ?? ''));
    res.json({ ok: true });
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 403 : 500;
    const message = error instanceof Error ? error.message : 'Senha do administrador incorreta.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/set-master-password', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const { currentPassword, emailCode, newPassword } = req.body ?? {};
    const result = await setAdmMasterPassword({
      currentPassword: typeof currentPassword === 'string' ? currentPassword : undefined,
      emailCode: typeof emailCode === 'string' ? emailCode : undefined,
      newPassword: String(newPassword ?? ''),
      admNome: getAdmActorName(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao salvar senha ADM.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/maintenance', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const originHeader = String(req.headers.origin ?? '').trim();
    const expectedHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    if (originHeader && expectedHost) {
      try {
        const originHost = new URL(originHeader).host.toLowerCase();
        if (originHost !== expectedHost) {
          res.status(403).json({ error: 'Origem da requisição não autorizada.' });
          return;
        }
      } catch {
        res.status(403).json({ error: 'Origem da requisição inválida.' });
        return;
      }
    }
    if (!(await assertMaintenanceAuthorized(req, res))) return;
    const active = Boolean(req.body?.active);
    const result = await setMaintenanceMode(active, getAdmActorName(req));
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao alterar modo manutenção.';
    res.status(500).json({ error: message });
  }
});

app.all(
  [
    '/api/adm/maintenance',
    '/api/adm/manutencao',
    '/api/manutencao',
    '/api/maintenance',
    '/api/loja/manutencao',
    '/api/loja/maintenance',
  ],
  (_req, res) => {
    res.status(403).json({
      error: 'Acesso negado ao controle de manutenção.',
    });
  }
);

app.get('/api/adm/backup-lojas', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const allowedCity = req.customSession?.isSocio
      ? String(req.customSession.cidadeTravada ?? '').trim()
      : undefined;
    await createAutomaticProductionBackup('EXPORTACAO_MANUAL_BACKUP_LOJAS');
    const backup = await buildLojasBackupCsv({ allowedCity });
    await logRegistro(
      'BACKUP',
      `Backup CSV de lojas reais exportado por ${getAdmActorName(req)} (${backup.totalLojas} loja(s) · AMBIENTE=${backup.ambiente}).`
    );
    res.json(backup);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao exportar backup das lojas.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/adm/reset-temp-password', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const { entityType, id } = req.body ?? {};
    if (
      !['LOJA', 'ENTREGADOR', 'COLABORADOR', 'SOCIO'].includes(entityType) ||
      !Number.isInteger(Number(id))
    ) {
      res.status(400).json({ error: 'Tipo ou ID inválido.' });
      return;
    }
    const numericId = Number(id);
    if (entityType === 'COLABORADOR' || entityType === 'SOCIO') {
      if (!assertMainAdmOnly(req, res)) return;
    } else if (entityType === 'LOJA') {
      const [row] = await db.select().from(lojas).where(eq(lojas.id, numericId)).limit(1);
      if (row && !assertSocioEntityCity(req, res, row.cidade, row.endereco)) return;
    } else if (entityType === 'ENTREGADOR') {
      const [row] = await db.select().from(entregadores).where(eq(entregadores.id, numericId)).limit(1);
      if (row && !assertSocioEntityCity(req, res, row.cidade, row.endereco)) return;
    }
    const result = await resetEntityTempPassword({
      entityType,
      id: numericId,
      admNome: getAdmActorName(req),
    });
    if (result.email && result.tempPassword) {
      try {
        const fbUser = await adminAuth.getUserByEmail(
          String(result.email).trim().toLowerCase()
        );
        await adminAuth.updateUser(fbUser.uid, {
          password: result.tempPassword,
          emailVerified: true,
        });
      } catch {
        // Ignora se Admin SDK IAM não estiver disponível no projeto externo
      }
    }
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao gerar senha provisória.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/finance/settle', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const { tipo, id, action, amount, admPassword, pin } = req.body ?? {};
    if (
      !['LOJA', 'ENTREGADOR'].includes(tipo) ||
      !['PAGAR', 'RECEBER'].includes(action) ||
      !Number.isInteger(Number(id))
    ) {
      res.status(400).json({ error: 'Dados financeiros inválidos.' });
      return;
    }
    const numericId = Number(id);
    if (tipo === 'LOJA') {
      const [row] = await db.select().from(lojas).where(eq(lojas.id, numericId)).limit(1);
      if (row && !assertSocioEntityCity(req, res, row.cidade, row.endereco)) return;
    } else {
      const [row] = await db.select().from(entregadores).where(eq(entregadores.id, numericId)).limit(1);
      if (row && !assertSocioEntityCity(req, res, row.cidade, row.endereco)) return;
    }
    const updated = await settleEntityFinance({
      tipo,
      id: numericId,
      action,
      amount: amount !== undefined && amount !== null ? Number(amount) : undefined,
      admPassword: typeof admPassword === 'string' ? admPassword : undefined,
      pin: typeof pin === 'string' ? pin : undefined,
      admNome: getAdmActorName(req),
    });
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao liquidar movimentação.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/adm/caixa/pin-status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const configured = await isCaixaPinConfiguredDb();
    res.json({ configured });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao consultar PIN do Caixa.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/adm/caixa/pin', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    if (!req.customSession?.isAdmin || req.customSession?.isSocio) {
      res.status(403).json({ error: 'Acesso restrito ao administrador principal.' });
      return;
    }
    const { currentPin, newPin, confirmPin } = req.body ?? {};
    const result = await alterarPinCaixa({
      currentPin: String(currentPin ?? ''),
      newPin: String(newPin ?? ''),
      confirmPin: confirmPin !== undefined ? String(confirmPin) : undefined,
      admNome: getAdmActorName(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao alterar PIN do Caixa.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/caixa/migrar-entradas', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    if (!req.customSession?.isAdmin || req.customSession?.isSocio) {
      res.status(403).json({ error: 'Acesso restrito ao administrador principal.' });
      return;
    }
    const result = await migrarEntradasAntigasCaixa(getAdmActorName(req));
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao migrar entradas antigas.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/caixa/limpar-saldos', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    if (!req.customSession?.isAdmin || req.customSession?.isSocio) {
      res.status(403).json({ error: 'Acesso restrito ao administrador principal.' });
      return;
    }
    const { pin, confirmacao, zerarClientes } = req.body ?? {};
    const result = await limparSaldosCaixa({
      pin: String(pin ?? ''),
      confirmacao: String(confirmacao ?? ''),
      zerarClientes: Boolean(zerarClientes),
      admNome: getAdmActorName(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao limpar saldos do Caixa.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/caixa/pagar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    if (!req.customSession?.isAdmin || req.customSession?.isSocio) {
      res.status(403).json({ error: 'Acesso restrito ao administrador principal.' });
      return;
    }
    const { tipo, id, valor, formaPagamento, motivo, pin } = req.body ?? {};
    if (!['LOJA', 'ENTREGADOR'].includes(String(tipo)) || !Number.isInteger(Number(id))) {
      res.status(400).json({ error: 'Dados inválidos para pagamento no Caixa.' });
      return;
    }
    const result = await registrarPagamentoCaixa({
      tipo,
      id: Number(id),
      valor: valor !== undefined && valor !== null && valor !== '' ? Number(valor) : undefined,
      formaPagamento: String(formaPagamento ?? 'Pix'),
      motivo: String(motivo ?? ''),
      admNome: getAdmActorName(req),
      pin: String(pin ?? ''),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao registrar pagamento no Caixa.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/caixa/devolver-cliente', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    if (!req.customSession?.isAdmin || req.customSession?.isSocio) {
      res.status(403).json({ error: 'Acesso restrito ao administrador principal.' });
      return;
    }
    const { pedidoId, valor, motivo, formaDevolucao, pin } = req.body ?? {};
    if (!Number.isInteger(Number(pedidoId)) || Number(pedidoId) <= 0) {
      res.status(400).json({ error: 'Pedido inválido para devolução.' });
      return;
    }
    const result = await registrarDevolucaoClienteCaixa({
      pedidoId: Number(pedidoId),
      valor: Number(String(valor ?? '0').replace(',', '.')),
      motivo: String(motivo ?? ''),
      formaDevolucao: String(formaDevolucao ?? 'Pix'),
      admNome: getAdmActorName(req),
      pin: String(pin ?? ''),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao registrar devolução.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/caixa/estornar-devolucao-indevida', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    if (!req.customSession?.isAdmin || req.customSession?.isSocio) {
      res.status(403).json({ error: 'Acesso restrito ao administrador principal.' });
      return;
    }
    const { movId, pedidoId, pin } = req.body ?? {};
    const result = await estornarDevolucaoIndevidaCaixa({
      movId: movId ? String(movId) : undefined,
      pedidoId: pedidoId ? Number(pedidoId) : undefined,
      admNome: getAdmActorName(req),
      pin: String(pin ?? ''),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao estornar devolução indevida.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/entregadores/:id/saldo', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const numericId = Number(req.params.id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      res.status(400).json({ error: 'ID do entregador inválido.' });
      return;
    }
    const { saldoReceber, liberadoReceber, admPassword } = req.body ?? {};
    const parsedSaldoReceber = Number(String(saldoReceber ?? '').replace(',', '.'));
    const parsedLiberadoReceber = Number(String(liberadoReceber ?? '').replace(',', '.'));
    if (!Number.isFinite(parsedSaldoReceber) || !Number.isFinite(parsedLiberadoReceber)) {
      res.status(400).json({ error: 'Valores de saldo inválidos.' });
      return;
    }
    const [row] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, numericId))
      .limit(1);
    if (!row) {
      res.status(404).json({ error: 'Entregador não encontrado.' });
      return;
    }
    if (!assertSocioEntityCity(req, res, row.cidade, row.endereco)) return;

    const updated = await updateEntregadorBalancesByAdm({
      id: numericId,
      saldoReceber: parsedSaldoReceber,
      liberadoReceber: parsedLiberadoReceber,
      admPassword: String(admPassword ?? ''),
      admNome: getAdmActorName(req),
    });
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao atualizar saldo do entregador.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/confirm-user-email', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const { portal, targetId } = req.body ?? {};
    if (
      !['CLIENTE', 'LOJA', 'ENTREGADOR'].includes(portal) ||
      !Number.isInteger(Number(targetId))
    ) {
      res.status(400).json({ error: 'Usuário ou portal inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const nid = Number(targetId);
      if (portal === 'LOJA') {
        const [r] = await db.select().from(lojas).where(eq(lojas.id, nid)).limit(1);
        if (r && !assertSocioEntityCity(req, res, r.cidade, r.endereco)) return;
      } else if (portal === 'ENTREGADOR') {
        const [r] = await db.select().from(entregadores).where(eq(entregadores.id, nid)).limit(1);
        if (r && !assertSocioEntityCity(req, res, r.cidade, r.endereco)) return;
      } else {
        const [r] = await db.select().from(clientes).where(eq(clientes.id, nid)).limit(1);
        if (r && !assertSocioEntityCity(req, res, r.cidade, r.enderecoPadrao)) return;
      }
    }
    const result = await adminConfirmPortalUserEmail({
      portal,
      targetId: Number(targetId),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao confirmar e-mail.';
    res.status(status).json({ error: message });
  }
});

// LOJAS
app.get('/api/lojas', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const isAdm = isAdmPortalSession(req);
    const ownLojaId = req.customSession?.portal === 'LOJA' ? req.customSession.targetId : null;
    const allLojas = await db.select().from(lojas);
    const sanitized = allLojas.map(({ senhaHash: _s, ...safe }) => {
      if (isAdm || (ownLojaId && safe.id === ownLojaId)) {
        return safe;
      }
      return {
        ...safe,
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
        chavePix: '',
        documento: '',
        email: '',
      };
    });
    if (req.customSession?.isSocio && req.customSession.cidadeTravada) {
      const allowed = req.customSession.cidadeTravada;
      res.json(
        sanitized.filter((l) => cityMatchesTarget(l.cidade, l.endereco, allowed))
      );
      return;
    }
    res.json(sanitized);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao listar lojas.';
    res.status(500).json({ error: message });
  }
});

function isSafeStoreLogoUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 2_500_000) return false;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  if (trimmed.startsWith('https://')) return true;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return true;
  }
  return false;
}

app.post('/api/lojas', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const isAdm = isAdmPortalSession(req);
    const isLojaOwnerAddingBranch =
      req.customSession?.portal === 'LOJA' &&
      Boolean(req.body?.isAdditionalBranch);
    if (!isAdm && !isLojaOwnerAddingBranch) {
      res.status(403).json({
        error: 'Acesso negado. Apenas Administradores ou o dono da loja podem cadastrar nova loja.',
      });
      return;
    }
    const {
      nome,
      categoria,
      imagemUrl,
      endereco,
      cidade,
      estado,
      lat,
      lng,
      tempoEntrega,
      taxaEntrega,
      comissaoPct,
      documento,
      email,
      senha,
      chavePix,
      usaEntregadorProprio,
      limitePesoKg,
      planoMensalista,
      cardapio,
    } = req.body ?? {};

    const resolvedEmail = isLojaOwnerAddingBranch
      ? String(req.customSession?.email || req.user?.email || email || '').trim()
      : typeof email === 'string'
        ? email.trim()
        : '';

    if (
      !nome ||
      typeof nome !== 'string' ||
      !nome.trim() ||
      !resolvedEmail
    ) {
      res.status(400).json({
        error: 'Nome e e-mail da loja são obrigatórios.',
      });
      return;
    }

    if (
      isLojaOwnerAddingBranch &&
      (!cidade || typeof cidade !== 'string' || !cidade.trim() || !endereco || typeof endereco !== 'string' || !endereco.trim())
    ) {
      res.status(400).json({
        error: 'Informe a cidade e o endereço completo da nova loja.',
      });
      return;
    }

    const senhaTrimmed = isLojaOwnerAddingBranch
      ? `Branch#${Date.now().toString(36)}`
      : typeof senha === 'string'
        ? senha.trim()
        : '';
    if (!isLojaOwnerAddingBranch && senhaTrimmed.length < 6) {
      res.status(400).json({
        error: 'Cadastre uma senha de pelo menos 6 caracteres para a loja.',
      });
      return;
    }

    if (
      typeof cidade === 'string' &&
      cidade.trim() &&
      !assertSocioEntityCity(
        req,
        res,
        cidade.trim(),
        typeof endereco === 'string' ? endereco : ''
      )
    ) {
      return;
    }

    const parsedLimite =
      limitePesoKg !== undefined && limitePesoKg !== null && limitePesoKg !== ''
        ? Number(limitePesoKg)
        : null;

    const safeImagemUrl =
      typeof imagemUrl === 'string' && isSafeStoreLogoUrl(imagemUrl)
        ? imagemUrl.trim()
        : '';

    const created = await createLoja({
      nome: nome.trim(),
      categoria:
        typeof categoria === 'string' && categoria.trim()
          ? categoria.trim()
          : 'Delivery',
      imagemUrl: safeImagemUrl,
      endereco: typeof endereco === 'string' ? endereco.trim() : '',
      cidade: typeof cidade === 'string' ? cidade.trim() : '',
      estado: typeof estado === 'string' ? estado.trim().toUpperCase() : '',
      lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : undefined,
      lng: typeof lng === 'number' && Number.isFinite(lng) ? lng : undefined,
      tempoEntrega:
        typeof tempoEntrega === 'string' && tempoEntrega.trim()
          ? tempoEntrega.trim()
          : '25-35 min',
      taxaEntrega: Number(taxaEntrega) >= 0 ? Number(taxaEntrega) : 5.0,
      comissaoPct: Number(comissaoPct) >= 0 ? Number(comissaoPct) : DEFAULT_TAXA_LOJA_APP_PCT,
      documento: typeof documento === 'string' ? documento.trim() : '',
      email: resolvedEmail,
      senha: senhaTrimmed,
      createdByAdm: isAdm || isLojaOwnerAddingBranch,
      chavePix: typeof chavePix === 'string' ? chavePix.trim() : '',
      usaEntregadorProprio: false,
      limitePesoKg:
        parsedLimite !== null && Number.isFinite(parsedLimite) && parsedLimite > 0
          ? parsedLimite
          : null,
      planoMensalista: Boolean(planoMensalista),
      cardapio: Array.isArray(cardapio) ? cardapio : undefined,
      admNome: isAdm ? getAdmActorName(req) : resolvedEmail,
    });

    const { senhaHash: _strippedSenhaHash, ...safeCreated } = created;
    res.status(201).json(safeCreated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao criar loja.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/lojas/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de loja inválido.' });
      return;
    }
    const isAdm = isAdmPortalSession(req);
    let isOwnLoja =
      req.customSession?.portal === 'LOJA' && req.customSession.targetId === id;
    if (!isAdm && !isOwnLoja && req.customSession?.portal === 'LOJA') {
      const ownerEmail = String(req.customSession.email || req.user?.email || '')
        .trim()
        .toLowerCase();
      if (ownerEmail) {
        const [targetLojaRow] = await db
          .select()
          .from(lojas)
          .where(eq(lojas.id, id))
          .limit(1);
        if (
          targetLojaRow &&
          String(targetLojaRow.email || '').trim().toLowerCase() === ownerEmail
        ) {
          isOwnLoja = true;
        }
      }
    }
    if (!isAdm && !isOwnLoja) {
      res.status(403).json({
        error: 'Acesso negado. Apenas Administradores ou a própria loja podem editar esta loja.',
      });
      return;
    }
    const {
      ativa,
      climaDeclarado,
      nome,
      endereco,
      cidade,
      estado,
      lat,
      lng,
      comissaoPct,
      imagemUrl,
      chavePix,
      categoria,
      categoriaOutro,
      usaEntregadorProprio,
      limitePesoKg,
      planoMensalista,
      taxaEntregaModo,
      taxaEntregaValor,
      cardapio,
    } = req.body ?? {};

    let sanitizedImagemUrl: string | undefined = undefined;
    if (imagemUrl !== undefined) {
      if (typeof imagemUrl !== 'string' || !isSafeStoreLogoUrl(imagemUrl)) {
        res.status(400).json({
          error: 'Formato de logo inválido. Envie uma imagem PNG, JPG ou WEBP.',
        });
        return;
      }
      sanitizedImagemUrl = imagemUrl.trim();
    }

    let parsedLimite: number | null | undefined = undefined;
    if (limitePesoKg !== undefined) {
      if (limitePesoKg === null || limitePesoKg === '') {
        parsedLimite = null;
      } else {
        const num = Number(limitePesoKg);
        if (!Number.isFinite(num) || num < 0) {
          res.status(400).json({ error: 'Limite de peso inválido.' });
          return;
        }
        parsedLimite = num > 0 ? num : null;
      }
    }

    let parsedTaxaEntregaModo: 'FIXO' | 'PERCENTUAL' | undefined = undefined;
    if (taxaEntregaModo !== undefined) {
      if (taxaEntregaModo !== 'FIXO' && taxaEntregaModo !== 'PERCENTUAL') {
        res.status(400).json({ error: 'Modo de taxa de entrega inválido.' });
        return;
      }
      parsedTaxaEntregaModo = taxaEntregaModo;
    }

    let parsedTaxaEntregaValor: number | undefined = undefined;
    if (taxaEntregaValor !== undefined && taxaEntregaValor !== '') {
      const numVal = Number(taxaEntregaValor);
      if (!Number.isFinite(numVal) || numVal < 0) {
        res.status(400).json({ error: 'Valor da taxa de entrega inválido.' });
        return;
      }
      parsedTaxaEntregaValor = numVal;
    }

    if (req.customSession?.isSocio) {
      const [existingLoja] = await db.select().from(lojas).where(eq(lojas.id, id)).limit(1);
      if (existingLoja && !assertSocioEntityCity(req, res, existingLoja.cidade, existingLoja.endereco)) {
        return;
      }
      if (typeof cidade === 'string' && cidade.trim() && !assertSocioEntityCity(req, res, cidade)) {
        return;
      }
    }

    const parsedClimaLoja =
      climaDeclarado === 'TEMPO_BOM' || climaDeclarado === 'MAU_TEMPO'
        ? climaDeclarado
        : undefined;

    const updated = await updateLojaConfig(id, {
      ...(ativa !== undefined ? { ativa: Boolean(ativa) } : {}),
      ...(parsedClimaLoja ? { climaDeclarado: parsedClimaLoja } : {}),
      requireClimaOnOpen: req.customSession?.portal === 'LOJA',
      ...(typeof nome === 'string' && nome.trim() ? { nome: nome.trim() } : {}),
      ...(typeof endereco === 'string' && endereco.trim() ? { endereco: endereco.trim() } : {}),
      ...(typeof cidade === 'string' ? { cidade: cidade.trim() } : {}),
      ...(typeof estado === 'string' ? { estado: estado.trim().toUpperCase() } : {}),
      ...(typeof lat === 'number' && Number.isFinite(lat) ? { lat } : {}),
      ...(typeof lng === 'number' && Number.isFinite(lng) ? { lng } : {}),
      ...(isAdm && comissaoPct !== undefined && Number.isFinite(Number(comissaoPct))
        ? { comissaoPct: Number(comissaoPct) }
        : {}),
      ...(sanitizedImagemUrl ? { imagemUrl: sanitizedImagemUrl } : {}),
      ...(typeof chavePix === 'string' ? { chavePix: chavePix.trim() } : {}),
      ...(typeof categoria === 'string' ? { categoria: categoria.trim() } : {}),
      ...(typeof categoriaOutro === 'string' ? { categoriaOutro: categoriaOutro.trim() } : {}),
      usaEntregadorProprio: false,
      ...(parsedLimite !== undefined ? { limitePesoKg: parsedLimite } : {}),
      ...(isAdm && planoMensalista !== undefined
        ? { planoMensalista: Boolean(planoMensalista) }
        : {}),
      ...(parsedTaxaEntregaModo !== undefined
        ? { taxaEntregaModo: parsedTaxaEntregaModo }
        : {}),
      ...(parsedTaxaEntregaValor !== undefined
        ? { taxaEntregaValor: parsedTaxaEntregaValor }
        : {}),
      ...(Array.isArray(cardapio) ? { cardapio } : {}),
      admNome: getAdmActorName(req),
    });
    if (!updated) {
      res.status(404).json({ error: 'Loja não encontrada.' });
      return;
    }
    const { senhaHash: _strippedSenhaHash, ...safeUpdated } = updated;
    res.json(safeUpdated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao atualizar loja.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/sync-lojas-geo', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!isAdmPortalSession(req)) {
      res.status(403).json({
        error: 'Acesso negado. Apenas Administradores podem sincronizar localizações reais das lojas.',
      });
      return;
    }
    const result = await syncRegisteredStoresRealLocations();
    res.json(result);
  } catch (error: unknown) {
    console.error('Erro ao sincronizar localizações reais das lojas:', error);
    res.status(500).json({ error: 'Erro ao sincronizar localizações reais das lojas.' });
  }
});

app.post('/api/lojas/:id/aprovar-outro', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    const approved =
      req.body?.approved !== undefined
        ? Boolean(req.body.approved)
        : req.body?.aprovar !== false;
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de loja inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [existingLoja] = await db.select().from(lojas).where(eq(lojas.id, id)).limit(1);
      if (existingLoja && !assertSocioEntityCity(req, res, existingLoja.cidade, existingLoja.endereco)) {
        return;
      }
    }
    const updated = await approveLojaOutroCategory(id, approved);
    if (!updated) {
      res.status(404).json({ error: 'Loja não encontrada.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao aprovar loja.';
    res.status(500).json({ error: message });
  }
});

app.delete('/api/lojas/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!isAdmPortalSession(req)) {
      res.status(403).json({
        error: 'Acesso negado. Apenas Administradores podem excluir lojas.',
      });
      return;
    }
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de loja inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [existingLoja] = await db.select().from(lojas).where(eq(lojas.id, id)).limit(1);
      if (existingLoja && !assertSocioEntityCity(req, res, existingLoja.cidade, existingLoja.endereco)) {
        return;
      }
    }
    const deleted = await deleteLoja(id);
    if (!deleted) {
      res.status(404).json({ error: 'Loja não encontrada.' });
      return;
    }
    res.json(deleted);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao excluir loja.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/lojas/pagar-todas', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const result = await pagarTodasLojas();
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao pagar todas as lojas.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/lojas/:id/pagar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de loja inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [existingLoja] = await db.select().from(lojas).where(eq(lojas.id, id)).limit(1);
      if (existingLoja && !assertSocioEntityCity(req, res, existingLoja.cidade, existingLoja.endereco)) {
        return;
      }
    }
    const updated = await settleEntityFinance({
      tipo: 'LOJA',
      id,
      action: 'PAGAR',
      pin: typeof req.body?.pin === 'string' ? req.body.pin : undefined,
      admPassword: typeof req.body?.admPassword === 'string' ? req.body.admPassword : undefined,
      admNome: getAdmActorName(req),
    });
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao pagar loja.';
    res.status(status).json({ error: message });
  }
});

// ENTREGADORES + GPS
app.post('/api/entregadores/self-register', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const {
      nome,
      telefone,
      cpf,
      cidade,
      estado,
      fotoRosto,
      deviceId,
      cnh,
      crlv,
      pix,
      veiculo,
      tipoVeiculo,
    } = req.body ?? {};

    if (
      !nome ||
      typeof nome !== 'string' ||
      !nome.trim() ||
      !telefone ||
      typeof telefone !== 'string' ||
      !telefone.trim() ||
      !cpf ||
      typeof cpf !== 'string' ||
      !cpf.trim() ||
      !cidade ||
      typeof cidade !== 'string' ||
      !cidade.trim()
    ) {
      res.status(400).json({
        error: 'Informe nome completo, telefone, CPF e cidade.',
      });
      return;
    }

    if (!fotoRosto || typeof fotoRosto !== 'string' || !fotoRosto.trim()) {
      res.status(400).json({
        error: 'Tire uma selfie pela câmera frontal para confirmar que é você mesmo.',
      });
      return;
    }

    const email = String(req.user?.email || req.dbUser?.email || '').trim().toLowerCase();
    const created = await createEntregador({
      nome: nome.trim(),
      telefone: telefone.trim(),
      email,
      cpf: cpf.trim(),
      cidade: cidade.trim(),
      estado: typeof estado === 'string' ? estado.trim().toUpperCase() : '',
      cnh: typeof cnh === 'string' ? cnh.trim() : undefined,
      crlv: typeof crlv === 'string' ? crlv.trim() : undefined,
      pix: typeof pix === 'string' ? pix.trim() : undefined,
      veiculo: typeof veiculo === 'string' && veiculo.trim() ? veiculo.trim() : 'Moto',
      tipoVeiculo: typeof tipoVeiculo === 'string' ? tipoVeiculo.trim().toUpperCase() : 'MOTO',
      fotoRosto,
      deviceId: typeof deviceId === 'string' ? deviceId : undefined,
      selfRegister: true,
    });

    res.status(201).json({ verified: true, entregador: created });
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao cadastrar entregador.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/entregadores', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const {
      nome,
      telefone,
      email,
      cpf,
      senha,
      cnh,
      crlv,
      pix,
      endereco,
      cidade,
      estado,
      veiculo,
      tipoVeiculo,
      fotoRosto,
      deviceId,
      selfRegister,
    } = req.body ?? {};
    const isSelf = Boolean(selfRegister);
    if (!isSelf && !assertAdmPortalSession(req, res)) {
      return;
    }
    if (
      !nome ||
      !telefone ||
      !cpf ||
      typeof nome !== 'string' ||
      typeof cpf !== 'string' ||
      !cidade ||
      typeof cidade !== 'string' ||
      !cidade.trim() ||
      (!isSelf && (!email || typeof email !== 'string'))
    ) {
      res.status(400).json({
        error: isSelf
          ? 'Preencha nome, telefone, CPF, cidade e tire uma selfie.'
          : 'Preencha nome, e-mail, telefone, CPF, cidade e senha do entregador.',
      });
      return;
    }
    if (!isSelf && (typeof senha !== 'string' || senha.trim().length < 6)) {
      res.status(400).json({
        error: 'Cadastre uma senha para o entregador com pelo menos 6 caracteres.',
      });
      return;
    }

    if (!isSelf && !assertSocioEntityCity(req, res, cidade)) {
      return;
    }

    const resolvedEmail =
      typeof email === 'string' && email.trim()
        ? email.trim()
        : String(req.user?.email || req.dbUser?.email || '').trim();

    const created = await createEntregador({
      nome: nome.trim(),
      telefone: String(telefone).trim(),
      email: resolvedEmail,
      cpf: cpf.trim(),
      senha: !isSelf && typeof senha === 'string' ? senha : undefined,
      cnh: typeof cnh === 'string' ? cnh.trim() : undefined,
      crlv: typeof crlv === 'string' ? crlv.trim() : undefined,
      pix: typeof pix === 'string' ? pix.trim() : undefined,
      endereco: typeof endereco === 'string' ? endereco.trim() : undefined,
      cidade: cidade.trim(),
      estado: typeof estado === 'string' ? estado.trim().toUpperCase() : '',
      veiculo: typeof veiculo === 'string' && veiculo.trim() ? veiculo.trim() : 'Moto',
      tipoVeiculo: typeof tipoVeiculo === 'string' ? tipoVeiculo.trim().toUpperCase() : 'MOTO',
      fotoRosto: isSelf && typeof fotoRosto === 'string' ? fotoRosto : undefined,
      deviceId: typeof deviceId === 'string' ? deviceId : undefined,
      selfRegister: isSelf,
      createdByAdm: !isSelf,
      admNome: getAdmActorName(req),
    });

    const { senhaHash: _omitHash, codigoSemCameraHash: _omitCam, ...safeCreated } = created;
    res.status(201).json({
      ...safeCreated,
      dispensaReconhecimentoFacial: !isSelf,
    });
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao cadastrar entregador.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/entregadores/:id/status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body ?? {};
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de entregador inválido.' });
      return;
    }
    if (status !== 'RESERVA' && status !== 'ONLINE' && status !== 'OFFLINE') {
      res.status(400).json({ error: 'Status permitido: RESERVA, ONLINE ou OFFLINE.' });
      return;
    }
    const isAdm = isAdmPortalSession(req);
    const isOwnDriver =
      req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId === id;
    if (status === 'RESERVA' && !isAdm) {
      res.status(403).json({ error: 'Apenas Administradores podem colocar um entregador na reserva.' });
      return;
    }
    if (!isAdm && !isOwnDriver) {
      res.status(403).json({ error: 'Sem permissão para alterar o status de outro entregador.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
      if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
    }
    const updated = await updateEntregadorStatus(id, status, getAdmActorName(req));
    if (!updated) {
      res.status(404).json({ error: 'Entregador não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const statusCode = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao alterar status.';
    res.status(statusCode).json({ error: message });
  }
});

app.post('/api/entregadores/:id/gps', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { gpsAtivo, lat, lng, mocked, accuracy, isSimulated, climaDeclarado } = req.body ?? {};
    if (!Number.isInteger(id) || id <= 0 || typeof gpsAtivo !== 'boolean') {
      res.status(400).json({ error: 'Dados de GPS inválidos.' });
      return;
    }

    if (
      req.customSession &&
      req.customSession.portal !== 'ADM' &&
      (req.customSession.portal !== 'ENTREGADOR' ||
        req.customSession.targetId !== id)
    ) {
      res.status(403).json({
        error: 'Sem permissão para atualizar o GPS de outro entregador.',
      });
      return;
    }

    const parsedLat = lat !== undefined && lat !== null ? Number(lat) : undefined;
    const parsedLng = lng !== undefined && lng !== null ? Number(lng) : undefined;
    const parsedAccuracy =
      accuracy !== undefined && accuracy !== null ? Number(accuracy) : undefined;
    const parsedClima =
      climaDeclarado === 'TEMPO_BOM' || climaDeclarado === 'MAU_TEMPO'
        ? climaDeclarado
        : undefined;

    if (
      parsedLat !== undefined &&
      (!Number.isFinite(parsedLat) || parsedLat < -90 || parsedLat > 90)
    ) {
      res.status(400).json({ error: 'Latitude inválida.' });
      return;
    }
    if (
      parsedLng !== undefined &&
      (!Number.isFinite(parsedLng) || parsedLng < -180 || parsedLng > 180)
    ) {
      res.status(400).json({ error: 'Longitude inválida.' });
      return;
    }

    const updated = await updateEntregadorGps({
      id,
      gpsAtivo,
      lat: parsedLat,
      lng: parsedLng,
      mocked: Boolean(mocked),
      accuracy:
        parsedAccuracy !== undefined && Number.isFinite(parsedAccuracy)
          ? parsedAccuracy
          : undefined,
      isSimulated: Boolean(isSimulated),
      climaDeclarado: parsedClima,
    });
    if (!updated) {
      res.status(404).json({ error: 'Entregador não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    if (error instanceof FakeGpsError) {
      res.status(403).json({
        error: error.message,
        code: 'FAKE_GPS_DETECTED',
        fakeGpsDetected: true,
      });
      return;
    }
    const statusCode = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar GPS.';
    res.status(statusCode).json({ error: message });
  }
});

app.post('/api/entregadores/pagar-todos', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const result = await pagarTodosEntregadores();
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao pagar todos entregadores.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/entregadores/:id/pagar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de entregador inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
      if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
    }
    const updated = await settleEntityFinance({
      tipo: 'ENTREGADOR',
      id,
      action: 'PAGAR',
      pin: typeof req.body?.pin === 'string' ? req.body.pin : undefined,
      admPassword: typeof req.body?.admPassword === 'string' ? req.body.admPassword : undefined,
      admNome: getAdmActorName(req),
    });
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao pagar entregador.';
    res.status(status).json({ error: message });
  }
});

async function loadDriverVehicleChangeRequests(): Promise<
  DriverVehicleChangeRequest[]
> {
  const rows = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, DRIVER_VEHICLE_REQUESTS_CONFIG_KEY))
    .limit(1);
  return parseDriverVehicleChangeRequests(
    rows.map((r) => ({ chave: r.chave, valor: r.valor }))
  );
}

async function saveDriverVehicleChangeRequests(
  requests: DriverVehicleChangeRequest[]
): Promise<void> {
  await saveConfiguracoes([
    {
      chave: DRIVER_VEHICLE_REQUESTS_CONFIG_KEY,
      valor: JSON.stringify(requests.slice(0, 120)),
    },
  ]);
}

function isAdmOrSocioSession(req: AuthRequest): boolean {
  return isMainAdmSession(req) || Boolean(req.customSession?.isSocio);
}

app.patch('/api/entregadores/:id/veiculo', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!isAdmOrSocioSession(req)) {
      res.status(403).json({ error: 'Veículo travado. Peça para o Admin trocar.' });
      return;
    }
    const id = Number(req.params.id);
    const { tipoVeiculo } = req.body ?? {};
    if (!Number.isInteger(id) || id <= 0 || !tipoVeiculo) {
      res.status(400).json({ error: 'Entregador ou veículo inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
      if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
    }
    const updated = await updateEntregadorVehicle({
      id,
      tipoVeiculo: String(tipoVeiculo),
    });
    if (!updated) {
      res.status(404).json({ error: 'Entregador não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar veículo.';
    res.status(500).json({ error: message });
  }
});

// Entregador solicita troca de veículo ao Admin (NÃO altera o veículo até o Admin aprovar)
app.post(
  '/api/entregadores/:id/solicitar-troca-veiculo-cadastro',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params.id);
      const { novoTipoVeiculo, motivo } = req.body ?? {};
      if (!Number.isInteger(id) || id <= 0 || !novoTipoVeiculo) {
        res.status(400).json({ error: 'Informe o novo veículo desejado.' });
        return;
      }
      const isSelfDriver =
        req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId === id;
      if (!isSelfDriver && !isAdmOrSocioSession(req)) {
        res.status(403).json({
          error: 'Acesso negado: você só pode solicitar troca de veículo do seu próprio cadastro.',
        });
        return;
      }

      const [ent] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, id))
        .limit(1);
      if (!ent) {
        res.status(404).json({ error: 'Entregador não encontrado.' });
        return;
      }

      const currentType = normalizeDriverVehicleType(ent.tipoVeiculo || ent.veiculo);
      const requestedType = normalizeDriverVehicleType(String(novoTipoVeiculo));
      if (currentType === requestedType) {
        res.status(400).json({
          error: 'Selecione um veículo diferente do seu veículo atual cadastrado.',
        });
        return;
      }

      const currentLabel = getDriverVehicleDisplayLabel(ent.tipoVeiculo, ent.veiculo);
      const requestedLabel =
        DRIVER_VEHICLE_OPTIONS.find((v) => v.id === requestedType)?.label ??
        requestedType;

      const list = await loadDriverVehicleChangeRequests();
      const filtered = list.filter(
        (item) => !(item.entregadorId === id && item.status === 'PENDENTE')
      );

      const newReq: DriverVehicleChangeRequest = {
        id: `vr_${Date.now()}_${id}`,
        entregadorId: id,
        entregadorNome: ent.nome,
        cidade: ent.cidade || undefined,
        veiculoAtualTipo: currentType,
        veiculoAtualLabel: currentLabel,
        veiculoSolicitadoTipo: requestedType,
        veiculoSolicitadoLabel: requestedLabel,
        motivo: String(motivo ?? '').trim().slice(0, 280),
        status: 'PENDENTE',
        solicitadoEm: new Date().toISOString(),
      };

      await saveDriverVehicleChangeRequests([newReq, ...filtered]);

      try {
        await createNotificacao({
          portal: 'ADM',
          targetId: id,
          cidade: ent.cidade || undefined,
          titulo: `Pedido de troca de veículo — ${ent.nome}`,
          mensagem: `${ent.nome} pediu para trocar de ${currentLabel} para ${requestedLabel}.${
            newReq.motivo ? ` Motivo: ${newReq.motivo}` : ''
          } Aprove ou negue na aba Entregadores.`,
        });
      } catch {
        // Notificação opcional
      }

      res.json({
        request: newReq,
        message: `Pedido enviado ao Admin para trocar de ${currentLabel} para ${requestedLabel}. Enquanto não for aprovado, você continua recebendo corridas de ${currentLabel}.`,
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao solicitar troca de veículo.';
      res.status(500).json({ error: message });
    }
  }
);

// Admin aprova ou nega solicitação de troca de veículo do entregador
app.post(
  '/api/entregadores/troca-veiculo-pedidos/:requestId/decidir',
  requireAuth,
  requireVerifiedEmail,
  async (req: AuthRequest, res) => {
    try {
      if (!isAdmOrSocioSession(req)) {
        res.status(403).json({
          error: 'Apenas o Admin pode aprovar ou negar troca de veículo.',
        });
        return;
      }

      const requestId = String(req.params.requestId || '').trim();
      const decisao = String(req.body?.decisao || '').trim().toUpperCase();
      const observacao = String(req.body?.observacao ?? '').trim().slice(0, 240);

      if (!requestId || (decisao !== 'APROVAR' && decisao !== 'NEGAR')) {
        res.status(400).json({ error: 'Decisão inválida. Use APROVAR ou NEGAR.' });
        return;
      }

      const list = await loadDriverVehicleChangeRequests();
      const idx = list.findIndex((item) => item.id === requestId);
      if (idx === -1) {
        res.status(404).json({ error: 'Solicitação de troca não encontrada.' });
        return;
      }

      const target = list[idx];
      if (target.status !== 'PENDENTE') {
        res.status(400).json({ error: 'Esta solicitação já foi decidida.' });
        return;
      }

      const [ent] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, target.entregadorId))
        .limit(1);

      if (req.customSession?.isSocio && ent) {
        if (!assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
      }

      let updatedDriver = null;
      if (decisao === 'APROVAR') {
        updatedDriver = await updateEntregadorVehicle({
          id: target.entregadorId,
          tipoVeiculo: target.veiculoSolicitadoTipo,
        });
        if (!updatedDriver) {
          res.status(404).json({ error: 'Entregador não encontrado.' });
          return;
        }
      }

      const decidedReq: DriverVehicleChangeRequest = {
        ...target,
        status: decisao === 'APROVAR' ? 'APROVADO' : 'NEGADO',
        decididoEm: new Date().toISOString(),
        decididoPor: getAdmActorName(req),
        observacaoAdmin: observacao || undefined,
      };
      list[idx] = decidedReq;
      await saveDriverVehicleChangeRequests(list);

      try {
        await createNotificacao({
          portal: 'ENTREGADOR',
          targetId: target.entregadorId,
          cidade: ent?.cidade || target.cidade,
          titulo:
            decisao === 'APROVAR'
              ? `Troca de veículo aprovada (${target.veiculoSolicitadoLabel})`
              : 'Pedido de troca de veículo negado',
          mensagem:
            decisao === 'APROVAR'
              ? `O Admin aprovou sua troca para ${target.veiculoSolicitadoLabel}. Seu novo raio de corridas já está ativo.`
              : `O Admin negou sua troca para ${target.veiculoSolicitadoLabel}. Você continua com ${target.veiculoAtualLabel}.${
                  observacao ? ` Motivo: ${observacao}` : ''
                }`,
        });
      } catch {
        // Notificação opcional
      }

      res.json({
        request: decidedReq,
        entregador: updatedDriver,
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao processar solicitação de troca de veículo.';
      res.status(500).json({ error: message });
    }
  }
);

app.patch('/api/entregadores/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de entregador inválido.' });
      return;
    }
    const isAdminCaller = isAdmOrSocioSession(req);
    const isSelfDriver =
      req.customSession?.portal === 'ENTREGADOR' && req.customSession.targetId === id;
    if (!isAdminCaller && !isSelfDriver) {
      res.status(403).json({
        error: 'Acesso negado: você só pode editar seu próprio cadastro de entregador.',
      });
      return;
    }
    const wantsVehicleChange =
      req.body &&
      (req.body.tipoVeiculo !== undefined || req.body.veiculo !== undefined);
    if (wantsVehicleChange && !isAdminCaller) {
      res.status(403).json({ error: 'Veículo travado. Peça para o Admin trocar.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
      if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
      if (
        typeof req.body?.cidade === 'string' &&
        req.body.cidade.trim() &&
        !assertSocioEntityCity(req, res, req.body.cidade)
      ) {
        return;
      }
    }
    const safePayload: Record<string, unknown> = { ...(req.body ?? {}) };
    if (!isAdminCaller) {
      delete safePayload.saldoReceber;
      delete safePayload.saldoDevedor;
      delete safePayload.totalPago;
      delete safePayload.bloqueado;
      delete safePayload.dispensaReconhecimentoFacial;
      delete safePayload.emailVerificado;
      delete safePayload.tipoVeiculo;
      delete safePayload.veiculo;
      delete safePayload.distanciaMaxKm;
      delete safePayload.nivel;
      delete safePayload.inativoAte;
      delete safePayload.motivoSuspensao;
      delete safePayload.naoDevolucoesCount;
      delete safePayload.status;
    }
    const updated = await updateEntregadorAdmin(id, {
      ...safePayload,
      admNome: getAdmActorName(req),
    });
    if (!updated) {
      res.status(404).json({ error: 'Entregador não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar entregador.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/entregadores/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }
    const confirmDelete =
      req.body?.confirmDelete === true ||
      String(req.headers['x-confirm-delete'] ?? '').toLowerCase() === 'true';
    if (!confirmDelete) {
      res.status(400).json({ error: 'Confirmação obrigatória para excluir o entregador.' });
      return;
    }
    const admPassword = String(
      req.body?.admPassword || req.headers['x-adm-password'] || ''
    );
    if (!admPassword.trim()) {
      res.status(403).json({ error: 'Digite a senha do ADM para confirmar a exclusão.' });
      return;
    }
    try {
      await verifyAdmPassword(admPassword);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Senha do ADM incorreta.';
      res.status(403).json({ error: msg });
      return;
    }
    if (req.customSession?.isSocio) {
      const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, id)).limit(1);
      if (ent && !assertSocioEntityCity(req, res, ent.cidade, ent.endereco)) return;
    }
    const deleted = await deleteEntregador(id);
    if (!deleted) {
      res.status(404).json({ error: 'Entregador não encontrado.' });
      return;
    }
    res.json(deleted);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao excluir entregador.';
    res.status(500).json({ error: message });
  }
});

// CLIENTES
app.post('/api/clientes', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const {
      nome,
      telefone,
      cpf,
      email,
      enderecoPadrao,
      lat,
      lng,
      saldoCreditos,
      estradaDeChao,
      cidadeCapital,
    } = req.body ?? {};
    if (!nome || !telefone || !cpf || !email || !enderecoPadrao) {
      res.status(400).json({
        error: 'Nome, e-mail, telefone, CPF e endereço são obrigatórios.',
      });
      return;
    }
    const created = await createCliente({
      nome: String(nome).trim(),
      telefone: String(telefone).trim(),
      cpf: String(cpf).trim(),
      email: String(email).trim(),
      enderecoPadrao: String(enderecoPadrao).trim(),
      lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : undefined,
      lng: typeof lng === 'number' && Number.isFinite(lng) ? lng : undefined,
      saldoCreditos:
        isAdmPortalSession(req) &&
        typeof saldoCreditos === 'number' &&
        Number.isFinite(saldoCreditos)
          ? Math.max(0, saldoCreditos)
          : 0,
      estradaDeChao: Boolean(estradaDeChao),
      cidadeCapital: Boolean(cidadeCapital) && !Boolean(estradaDeChao),
    });

    await issueEmailVerification({
      email: created.email,
      tipo: 'CLIENTE',
      targetId: created.id,
      nome: created.nome,
    });

    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao criar cliente.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/clientes/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de cliente inválido.' });
      return;
    }
    const isSelfCliente =
      req.customSession?.portal === 'CLIENTE' && req.customSession.targetId === id;
    if (!isSelfCliente && !isAdmPortalSession(req)) {
      res.status(403).json({
        error: 'Acesso negado: você só pode editar seu próprio cadastro de cliente.',
      });
      return;
    }
    const isAdmCaller = isAdmPortalSession(req);
    const {
      nome,
      telefone,
      cpf,
      email,
      enderecoPadrao,
      lat,
      lng,
      estradaDeChao,
      cidadeCapital,
    } = req.body ?? {};
    if (isAdmCaller) {
      if (!nome || !telefone || !cpf || !enderecoPadrao) {
        res
          .status(400)
          .json({ error: 'Nome, telefone, CPF e endereço são obrigatórios.' });
        return;
      }
    } else if (
      telefone !== undefined &&
      !String(telefone).trim()
    ) {
      res.status(400).json({ error: 'Telefone é obrigatório.' });
      return;
    } else if (
      enderecoPadrao !== undefined &&
      !String(enderecoPadrao).trim()
    ) {
      res.status(400).json({ error: 'Endereço é obrigatório.' });
      return;
    }
    const updated = await updateCliente(id, {
      ...(isAdmCaller
        ? {
            nome: String(nome).trim(),
            cpf: String(cpf).trim(),
            email: typeof email === 'string' ? email.trim() : undefined,
          }
        : {}),
      ...(telefone !== undefined ? { telefone: String(telefone).trim() } : {}),
      ...(enderecoPadrao !== undefined
        ? { enderecoPadrao: String(enderecoPadrao).trim() }
        : {}),
      lat: typeof lat === 'number' && Number.isFinite(lat) ? lat : undefined,
      lng: typeof lng === 'number' && Number.isFinite(lng) ? lng : undefined,
      ...(estradaDeChao !== undefined
        ? { estradaDeChao: Boolean(estradaDeChao) }
        : {}),
      ...(cidadeCapital !== undefined
        ? { cidadeCapital: Boolean(cidadeCapital) }
        : estradaDeChao !== undefined
        ? { cidadeCapital: false }
        : {}),
    });
    if (!updated) {
      res.status(404).json({ error: 'Cliente não encontrado.' });
      return;
    }
    if (isAdmCaller && !updated.emailVerificado && updated.email) {
      await issueEmailVerification({
        email: updated.email,
        tipo: 'CLIENTE',
        targetId: updated.id,
        nome: updated.nome,
      });
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao atualizar cadastro.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/clientes/:id/flags', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de cliente inválido.' });
      return;
    }
    const isSelfClienteFlags =
      req.customSession?.portal === 'CLIENTE' && req.customSession.targetId === id;
    if (!isSelfClienteFlags && !isAdmPortalSession(req)) {
      res.status(403).json({
        error: 'Acesso negado: você só pode alterar seu próprio endereço.',
      });
      return;
    }
    const { estradaDeChao, cidadeCapital, enderecoPadrao, lat, lng } = req.body ?? {};
    const updated = await updateClienteFlags({
      id,
      ...(estradaDeChao !== undefined ? { estradaDeChao: Boolean(estradaDeChao) } : {}),
      ...(cidadeCapital !== undefined ? { cidadeCapital: Boolean(cidadeCapital) } : {}),
      ...(typeof enderecoPadrao === 'string' ? { enderecoPadrao } : {}),
      ...(typeof lat === 'number' ? { lat } : {}),
      ...(typeof lng === 'number' ? { lng } : {}),
    });
    if (!updated) {
      res.status(404).json({ error: 'Cliente não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar endereço do cliente.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/clientes/:id/corrigir-estrada-chao', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const portal = req.customSession?.portal;
    if (portal !== 'LOJA' && portal !== 'ADM') {
      res.status(403).json({
        error: 'Apenas a loja (com prova) ou o ADM podem corrigir o endereço travado em Estrada de chão.',
      });
      return;
    }
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de cliente inválido.' });
      return;
    }
    const { lojaNome, prova, pedidoId } = req.body ?? {};
    const updated = await corrigirClienteEstradaDeChaoPorLoja({
      clienteId: id,
      lojaNome: String(lojaNome || req.customSession?.nome || 'Loja').trim(),
      prova: String(prova ?? ''),
      pedidoId: pedidoId ? Number(pedidoId) : null,
    });
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao corrigir endereço do cliente.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/clientes/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }
    const confirmDelete =
      req.body?.confirmDelete === true ||
      String(req.headers['x-confirm-delete'] ?? '').toLowerCase() === 'true';
    if (!confirmDelete) {
      res.status(400).json({ error: 'Confirmação obrigatória para excluir o cliente.' });
      return;
    }
    const admPassword = String(
      req.body?.admPassword || req.headers['x-adm-password'] || ''
    );
    if (!admPassword.trim()) {
      res.status(403).json({ error: 'Digite a senha do ADM para confirmar a exclusão.' });
      return;
    }
    try {
      await verifyAdmPassword(admPassword);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Senha do ADM incorreta.';
      res.status(403).json({ error: msg });
      return;
    }
    const [cli] = await db.select().from(clientes).where(eq(clientes.id, id)).limit(1);
    if (!cli) {
      res.status(404).json({ error: 'Cliente não encontrado.' });
      return;
    }
    if (req.customSession?.isSocio) {
      if (!assertSocioEntityCity(req, res, cli.cidade, cli.enderecoPadrao)) return;
    }
    const deleted = await deleteCliente(id);
    if (!deleted) {
      res.status(404).json({ error: 'Cliente não encontrado.' });
      return;
    }
    res.json({ ok: true, deleted });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao excluir cliente.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/clientes/:id/creditos', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const valor = Number(req.body?.valor);
    const origem = String(req.body?.origem ?? '').trim().toUpperCase();
    if (!Number.isInteger(id) || id <= 0 || !Number.isFinite(valor) || valor === 0) {
      res.status(400).json({ error: 'Cliente ou valor de crédito inválido.' });
      return;
    }
    const isAdmCaller =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);

    if (!isAdmCaller) {
      const ownsViaCustomSession =
        req.customSession?.portal === 'CLIENTE' && req.customSession.targetId === id;
      let ownsViaFirebase = false;
      const callerEmail = String(req.user?.email || req.dbUser?.email || '')
        .trim()
        .toLowerCase();
      if (!ownsViaCustomSession && callerEmail) {
        const [cliCheck] = await db
          .select()
          .from(clientes)
          .where(eq(clientes.id, id))
          .limit(1);
        if (cliCheck && String(cliCheck.email || '').trim().toLowerCase() === callerEmail) {
          ownsViaFirebase = true;
        }
      }
      if (!ownsViaCustomSession && !ownsViaFirebase) {
        res.status(403).json({
          error: 'Você só pode movimentar saldo da sua própria conta.',
        });
        return;
      }
      // Cliente NÃO pode adicionar saldo arbitrário pelo endpoint /creditos
      res.status(403).json({
        error:
          'Recarga gratuita desativada. Use recarga via Pix/Cartão ou Cartão Presente BTM.',
      });
      return;
    }
    if (req.customSession?.isSocio) {
      const [cli] = await db.select().from(clientes).where(eq(clientes.id, id)).limit(1);
      if (cli && !assertSocioEntityCity(req, res, cli.cidade, cli.enderecoPadrao)) return;
    }
    const updated = await addClienteCreditos(id, valor);
    if (!updated) {
      res.status(404).json({ error: 'Cliente não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar créditos do cliente.';
    res.status(500).json({ error: message });
  }
});

// ======================== MERCADO PAGO CONFIG & WEBHOOK + CARTEIRA PAGA ========================
function resolvePublicWebhookUrl(req: express.Request): string {
  const envUrl = String(process.env.APP_URL ?? '').trim().replace(/\/+$/, '');
  if (envUrl.startsWith('https://')) {
    return `${envUrl}/api/mercadopago/webhook`;
  }
  const proto = String(req.headers['x-forwarded-proto'] ?? req.protocol ?? 'http')
    .split(',')[0]
    .trim();
  const host = String(req.headers['x-forwarded-host'] ?? req.get('host') ?? '')
    .split(',')[0]
    .trim();
  if (proto === 'https' && host) {
    return `https://${host}/api/mercadopago/webhook`;
  }
  return '';
}

// CORS explícito para chamadas do painel/app (incluindo btmfood.com.br -> backend Cloud Run)
// Registrado ANTES de todas as rotas /api/mercadopago/* (incluindo /public-config) para garantir Access-Control-Allow-Origin no GET
app.use('/api/adm/mercadopago', applyEmailOtpCors);
app.use('/api/mercadopago', applyEmailOtpCors);

// Public config segura para o navegador (apenas Public Key ativa e status — nunca Access Token!)
app.get('/api/mercadopago/public-config', async (_req, res) => {
  try {
    const pub = await getMercadoPagoPublicConfig();
    res.json(pub);
  } catch {
    res.status(500).json({ error: 'Erro ao carregar configuração pública do Mercado Pago.' });
  }
});

async function authenticateMercadoPagoCaller(
  req: AuthRequest,
  res: express.Response,
  options: { requireMainAdm: boolean }
): Promise<{ actorName: string; email: string } | null> {
  // 1. Sessão de portal já emitida pelo servidor
  const portalSession = readPortalSessionFromRequest(req);
  if (portalSession) {
    if (options.requireMainAdm) {
      if (portalSession.portal !== 'ADM' || !portalSession.isAdmin || portalSession.isSocio) {
        res.status(403).json({ error: 'Acesso negado. Esta conta não é administradora.' });
        return null;
      }
    }
    return {
      actorName: portalSession.nome || portalSession.email || 'Usuário BTMFood',
      email: portalSession.email || '',
    };
  }

  // 2. Firebase ID Token verificado criptograficamente via Firebase Admin SDK
  const bearer = extractBearerToken(req);
  if (!bearer || bearer.split('.').length !== 3) {
    res.status(401).json({ error: 'Não autorizado: faça login novamente para continuar.' });
    return null;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(bearer);
    const emailNorm = String(decoded.email ?? '').trim().toLowerCase();
    if (!emailNorm) {
      res.status(401).json({ error: 'Conta sem e-mail identificado.' });
      return null;
    }

    if (options.requireMainAdm) {
      let masterEmail = 'beto.maced@gmail.com';
      try {
        const [admEmailCfg] = await db
          .select({ valor: configuracoes.valor })
          .from(configuracoes)
          .where(eq(configuracoes.chave, 'adm_master_email'))
          .limit(1);
        if (admEmailCfg?.valor?.trim()) {
          masterEmail = admEmailCfg.valor.trim().toLowerCase();
        }
      } catch {
        // fallback para o e-mail master padrão
      }

      if (emailNorm !== masterEmail && emailNorm !== 'beto.maced@gmail.com') {
        res.status(403).json({
          error: 'Acesso negado. Apenas o ADM principal pode configurar ou testar o Mercado Pago.',
        });
        return null;
      }
    }

    return {
      actorName: String(decoded.name || emailNorm.split('@')[0] || 'ADM'),
      email: emailNorm,
    };
  } catch {
    res.status(401).json({ error: 'Sessão expirada, entre novamente.' });
    return null;
  }
}

app.get('/api/adm/mercadopago/config', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: true });
    if (!caller) return;
    const summary = await getMercadoPagoConfigSummary(resolvePublicWebhookUrl(req));
    res.json(summary);
  } catch {
    res.status(500).json({ error: 'Erro ao carregar configuração do Mercado Pago.' });
  }
});

const handleSaveMercadoPagoConfigRoute: express.RequestHandler = async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: true });
    if (!caller) return;
    const modeRaw = String(req.body?.mode ?? '').trim().toUpperCase();
    const mode = modeRaw === 'REAL' ? 'REAL' : modeRaw === 'TESTE' ? 'TESTE' : undefined;
    const summary = await saveMercadoPagoConfig({
      mode,
      testToken: typeof req.body?.testToken === 'string' ? req.body.testToken : undefined,
      prodToken: typeof req.body?.prodToken === 'string' ? req.body.prodToken : undefined,
      clearTestToken: Boolean(req.body?.clearTestToken),
      clearProdToken: Boolean(req.body?.clearProdToken),
      testPublicKey:
        typeof req.body?.testPublicKey === 'string' ? req.body.testPublicKey : undefined,
      prodPublicKey:
        typeof req.body?.prodPublicKey === 'string' ? req.body.prodPublicKey : undefined,
      clearTestPublicKey: Boolean(req.body?.clearTestPublicKey),
      clearProdPublicKey: Boolean(req.body?.clearProdPublicKey),
      admNome: caller.actorName,
      webhookUrl: resolvePublicWebhookUrl(req),
    });
    res.json(summary);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao salvar configuração do Mercado Pago.';
    res.status(status).json({ error: message });
  }
};

app.post('/api/adm/mercadopago/config', handleSaveMercadoPagoConfigRoute);
app.put('/api/adm/mercadopago/config', handleSaveMercadoPagoConfigRoute);
app.patch('/api/adm/mercadopago/config', handleSaveMercadoPagoConfigRoute);

app.post('/api/adm/mercadopago/test-pix', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: true });
    if (!caller) return;
    const valorRaw = req.body?.valor !== undefined ? Number(req.body.valor) : 1;
    const result = await createAdmMercadoPagoTestPix({
      valor: valorRaw,
      admNome: caller.actorName,
      notificationUrl: resolvePublicWebhookUrl(req),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao gerar PIX de teste no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/adm/mercadopago/test-pix/:mpPaymentId/status', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: true });
    if (!caller) return;
    const mpPaymentId = String(req.params.mpPaymentId ?? '').trim();
    const result = await checkAdmMercadoPagoTestPixStatus(mpPaymentId);
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao consultar status do PIX de teste no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/mercadopago/refund', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: true });
    if (!caller) return;
    const mpPaymentId = String(req.body?.mpPaymentId ?? '').trim();
    const idempotencyKey = String(req.body?.idempotencyKey ?? '').trim();
    const pedidoIdRaw = req.body?.pedidoId !== undefined ? Number(req.body.pedidoId) : undefined;
    const amountRaw =
      req.body?.amount !== undefined && req.body?.amount !== null && req.body?.amount !== ''
        ? Number(req.body.amount)
        : undefined;
    const modoRaw =
      req.body?.modo === 'REAL' || req.body?.modo === 'TESTE'
        ? (req.body.modo as 'REAL' | 'TESTE')
        : undefined;

    const result = await refundDirectMercadoPagoPaymentForAdm({
      mpPaymentId,
      idempotencyKey,
      amount: Number.isFinite(amountRaw as number) ? amountRaw : undefined,
      modo: modoRaw,
      pedidoId: Number.isInteger(pedidoIdRaw) && (pedidoIdRaw as number) > 0 ? pedidoIdRaw : undefined,
      admNome: caller.actorName,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao solicitar reembolso no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

// Criação e consulta REAL de PIX no Mercado Pago para pedidos e recargas (token fica estritamente no servidor)
app.post('/api/mercadopago/pix/create', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: false });
    if (!caller) return;
    const amount = Number(req.body?.amount);
    const description = String(req.body?.description ?? 'Pagamento PIX BTMFood');
    const externalReference = String(req.body?.externalReference ?? '');
    const payerEmail =
      typeof req.body?.payerEmail === 'string' && req.body.payerEmail.trim()
        ? req.body.payerEmail.trim()
        : caller.email;
    const result = await createDirectMercadoPagoPixForClient({
      amount,
      description,
      externalReference,
      payerEmail,
      payerFirstName:
        typeof req.body?.payerFirstName === 'string' ? req.body.payerFirstName : undefined,
      payerLastName:
        typeof req.body?.payerLastName === 'string' ? req.body.payerLastName : undefined,
      payerCpf: typeof req.body?.payerCpf === 'string' ? req.body.payerCpf : undefined,
      notificationUrl: resolvePublicWebhookUrl(req),
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao gerar PIX no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

// Criação REAL de pagamento com CARTÃO no Mercado Pago para pedidos (token fica estritamente no servidor)
app.post('/api/mercadopago/card/create', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: false });
    if (!caller) return;
    const amount = Number(req.body?.amount);
    const description = String(req.body?.description ?? 'Pagamento Cartão BTMFood');
    const externalReference = String(req.body?.externalReference ?? '');
    const cardToken = String(req.body?.cardToken ?? '');
    const paymentMethodId = String(req.body?.paymentMethodId ?? '');
    const issuerId = typeof req.body?.issuerId === 'string' ? req.body.issuerId.trim().slice(0, 20) : undefined;
    const installments = req.body?.installments ? Number(req.body.installments) : 1;
    const payerEmail =
      typeof req.body?.payerEmail === 'string' && req.body.payerEmail.trim()
        ? req.body.payerEmail.trim().slice(0, 160)
        : caller.email;
    const rawHeaderDeviceId = req.headers['x-meli-session-id'];
    const headerDeviceId = Array.isArray(rawHeaderDeviceId)
      ? rawHeaderDeviceId[0]
      : typeof rawHeaderDeviceId === 'string'
      ? rawHeaderDeviceId
      : '';
    const deviceSessionId =
      typeof req.body?.deviceSessionId === 'string' && req.body.deviceSessionId.trim()
        ? req.body.deviceSessionId.trim().slice(0, 256)
        : headerDeviceId.trim().slice(0, 256) || undefined;

    const sanitizeAddress = (raw: unknown) => {
      if (!raw || typeof raw !== 'object') return undefined;
      const r = raw as Record<string, unknown>;
      const fullAddress =
        typeof r.fullAddress === 'string' ? r.fullAddress.trim().slice(0, 250) : undefined;
      const zipCode = typeof r.zipCode === 'string' ? r.zipCode.trim().slice(0, 12) : undefined;
      const streetName =
        typeof r.streetName === 'string' ? r.streetName.trim().slice(0, 250) : undefined;
      const streetNumber =
        typeof r.streetNumber === 'string' ? r.streetNumber.trim().slice(0, 12) : undefined;
      const cityName = typeof r.cityName === 'string' ? r.cityName.trim().slice(0, 100) : undefined;
      const stateName = typeof r.stateName === 'string' ? r.stateName.trim().slice(0, 60) : undefined;
      if (!fullAddress && !zipCode && !streetName && !streetNumber && !cityName && !stateName) {
        return undefined;
      }
      return { fullAddress, zipCode, streetName, streetNumber, cityName, stateName };
    };

    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
    const items = rawItems
      .slice(0, 50)
      .map((item: unknown, idx: number) => {
        if (!item || typeof item !== 'object') return null;
        const r = item as Record<string, unknown>;
        const title = String(r.title ?? '').trim().slice(0, 250);
        const quantity = Math.max(1, Math.min(999, Math.round(Number(r.quantity) || 1)));
        const unitPrice = Math.round(Number(r.unitPrice) * 100) / 100;
        if (!title || !Number.isFinite(unitPrice) || unitPrice < 0.01) return null;
        return {
          id: String(r.id ?? `item_${idx + 1}`).trim().slice(0, 64),
          title,
          description: String(r.description ?? title).trim().slice(0, 250),
          categoryId: String(r.categoryId ?? 'food').trim().slice(0, 64),
          quantity,
          unitPrice,
        };
      })
      .filter((it: unknown): it is NonNullable<typeof it> => it !== null);

    const result = await createDirectMercadoPagoCardForClient({
      amount,
      description,
      externalReference,
      cardToken,
      paymentMethodId,
      issuerId,
      installments,
      callerEmail: caller.email,
      savedCardId:
        typeof req.body?.savedCardId === 'string'
          ? req.body.savedCardId.trim().slice(0, 128)
          : undefined,
      payerEmail,
      payerFirstName:
        typeof req.body?.payerFirstName === 'string'
          ? req.body.payerFirstName.trim().slice(0, 60)
          : undefined,
      payerLastName:
        typeof req.body?.payerLastName === 'string'
          ? req.body.payerLastName.trim().slice(0, 60)
          : undefined,
      payerCpf:
        typeof req.body?.payerCpf === 'string' ? req.body.payerCpf.slice(0, 20) : undefined,
      payerPhone:
        typeof req.body?.payerPhone === 'string'
          ? req.body.payerPhone.trim().slice(0, 30)
          : undefined,
      payerAddress: sanitizeAddress(req.body?.payerAddress),
      shippingAddress: sanitizeAddress(req.body?.shippingAddress),
      items,
      deviceSessionId,
      notificationUrl: resolvePublicWebhookUrl(req),
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Pagamento recusado no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

// Cartões salvos reais vinculados ao customer do cliente no Mercado Pago (somente token/ID, bandeira e últimos 4 dígitos)
app.get('/api/mercadopago/customer/cards', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: false });
    if (!caller) return;
    const result = await listSavedMercadoPagoCardsForClient({ email: caller.email });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao carregar cartões salvos.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/mercadopago/customer/cards', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: false });
    if (!caller) return;
    const holderName =
      typeof req.body?.holderName === 'string' ? req.body.holderName.trim().slice(0, 80) : '';
    const nomeParts = (holderName || caller.actorName || 'Cliente BTMFood').trim().split(/\s+/);
    const result = await saveMercadoPagoCardForClient({
      email: caller.email,
      firstName:
        typeof req.body?.firstName === 'string' && req.body.firstName.trim()
          ? req.body.firstName.trim().slice(0, 60)
          : nomeParts[0] || 'Cliente',
      lastName:
        typeof req.body?.lastName === 'string' && req.body.lastName.trim()
          ? req.body.lastName.trim().slice(0, 60)
          : nomeParts.slice(1).join(' ') || 'BTMFood',
      cpf: typeof req.body?.cpf === 'string' ? req.body.cpf.slice(0, 20) : undefined,
      phone: typeof req.body?.phone === 'string' ? req.body.phone.trim().slice(0, 30) : undefined,
      cardToken: String(req.body?.cardToken ?? ''),
      paymentMethodId:
        typeof req.body?.paymentMethodId === 'string'
          ? req.body.paymentMethodId.trim().slice(0, 32)
          : undefined,
      issuerId:
        typeof req.body?.issuerId === 'string' ? req.body.issuerId.trim().slice(0, 20) : undefined,
      holderName: holderName || undefined,
      apelido:
        typeof req.body?.apelido === 'string' ? req.body.apelido.trim().slice(0, 40) : undefined,
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao salvar cartão no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/mercadopago/customer/cards/:cardId', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: false });
    if (!caller) return;
    const cardId = String(req.params.cardId ?? '').trim();
    const result = await deleteSavedMercadoPagoCardForClient({
      email: caller.email,
      cardId,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao excluir cartão salvo.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/adm/mercadopago/sync-payments-status', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: true });
    if (!caller) return;
    const rawPayments = Array.isArray(req.body?.payments) ? req.body.payments : [];
    const payments = rawPayments.slice(0, 30).map((item: unknown) => {
      const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        pedidoId: Number(rec.pedidoId),
        mpPaymentId: String(rec.mpPaymentId ?? '').trim(),
        modo:
          rec.modo === 'REAL' || rec.modo === 'TESTE'
            ? (rec.modo as 'REAL' | 'TESTE')
            : undefined,
      };
    });
    const result = await syncMercadoPagoPaymentsStatusForAdm(payments);
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao sincronizar status de reembolsos no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/mercadopago/pix/:mpPaymentId/status', async (req: AuthRequest, res) => {
  try {
    const caller = await authenticateMercadoPagoCaller(req, res, { requireMainAdm: false });
    if (!caller) return;
    const mpPaymentId = String(req.params.mpPaymentId ?? '').trim();
    const modoQuery = String(req.query?.modo ?? '').trim().toUpperCase();
    const modo = modoQuery === 'REAL' || modoQuery === 'TESTE' ? modoQuery : undefined;
    const result = await checkDirectMercadoPagoPixStatus(mpPaymentId, modo);
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error
        ? error.message
        : 'Erro ao consultar status do pagamento no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

// Webhook oficial do Mercado Pago (verifica o pagamento direto na API do Mercado Pago antes de aprovar pedido ou saldo)
app.get('/api/mercadopago/webhook', (_req, res) => {
  res.status(200).json({ ok: true });
});

function verifyMercadoPagoWebhookSignature(
  req: express.Request,
  dataId: string
): boolean {
  const secret = String(process.env.MERCADOPAGO_WEBHOOK_SECRET ?? '').trim();
  if (!secret) return true;
  const xSignature = String(req.headers['x-signature'] ?? '').trim();
  const xRequestId = String(req.headers['x-request-id'] ?? '').trim();
  if (!xSignature || !dataId) return false;
  let ts = '';
  let v1 = '';
  for (const part of xSignature.split(',')) {
    const [k, v] = part.split('=').map((s) => s.trim());
    if (k === 'ts') ts = v || '';
    if (k === 'v1') v1 = v || '';
  }
  if (!ts || !v1 || !/^[a-f0-9]{64}$/i.test(v1)) return false;
  const manifest = `id:${dataId.toLowerCase()};request-id:${xRequestId};ts:${ts};`;
  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(manifest)
    .digest('hex');
  try {
    return crypto.timingSafeEqual(
      Buffer.from(v1.toLowerCase(), 'hex'),
      Buffer.from(expectedHex, 'hex')
    );
  } catch {
    return false;
  }
}

app.post('/api/mercadopago/webhook', async (req, res) => {
  if (!checkPublicRateLimit(req, res, 'mp-webhook', 180)) return;
  try {
    const queryId =
      (typeof req.query['data.id'] === 'string' && req.query['data.id']) ||
      (typeof req.query.id === 'string' && req.query.id) ||
      '';
    const bodyPaymentId =
      req.body?.payment_id !== undefined && req.body?.payment_id !== null
        ? String(req.body.payment_id)
        : req.body?.data?.payment_id !== undefined && req.body?.data?.payment_id !== null
        ? String(req.body.data.payment_id)
        : '';
    const bodyId =
      req.body?.data?.id !== undefined && req.body?.data?.id !== null
        ? String(req.body.data.id)
        : req.body?.id !== undefined && req.body?.id !== null
        ? String(req.body.id)
        : '';
    const resourceStr = typeof req.body?.resource === 'string' ? req.body.resource : '';
    const resourcePaymentMatch = resourceStr.match(/\/v1\/payments\/(\d{1,30})/i);
    const resourceFallbackMatch = resourceStr.match(/(\d{5,30})$/);
    const extractedFromResource = resourcePaymentMatch
      ? resourcePaymentMatch[1]
      : resourceFallbackMatch
      ? resourceFallbackMatch[1]
      : '';
    const signatureDataId = (queryId || bodyId || bodyPaymentId || extractedFromResource).trim();
    const mpPaymentId = (
      bodyPaymentId ||
      resourcePaymentMatch?.[1] ||
      bodyId ||
      queryId ||
      extractedFromResource
    ).trim();
    if (!verifyMercadoPagoWebhookSignature(req, signatureDataId || mpPaymentId)) {
      res.status(401).json({ error: 'Assinatura de webhook inválida.' });
      return;
    }
    if (mpPaymentId && /^\d{1,30}$/.test(mpPaymentId)) {
      await handleMercadoPagoWebhookPayment(mpPaymentId);
    }
    res.status(200).json({ ok: true });
  } catch {
    res.status(200).json({ ok: true });
  }
});

app.post('/api/carteira/recargas', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const isAdm = isAdmPortalSession(req);
    if (!isAdm && req.customSession?.portal !== 'CLIENTE') {
      res.status(403).json({ error: 'Apenas o cliente titular ou ADM pode recarregar a carteira.' });
      return;
    }
    const clienteId =
      req.customSession?.portal === 'CLIENTE' && req.customSession.targetId
        ? req.customSession.targetId
        : Number(req.body?.clienteId);
    const valor = Number(req.body?.valor);
    const metodo = String(req.body?.metodo ?? '').trim().toUpperCase() as
      | 'PIX'
      | 'CREDITO'
      | 'DEBITO';
    const result = await createWalletTopUp({
      clienteId,
      valor,
      metodo,
      notificationUrl: resolvePublicWebhookUrl(req),
      cardToken: typeof req.body?.cardToken === 'string' ? req.body.cardToken : undefined,
      paymentMethodId:
        typeof req.body?.paymentMethodId === 'string' ? req.body.paymentMethodId : undefined,
      issuerId: typeof req.body?.issuerId === 'string' ? req.body.issuerId : undefined,
      installments: req.body?.installments ? Number(req.body.installments) : 1,
      payerCpf: typeof req.body?.payerCpf === 'string' ? req.body.payerCpf : undefined,
      deviceSessionId:
        typeof req.body?.deviceSessionId === 'string'
          ? req.body.deviceSessionId.trim().slice(0, 256)
          : undefined,
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao processar pagamento de saldo.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/carteira/recargas/:id/status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const paymentId = String(req.params.id ?? '').trim();
    const isAdm = isAdmPortalSession(req);
    if (!isAdm && req.customSession?.portal !== 'CLIENTE') {
      res.status(403).json({ error: 'Apenas o cliente titular ou ADM pode consultar esta recarga.' });
      return;
    }
    const clienteId =
      req.customSession?.portal === 'CLIENTE'
        ? req.customSession.targetId
        : req.query.clienteId
        ? Number(req.query.clienteId)
        : null;
    const result = await syncWalletTopUpStatus({
      paymentId,
      clienteId,
      isAdm,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar status do pagamento PIX.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/carteira/recargas/:id/confirmar-pix', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const paymentId = String(req.params.id ?? '').trim();
    const isAdm = isAdmPortalSession(req);
    if (!isAdm && req.customSession?.portal !== 'CLIENTE') {
      res.status(403).json({ error: 'Apenas o cliente titular ou ADM pode confirmar esta recarga.' });
      return;
    }
    const clienteId =
      req.customSession?.portal === 'CLIENTE'
        ? req.customSession.targetId
        : req.body?.clienteId
        ? Number(req.body.clienteId)
        : null;
    const result = await confirmWalletTopUpPix({
      paymentId,
      clienteId,
      isAdm,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao verificar pagamento PIX.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/cartoes-presente', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    if (!isAdm) {
      res.status(403).json({ error: 'Apenas o ADM pode visualizar os códigos.' });
      return;
    }
    const list = await listGiftCardsBtm();
    res.json(list);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Erro ao listar Cartões Presente BTM.' });
  }
});

app.post('/api/cartoes-presente/gerar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    if (!isAdm) {
      res.status(403).json({ error: 'Apenas o ADM pode gerar Cartões Presente BTM.' });
      return;
    }
    const result = await generateGiftCardsBtm({
      valor: Number(req.body?.valor),
      quantidade: Number(req.body?.quantidade ?? 1),
      criadoPor: getAdmActorName(req),
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao gerar código de Cartão Presente.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/cartoes-presente/:id/status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    if (!isAdm) {
      res.status(403).json({ error: 'Apenas o ADM pode alterar Cartões Presente BTM.' });
      return;
    }
    const updated = await toggleGiftCardBtm({
      id: String(req.params.id ?? ''),
      ativo: Boolean(req.body?.ativo),
      admNome: getAdmActorName(req),
    });
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar Cartão Presente.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/cartoes-presente/resgatar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!isAdmPortalSession(req) && req.customSession?.portal !== 'CLIENTE') {
      res.status(403).json({ error: 'Apenas clientes podem resgatar Cartão Presente.' });
      return;
    }
    const clienteId =
      req.customSession?.portal === 'CLIENTE' && req.customSession.targetId
        ? req.customSession.targetId
        : Number(req.body?.clienteId);
    const result = await redeemGiftCardBtm({
      codigo: String(req.body?.codigo ?? ''),
      clienteId,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao resgatar código.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/clientes/:id/bloquear', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de cliente inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [cli] = await db.select().from(clientes).where(eq(clientes.id, id)).limit(1);
      if (cli && !assertSocioEntityCity(req, res, cli.cidade, cli.enderecoPadrao)) return;
    }
    const updated = await toggleClienteBloqueado(
      id,
      Boolean(req.body?.bloqueado),
      getAdmActorName(req)
    );
    if (!updated) {
      res.status(404).json({ error: 'Cliente não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao alterar bloqueio do cliente.';
    res.status(500).json({ error: message });
  }
});

// COLABORADORES
app.post('/api/colaboradores', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const {
      nome,
      cargo,
      email,
      telefone,
      username,
      cpf,
      dataNascimento,
      endereco,
      password,
      isAdmin,
      permissoes,
    } = req.body ?? {};
    if (!nome || !email) {
      res.status(400).json({ error: 'Nome e e-mail são obrigatórios.' });
      return;
    }
    const created = await createColaborador({
      nome: String(nome).trim(),
      cargo: typeof cargo === 'string' && cargo.trim() ? cargo.trim() : 'Colaborador',
      email: String(email).trim(),
      telefone: typeof telefone === 'string' ? telefone.trim() : '',
      username: typeof username === 'string' ? username.trim() : undefined,
      cpf: typeof cpf === 'string' ? cpf.trim() : undefined,
      dataNascimento: typeof dataNascimento === 'string' ? dataNascimento.trim() : '',
      requireBirthDate: true,
      endereco: typeof endereco === 'string' ? endereco.trim() : undefined,
      password: typeof password === 'string' ? password.trim() : undefined,
      isAdmin: Boolean(isAdmin),
      permissoes: Array.isArray(permissoes) ? permissoes : undefined,
      admNome: getAdmActorName(req),
    });

    if (!created.emailVerificado) {
      await issueEmailVerification({
        email: created.email,
        tipo: 'ADM',
        targetId: created.id,
        nome: created.nome,
        baseUrl: getBaseUrl(req),
      });
    }

    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao cadastrar colaborador.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/colaboradores/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }
    const updated = await updateColaboradorAdmin(id, {
      ...(req.body ?? {}),
      admNome: getAdmActorName(req),
    });
    if (!updated) {
      res.status(404).json({ error: 'Colaborador não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar colaborador.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/colaboradores/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }
    const deleted = await deleteColaborador(id);
    if (!deleted) {
      res.status(404).json({ error: 'Colaborador não encontrado.' });
      return;
    }
    res.json(deleted);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao excluir colaborador.';
    res.status(500).json({ error: message });
  }
});

// CLIMA (Open-Meteo gratuito, sem chave)
app.get('/api/clima', requireAuth, async (req: AuthRequest, res) => {
  try {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      res.status(400).json({ error: 'Coordenadas GPS inválidas para consulta de clima.' });
      return;
    }
    const result = await checkHeavyRainOpenMeteo(lat, lng);
    res.json({
      ...result,
      mensagemBloqueio: result.heavyRain ? HEAVY_RAIN_DIRT_ROAD_MSG : undefined,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar previsão do tempo.';
    res.status(500).json({ error: message });
  }
});

// PEDIDOS
app.post('/api/pedidos/calcular', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const {
      lojaId,
      clienteId,
      destinoLat,
      destinoLng,
      itens,
      tipoEntrega,
      cupomCodigo,
      usarCreditos,
      estradaDeChao,
    } = req.body ?? {};
    if (!Number.isInteger(Number(lojaId))) {
      res.status(400).json({ error: 'Loja inválida para cálculo.' });
      return;
    }

    const quote = await calculatePedidoQuoteServer({
      lojaId: Number(lojaId),
      clienteId: clienteId ? Number(clienteId) : null,
      destinoLat:
        typeof destinoLat === 'number' && Number.isFinite(destinoLat)
          ? destinoLat
          : undefined,
      destinoLng:
        typeof destinoLng === 'number' && Number.isFinite(destinoLng)
          ? destinoLng
          : undefined,
      itens: Array.isArray(itens)
        ? itens.map((it: { id?: string; nome: string; qtd: number; preco?: number; montagemEscolha?: string; opcoesIds?: string[] }) => ({
            id: typeof it.id === 'string' ? it.id : undefined,
            nome: String(it.nome ?? ''),
            qtd: Math.max(1, Number(it.qtd) || 1),
            preco: Number(it.preco) || 0,
            ...(typeof it.montagemEscolha === 'string' ? { montagemEscolha: it.montagemEscolha } : {}),
            ...(Array.isArray(it.opcoesIds) ? { opcoesIds: it.opcoesIds } : {}),
          }))
        : [],
      tipoEntrega: tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA',
      cupomCodigo: typeof cupomCodigo === 'string' ? cupomCodigo : '',
      usarCreditos: Boolean(usarCreditos),
      ...(typeof estradaDeChao === 'boolean' ? { estradaDeChao } : {}),
    });

    res.json(quote);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao calcular pedido.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const {
      lojaId,
      clienteId,
      clienteNome,
      enderecoEntrega,
      destinoLat,
      destinoLng,
      itens,
      formaPagamento,
      parcelasCartao,
      tipoEntrega,
      cupomCodigo,
      status,
      usarCreditos,
      pixChaveUsada,
    } = req.body ?? {};
    const validPayments = ['PIX', 'DINHEIRO', 'CARTAO'];
    const resolvedTipoEntrega = tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA';
    if (
      !Number.isInteger(Number(lojaId)) ||
      !clienteNome ||
      (resolvedTipoEntrega === 'ENTREGA' && !enderecoEntrega) ||
      !Array.isArray(itens) ||
      itens.length === 0 ||
      !validPayments.includes(formaPagamento)
    ) {
      res.status(400).json({
        error: 'Dados do pedido incompletos (loja, endereço, itens e pagamento obrigatórios).',
      });
      return;
    }

    // Trava obrigatória por cidade: pedido de uma cidade NUNCA pode cair na loja de outra cidade
    const [targetLojaForCityCheck] = await db
      .select()
      .from(lojas)
      .where(eq(lojas.id, Number(lojaId)))
      .limit(1);
    const clienteCidadeReq = String(req.body?.cidadeCliente ?? '').trim();
    if (
      targetLojaForCityCheck?.cidade &&
      clienteCidadeReq &&
      !areSameCity(targetLojaForCityCheck.cidade, clienteCidadeReq)
    ) {
      res.status(400).json({
        error: `Esta loja atende apenas a cidade de ${targetLojaForCityCheck.cidade}. Pedidos de ${clienteCidadeReq} não podem ser enviados para outra cidade.`,
      });
      return;
    }

    const resolvedClienteId =
      req.customSession?.portal === 'CLIENTE' && req.customSession.targetId
        ? req.customSession.targetId
        : isAdmPortalSession(req) && clienteId
        ? Number(clienteId)
        : null;
    const created = await createPedido({
      lojaId: Number(lojaId),
      clienteId: resolvedClienteId,
      clienteNome: String(clienteNome).trim(),
      enderecoEntrega: String(enderecoEntrega || 'Retirada no local').trim(),
      destinoLat:
        typeof destinoLat === 'number' && Number.isFinite(destinoLat)
          ? destinoLat
          : undefined,
      destinoLng:
        typeof destinoLng === 'number' && Number.isFinite(destinoLng)
          ? destinoLng
          : undefined,
      itens: itens.map((it: { id?: string; nome: string; qtd: number; preco?: number; montagemEscolha?: string; opcoesIds?: string[] }) => ({
        id: typeof it.id === 'string' ? it.id : undefined,
        nome: String(it.nome),
        qtd: Math.max(1, Number(it.qtd) || 1),
        preco: Math.max(0, Number(it.preco) || 0),
        ...(typeof it.montagemEscolha === 'string' ? { montagemEscolha: it.montagemEscolha } : {}),
        ...(Array.isArray(it.opcoesIds) ? { opcoesIds: it.opcoesIds } : {}),
      })),
      formaPagamento,
      parcelasCartao: parcelasCartao ? Number(parcelasCartao) : 1,
      tipoEntrega: resolvedTipoEntrega,
      cupomCodigo: typeof cupomCodigo === 'string' ? cupomCodigo.trim() : '',
      status:
        status === 'AGUARDANDO_CONFIRMACAO' || status === 'NOVO'
          ? status
          : undefined,
      usarCreditos: Boolean(usarCreditos),
      pixChaveUsada: typeof pixChaveUsada === 'string' ? pixChaveUsada.trim() : undefined,
    });
    if (created?.id) {
      await ensurePedidoCaixaEntradaDb(created.id).catch(() => {});
    }
    if (created?.id && created?.clienteId) {
      void notifyClientePedidoEvent('NOVO', {
        id: created.id,
        clienteId: created.clienteId,
        lojaId: created.lojaId,
      }).catch(() => {});
    }
    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao criar pedido.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/pagamento/pix', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    const clienteId =
      req.customSession?.portal === 'CLIENTE' ? req.customSession.targetId : null;
    const result = await createOrderMercadoPagoPix({
      pedidoId: id,
      clienteId,
      isAdm,
      notificationUrl: resolvePublicWebhookUrl(req),
    });
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao gerar PIX no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/pagamento/cartao', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    const clienteId =
      req.customSession?.portal === 'CLIENTE' ? req.customSession.targetId : null;
    const result = await payOrderWithMercadoPagoCard({
      pedidoId: id,
      clienteId,
      isAdm,
      cardToken: String(req.body?.cardToken ?? ''),
      paymentMethodId: String(req.body?.paymentMethodId ?? ''),
      issuerId: typeof req.body?.issuerId === 'string' ? req.body.issuerId : undefined,
      installments: req.body?.installments ? Number(req.body.installments) : 1,
      payerCpf: typeof req.body?.payerCpf === 'string' ? req.body.payerCpf.slice(0, 20) : undefined,
      payerName:
        typeof req.body?.payerName === 'string' ? req.body.payerName.trim().slice(0, 120) : undefined,
      payerEmail:
        typeof req.body?.payerEmail === 'string'
          ? req.body.payerEmail.trim().slice(0, 160)
          : undefined,
      payerPhone:
        typeof req.body?.payerPhone === 'string'
          ? req.body.payerPhone.trim().slice(0, 30)
          : undefined,
      payerAddress:
        typeof req.body?.payerAddress === 'string'
          ? req.body.payerAddress.trim().slice(0, 250)
          : undefined,
      payerCity:
        typeof req.body?.payerCity === 'string'
          ? req.body.payerCity.trim().slice(0, 100)
          : undefined,
      payerState:
        typeof req.body?.payerState === 'string'
          ? req.body.payerState.trim().slice(0, 60)
          : undefined,
      savedCardId:
        typeof req.body?.savedCardId === 'string'
          ? req.body.savedCardId.trim().slice(0, 128)
          : undefined,
      deviceSessionId:
        typeof req.body?.deviceSessionId === 'string'
          ? req.body.deviceSessionId.trim().slice(0, 256)
          : typeof req.headers['x-meli-session-id'] === 'string'
          ? req.headers['x-meli-session-id'].trim().slice(0, 256)
          : undefined,
      notificationUrl: resolvePublicWebhookUrl(req),
    });
    await ensurePedidoCaixaEntradaDb(id).catch(() => {});
    res.status(201).json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Pagamento recusado no Mercado Pago.';
    res.status(status).json({ error: message });
  }
});

app.get('/api/pedidos/:id/pagamento/status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    const clienteId =
      req.customSession?.portal === 'CLIENTE' ? req.customSession.targetId : null;
    const result = await syncOrderMercadoPagoPaymentStatus({
      pedidoId: id,
      clienteId,
      isAdm,
    });
    await ensurePedidoCaixaEntradaDb(id).catch(() => {});
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao consultar status do pagamento.';
    res.status(status).json({ error: message });
  }
});

// Verifica pagamento diretamente no Mercado Pago (sem confirmação manual falsa)
app.post('/api/pedidos/:id/confirmar-pix', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const isAdm =
      isMainAdmSession(req) ||
      req.customSession?.portal === 'ADM' ||
      Boolean(req.customSession?.isAdmin);
    const clienteId =
      req.customSession?.portal === 'CLIENTE' ? req.customSession.targetId : null;
    const result = await syncOrderMercadoPagoPaymentStatus({
      pedidoId: id,
      clienteId,
      isAdm,
    });
    await ensurePedidoCaixaEntradaDb(id).catch(() => {});
    res.json(result.pedido);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao verificar pagamento do pedido.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/cancelar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const [existing] = await db.select().from(pedidos).where(eq(pedidos.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const isClienteSession = req.customSession?.portal === 'CLIENTE';
    const isAdmCaller = isAdmPortalSession(req);
    if (!isAdmCaller && !isClienteSession) {
      res.status(403).json({ error: 'Apenas o cliente do pedido ou ADM pode usar este cancelamento.' });
      return;
    }
    if (
      isClienteSession &&
      (!req.customSession?.targetId || existing.clienteId !== req.customSession.targetId)
    ) {
      res.status(403).json({ error: 'Você só pode cancelar os seus próprios pedidos.' });
      return;
    }
    const updated = await updatePedidoStatus({
      id,
      status: 'CANCELADO',
      origem: isAdmCaller ? 'ADM' : 'CLIENTE',
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao cancelar pedido.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/pedidos/:id/status', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const {
      status,
      entregadorId,
      entregadorOrigem,
      codigoConfirmacao,
      validarCodigo,
    } = req.body ?? {};
    const validStatuses = [
      'AGUARDANDO_CONFIRMACAO',
      'NOVO',
      'ACEITO',
      'PRONTO',
      'AGUARDANDO_ENTREGADOR',
      'EM_ENTREGA',
      'ENTREGUE',
      'CANCELADO',
    ];
    if (!Number.isInteger(id) || id <= 0 || !validStatuses.includes(status)) {
      res.status(400).json({ error: 'ID ou status de pedido inválido.' });
      return;
    }
    const [beforePedido] = await db
      .select({
        status: pedidos.status,
        clienteId: pedidos.clienteId,
        lojaId: pedidos.lojaId,
        entregadorId: pedidos.entregadorId,
      })
      .from(pedidos)
      .where(eq(pedidos.id, id))
      .limit(1);

    if (!beforePedido) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }

    const resolvedOrigem =
      req.customSession?.portal === 'CLIENTE'
        ? 'CLIENTE'
        : req.customSession?.portal === 'LOJA'
        ? 'LOJA'
        : req.customSession?.portal === 'ENTREGADOR'
        ? 'ENTREGADOR'
        : isAdmPortalSession(req)
        ? 'ADM'
        : null;

    if (!resolvedOrigem) {
      res.status(403).json({ error: 'Sessão sem permissão para alterar status de pedido.' });
      return;
    }

    if (resolvedOrigem === 'CLIENTE') {
      if (
        !req.customSession?.targetId ||
        beforePedido.clienteId !== req.customSession.targetId
      ) {
        res.status(403).json({ error: 'Você só pode alterar o seu próprio pedido.' });
        return;
      }
      if (status !== 'CANCELADO') {
        res.status(403).json({ error: 'Clientes só podem cancelar seus próprios pedidos.' });
        return;
      }
    } else if (resolvedOrigem === 'LOJA') {
      if (
        !req.customSession?.targetId ||
        beforePedido.lojaId !== req.customSession.targetId
      ) {
        res.status(403).json({ error: 'Você só pode alterar pedidos da sua própria loja.' });
        return;
      }
    } else if (resolvedOrigem === 'ENTREGADOR') {
      if (!req.customSession?.targetId) {
        res.status(403).json({ error: 'Sessão de entregador inválida.' });
        return;
      }
      if (status !== 'EM_ENTREGA' && status !== 'ENTREGUE') {
        res.status(403).json({ error: 'Entregadores só podem aceitar ou finalizar entregas.' });
        return;
      }
      if (
        beforePedido.entregadorId !== null &&
        beforePedido.entregadorId !== req.customSession.targetId
      ) {
        res.status(403).json({ error: 'Este pedido está atribuído a outro entregador.' });
        return;
      }
    }

    const resolvedEntregadorId =
      resolvedOrigem === 'ENTREGADOR' && req.customSession?.targetId
        ? req.customSession.targetId
        : entregadorId !== undefined && entregadorId !== null
        ? Number(entregadorId)
        : undefined;

    const updated = await updatePedidoStatus({
      id,
      status,
      entregadorId: resolvedEntregadorId,
      entregadorOrigem:
        entregadorOrigem === 'PROPRIO' || entregadorOrigem === 'APP'
          ? entregadorOrigem
          : undefined,
      codigoConfirmacao:
        typeof codigoConfirmacao === 'string' ? codigoConfirmacao : undefined,
      validarCodigo: Boolean(validarCodigo),
      origem: resolvedOrigem,
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }

    await ensurePedidoCaixaEntradaDb(updated.id).catch(() => {});

    if (updated.clienteId && beforePedido?.status !== updated.status) {
      if (updated.status === 'ACEITO') {
        void notifyClientePedidoEvent('ACEITO', {
          id: updated.id,
          clienteId: updated.clienteId,
          lojaId: updated.lojaId,
        }).catch(() => {});
      } else if (updated.status === 'EM_ENTREGA') {
        void notifyClientePedidoEvent('EM_ENTREGA', {
          id: updated.id,
          clienteId: updated.clienteId,
          lojaId: updated.lojaId,
        }).catch(() => {});
      } else if (updated.status === 'ENTREGUE') {
        void notifyClientePedidoEvent('ENTREGUE', {
          id: updated.id,
          clienteId: updated.clienteId,
          lojaId: updated.lojaId,
        }).catch(() => {});
      }
    }

    if (
      beforePedido?.status !== updated.status &&
      (updated.status === 'AGUARDANDO_ENTREGADOR' || updated.status === 'PRONTO') &&
      updated.entregadorOrigem !== 'PROPRIO'
    ) {
      void notifyEntregadoresNovoPedido({
        id: updated.id,
        lojaId: updated.lojaId,
        entregadorId: updated.entregadorId ?? null,
        bairro: updated.enderecoEntrega ?? null,
      }).catch(() => {});
    }

    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar pedido.';
    res.status(400).json({ error: message });
  }
});

app.post('/api/pedidos/:id/chamar-entregador', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    if (
      req.customSession &&
      req.customSession.portal !== 'LOJA' &&
      req.customSession.portal !== 'ADM'
    ) {
      res.status(403).json({
        error: 'Apenas a loja ou o administrador pode chamar entregador.',
      });
      return;
    }
    if (
      req.customSession?.portal === 'LOJA' &&
      req.customSession.targetId
    ) {
      const [existing] = await db
        .select({ lojaId: pedidos.lojaId })
        .from(pedidos)
        .where(eq(pedidos.id, id))
        .limit(1);
      if (!existing) {
        res.status(404).json({ error: 'Pedido não encontrado.' });
        return;
      }
      if (existing.lojaId !== req.customSession.targetId) {
        res.status(403).json({
          error: 'Você só pode chamar entregador para pedidos da sua própria loja.',
        });
        return;
      }
    }
    const updated = await chamarEntregadorPedido(id);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    void notifyEntregadoresNovoPedido({
      id: updated.id,
      lojaId: updated.lojaId,
      entregadorId: updated.entregadorId ?? null,
      bairro: updated.enderecoEntrega ?? null,
    }).catch(() => {});
    res.json(updated);
  } catch (error: unknown) {
    const statusCode = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao chamar entregador.';
    res.status(statusCode).json({ error: message });
  }
});

app.post('/api/pedidos/:id/expirar-chamada', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const [existing] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const ownsLoja =
      req.customSession?.portal === 'LOJA' && req.customSession.targetId === existing.lojaId;
    if (!isAdmPortalSession(req) && !ownsLoja) {
      res.status(403).json({ error: 'Apenas a loja do pedido ou ADM pode expirar a chamada.' });
      return;
    }
    const force = Boolean(req.body?.force);
    const updated = await reverterChamadaEntregadorSeExpirada(id, force);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar chamada do entregador.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/pedidos/:id/recusar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    const isLoja = req.customSession?.portal === 'LOJA' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver && !isLoja) {
      res.status(403).json({ error: 'Sem permissão para recusar esta chamada.' });
      return;
    }
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : Number(req.body?.entregadorId);
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(entregadorId) || entregadorId <= 0) {
      res.status(400).json({ error: 'Pedido ou entregador inválido.' });
      return;
    }
    if (isLoja) {
      const [p] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
      if (p && p.lojaId !== req.customSession!.targetId) {
        res.status(403).json({ error: 'Acesso negado para pedido de outra loja.' });
        return;
      }
    }
    const updated = await recusarPedidoEntregador(id, entregadorId);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao recusar pedido.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/pedidos/:id/timeout-aceite', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    const isLoja = req.customSession?.portal === 'LOJA' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver && !isLoja) {
      res.status(403).json({ error: 'Sem permissão para repassar esta chamada.' });
      return;
    }
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : Number(req.body?.entregadorId);
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(entregadorId) || entregadorId <= 0) {
      res.status(400).json({ error: 'Pedido ou entregador inválido.' });
      return;
    }
    if (isLoja) {
      const [p] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
      if (p && p.lojaId !== req.customSession!.targetId) {
        res.status(403).json({ error: 'Acesso negado para pedido de outra loja.' });
        return;
      }
    }
    const updated = await timeoutAceitePedido(id, entregadorId);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao repassar pedido por tempo esgotado.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/pedidos/:id/reconvocar-entregador', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    const isLoja = req.customSession?.portal === 'LOJA' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver && !isLoja) {
      res.status(403).json({ error: 'Sem permissão para reconvocar entregador.' });
      return;
    }
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : Number(req.body?.entregadorId ?? 0);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Pedido inválido.' });
      return;
    }
    const updated = await reconvocarEntregadorPedido(id, entregadorId);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao reconvocar entregador.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/pedidos/:id/coletado', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    const isLoja = req.customSession?.portal === 'LOJA' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver && !isLoja) {
      res.status(403).json({ error: 'Apenas o entregador designado, a loja ou ADM pode confirmar coleta.' });
      return;
    }
    if (isLoja) {
      const [p] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
      if (p && p.lojaId !== req.customSession!.targetId) {
        res.status(403).json({ error: 'Acesso negado para pedido de outra loja.' });
        return;
      }
    }
    const rawEntregadorId = req.body?.entregadorId;
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : rawEntregadorId !== undefined && rawEntregadorId !== null
      ? Number(rawEntregadorId)
      : null;
    const updated = await confirmarColetaPedidoLoja(
      id,
      entregadorId && Number.isInteger(entregadorId) ? entregadorId : null
    );
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    if (updated.clienteId) {
      void notifyClientePedidoEvent('EM_ENTREGA', {
        id: updated.id,
        clienteId: updated.clienteId,
        lojaId: updated.lojaId,
      }).catch(() => {});
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao confirmar retirada na loja.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/solicitar-troca-veiculo', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver) {
      res.status(403).json({ error: 'Apenas o entregador da corrida ou ADM pode solicitar repasse.' });
      return;
    }
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : Number(req.body?.entregadorId);
    const motivo = typeof req.body?.motivo === 'string' ? req.body.motivo.trim() : '';
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(entregadorId) || entregadorId <= 0) {
      res.status(400).json({ error: 'Pedido ou entregador inválido.' });
      return;
    }
    const updated = await solicitarTrocaVeiculoPedido({
      pedidoId: id,
      entregadorId,
      motivo,
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao solicitar repasse ao Suporte.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/suporte-troca-veiculo', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    const { acao, novoEntregadorId, observacao } = req.body ?? {};
    if (
      !Number.isInteger(id) ||
      id <= 0 ||
      (acao !== 'APROVAR' && acao !== 'RECUSAR')
    ) {
      res.status(400).json({ error: 'Dados inválidos para decisão do Suporte.' });
      return;
    }
    const updated = await resolverTrocaVeiculoSuporte({
      pedidoId: id,
      acao,
      novoEntregadorId:
        novoEntregadorId !== undefined && novoEntregadorId !== null
          ? Number(novoEntregadorId)
          : undefined,
      observacao: typeof observacao === 'string' ? observacao : undefined,
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao resolver repasse de veículo.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/chegou-cliente', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver) {
      res.status(403).json({ error: 'Apenas o entregador designado ou ADM pode registrar chegada.' });
      return;
    }
    const rawEnt = req.body?.entregadorId;
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : rawEnt !== undefined && rawEnt !== null
      ? Number(rawEnt)
      : null;
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const rawLat = req.body?.lat;
    const rawLng = req.body?.lng;
    const updated = await marcarChegadaClientePedido(
      id,
      entregadorId && Number.isInteger(entregadorId) ? entregadorId : null,
      {
        lat: typeof rawLat === 'number' ? rawLat : null,
        lng: typeof rawLng === 'number' ? rawLng : null,
      }
    );
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    if (updated.clienteId) {
      void notifyClientePedidoEvent('CHEGOU', {
        id: updated.id,
        clienteId: updated.clienteId,
        lojaId: updated.lojaId,
      }).catch(() => {});
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao registrar chegada no cliente.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/iniciar-devolucao', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver) {
      res.status(403).json({ error: 'Apenas o entregador designado ou ADM pode iniciar devolução.' });
      return;
    }
    const rawEnt = req.body?.entregadorId;
    const entregadorId = isDriver
      ? Number(req.customSession!.targetId)
      : rawEnt !== undefined && rawEnt !== null
      ? Number(rawEnt)
      : null;
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const updated = await iniciarDevolucaoPedido(
      id,
      entregadorId && Number.isInteger(entregadorId) ? entregadorId : null
    );
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao iniciar devolução do pedido.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/resolver-devolucao', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { resultado, observacao } = req.body ?? {};
    if (
      !Number.isInteger(id) ||
      id <= 0 ||
      (resultado !== 'DEVOLVIDO' && resultado !== 'NAO_DEVOLVIDO')
    ) {
      res.status(400).json({ error: 'Dados inválidos para encerrar devolução.' });
      return;
    }
    const [existing] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const ownsLoja =
      req.customSession?.portal === 'LOJA' && req.customSession.targetId === existing.lojaId;
    if (!isAdmPortalSession(req) && !ownsLoja) {
      res.status(403).json({ error: 'Apenas a loja do pedido ou ADM pode resolver a devolução.' });
      return;
    }
    const updated = await confirmarDevolucaoPedido({
      pedidoId: id,
      resultado,
      observacao: typeof observacao === 'string' ? observacao : undefined,
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao processar devolução.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/pedidos/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const [existing] = await db.select().from(pedidos).where(eq(pedidos.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const ownsLoja =
      req.customSession?.portal === 'LOJA' && req.customSession.targetId === existing.lojaId;
    if (!isAdmPortalSession(req) && !ownsLoja) {
      res.status(403).json({ error: 'Apenas a loja do pedido ou ADM pode excluir o pedido.' });
      return;
    }
    if (
      req.customSession?.portal === 'LOJA' &&
      existing.tipoEntrega !== 'RETIRADA' &&
      existing.entregadorOrigem !== 'PROPRIO' &&
      (existing.status === 'EM_ENTREGA' ||
        existing.entregadorId !== null ||
        Boolean(existing.coletadoLojaEm))
    ) {
      res.status(400).json({
        error: 'Entrega em andamento com o entregador, aguarde ele finalizar',
      });
      return;
    }
    const deleted = await deletePedido(id);
    if (!deleted) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(deleted);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao excluir pedido.';
    res.status(500).json({ error: message });
  }
});

// TERMOS EDITÁVEIS (leitura pública para telas de cadastro e PDF)
app.get('/api/public/termos', async (_req, res) => {
  try {
    const rows = await db.select().from(configuracoes);
    const findVal = (key: string) =>
      String(rows.find((r) => r.chave === key)?.valor ?? '').trim();
    res.json({
      cliente: findVal('termo_digital_cliente'),
      loja: findVal('termo_escrito_loja'),
      entregador: findVal('termo_escrito_entregador'),
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao carregar termos do app.';
    res.status(500).json({ error: message });
  }
});

// CONFIGURAÇÕES
app.post('/api/configuracoes', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const { items } = req.body ?? {};
    if (!Array.isArray(items)) {
      res.status(400).json({ error: 'Formato inválido de configurações.' });
      return;
    }
    const SERVER_SECRET_CONFIG_KEYS = new Set([
      'btm_caixa_pin_hash_v1',
      'adm_master_senha_hash',
      'adm_master_email',
      'btm_caixa_pin_v1',
      'caixa_pin_seguranca',
      'pix_privacy_random_key_v1',
      'mp_access_token_test_enc',
      'mp_access_token_prod_enc',
    ]);
    const sanitized = items
      .filter((i) => typeof i?.chave === 'string' && typeof i?.valor === 'string')
      .map((i) => ({ chave: i.chave.trim(), valor: i.valor.trim() }))
      .filter((i) => i.chave.length > 0 && !SERVER_SECRET_CONFIG_KEYS.has(i.chave));

    for (const item of sanitized) {
      if (
        item.chave === 'termo_digital_cliente' ||
        item.chave === 'termo_escrito_loja' ||
        item.chave === 'termo_escrito_entregador'
      ) {
        if (item.valor.length > 20000) {
          res.status(400).json({
            error: 'O texto do termo excede o limite máximo de 20.000 caracteres.',
          });
          return;
        }
      }
      if (item.chave === 'chave_pix_plataforma') {
        if (isEmailLikePixKey(item.valor)) {
          res.status(400).json({
            error:
              'Por privacidade, não é permitido usar e-mail como Chave PIX. Use apenas uma chave aleatória gerada pelo app.',
          });
          return;
        }
        if (!item.valor) {
          item.valor = generateRandomBtmPixKey();
        }
      }
      if (item.chave === 'nome_recebedor_pix' && isEmailLikePixKey(item.valor)) {
        res.status(400).json({
          error:
            'Por privacidade, não use e-mail pessoal no nome do recebedor PIX.',
        });
        return;
      }
      if (
        item.chave === 'taxa_entregador_app_pct' ||
        item.chave === 'taxa_loja_app_pct'
      ) {
        const parsed = Number(item.valor.replace(',', '.'));
        if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100) {
          res.status(400).json({
            error:
              'As taxas percentuais do app devem ser números entre 0 e 100.',
          });
          return;
        }
        item.valor = String(Math.round(parsed * 100) / 100);
      }
      if (
        item.chave === 'entregador_app_taxa_inicial' ||
        item.chave === 'entregador_app_valor_km' ||
        item.chave === 'piso_minimo_entregador'
      ) {
        const parsed = Number(item.valor.replace(',', '.'));
        if (!Number.isFinite(parsed) || parsed < 0 || parsed > 500) {
          res.status(400).json({
            error:
              'Os valores de entrega do app (taxa inicial, valor por km e piso mínimo do entregador) devem ser números válidos entre 0 e 500.',
          });
          return;
        }
        item.valor = String(Math.round(parsed * 100) / 100);
      }
      if (
        item.chave === 'raio_entregador_km' ||
        item.chave === 'cobertura_entrega_km'
      ) {
        const parsedKm = normalizeOptionalCoverageKm(item.valor);
        if (parsedKm === null) {
          res.status(400).json({
            error: 'Distância de cobertura inválida. Informe um valor entre 1 e 100 km.',
          });
          return;
        }
        item.valor = String(parsedKm);
      }
      if (
        item.chave === 'veiculo_km_bicicleta' ||
        item.chave === 'veiculo_km_moto'
      ) {
        const parsedVehicleKm = normalizeVehicleCoverageKm(item.valor);
        if (parsedVehicleKm === null) {
          res.status(400).json({
            error: 'Alcance por veículo inválido. Informe um valor entre 0,5 e 100 km.',
          });
          return;
        }
        item.valor = String(parsedVehicleKm);
      }
    }

    const saved = await saveConfiguracoes(sanitized);
    res.json(saved);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao salvar configurações.';
    res.status(500).json({ error: message });
  }
});

// SUPORTE — ROBÔ INTELIGENTE (GEMINI SERVER-SIDE)
const supportRobotRateBucket = new Map<string, { count: number; resetAt: number }>();

app.post('/api/suporte/robo', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const clientIp =
      String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? 'local')
        .split(',')[0]
        .trim() || 'local';
    const now = Date.now();
    const bucket = supportRobotRateBucket.get(clientIp);
    if (bucket && bucket.resetAt > now) {
      if (bucket.count >= 35) {
        res.status(429).json({
          error:
            'Muitas mensagens em pouco tempo. Aguarde alguns instantes ou fale com a equipe humana.',
        });
        return;
      }
      bucket.count += 1;
    } else {
      supportRobotRateBucket.set(clientIp, { count: 1, resetAt: now + 5 * 60 * 1000 });
      if (supportRobotRateBucket.size > 500) {
        for (const [k, v] of supportRobotRateBucket.entries()) {
          if (v.resetAt <= now) supportRobotRateBucket.delete(k);
        }
      }
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const message = String(body.message ?? '').trim();
    if (!message || message.length > 1500) {
      res.status(400).json({ error: 'Escreva uma mensagem válida para o robô de suporte.' });
      return;
    }

    const rawOrigem = String(body.origem ?? 'CLIENTE').toUpperCase();
    const origem: SupportPortalOrigin =
      rawOrigem === 'LOJA' || rawOrigem === 'ENTREGADOR' ? rawOrigem : 'CLIENTE';

    const rawCtx = (body.contexto && typeof body.contexto === 'object'
      ? body.contexto
      : {}) as Record<string, unknown>;

    const pedidosRecentes = Array.isArray(rawCtx.pedidosRecentes)
      ? rawCtx.pedidosRecentes
          .slice(0, 6)
          .map((item) => {
            const o = (item && typeof item === 'object'
              ? item
              : {}) as Record<string, unknown>;
            return {
              id: Number(o.id) || 0,
              status: String(o.status ?? '').slice(0, 40),
              lojaNome: o.lojaNome ? String(o.lojaNome).slice(0, 80) : undefined,
              valorTotal:
                o.valorTotal !== undefined ? String(o.valorTotal).slice(0, 20) : undefined,
              valorEntregador:
                o.valorEntregador !== undefined
                  ? String(o.valorEntregador).slice(0, 20)
                  : undefined,
              formaPagamento: o.formaPagamento
                ? String(o.formaPagamento).slice(0, 30)
                : undefined,
              tipoEntrega: o.tipoEntrega ? String(o.tipoEntrega).slice(0, 20) : undefined,
            };
          })
          .filter((p) => p.id > 0)
      : undefined;

    const context: SupportUserContext = {
      origem,
      nome: String(body.nome ?? rawCtx.nome ?? 'Usuário BTMFood').trim().slice(0, 100),
      saldoCarteira:
        rawCtx.saldoCarteira !== undefined
          ? String(rawCtx.saldoCarteira).slice(0, 20)
          : undefined,
      saldoReceber:
        rawCtx.saldoReceber !== undefined
          ? String(rawCtx.saldoReceber).slice(0, 20)
          : undefined,
      statusConta: rawCtx.statusConta ? String(rawCtx.statusConta).slice(0, 40) : undefined,
      veiculo: rawCtx.veiculo ? String(rawCtx.veiculo).slice(0, 40) : undefined,
      lojaAberta:
        typeof rawCtx.lojaAberta === 'boolean' ? rawCtx.lojaAberta : undefined,
      lojaNome: rawCtx.lojaNome ? String(rawCtx.lojaNome).slice(0, 80) : undefined,
      pedidosRecentes,
    };

    const history: SupportChatTurn[] = Array.isArray(body.history)
      ? body.history
          .slice(-12)
          .map((item) => {
            const t = (item && typeof item === 'object'
              ? item
              : {}) as Record<string, unknown>;
            const role: 'user' | 'bot' = t.role === 'bot' ? 'bot' : 'user';
            return {
              role,
              text: String(t.text ?? '').trim().slice(0, 700),
            };
          })
          .filter((t) => t.text.length > 0)
      : [];

    const selectedCategory =
      typeof body.selectedCategory === 'string'
        ? (body.selectedCategory.toUpperCase() as SupportCategoryId)
        : undefined;

    const result = await runSupportRobotTurn({
      context,
      history,
      message,
      selectedCategory,
    });
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Não foi possível consultar o robô de suporte agora.';
    res.status(502).json({ error: message });
  }
});

// MODERAÇÃO DE LOGOMARCA DE LOJA (BLOQUEIA TELEFONE E PREÇOS VIA GEMINI VISION)
const logoModerationRateBucket = new Map<string, { count: number; resetAt: number }>();

app.post('/api/lojas/validar-logo', async (req, res) => {
  if (!isSameOriginRequest(req)) {
    res.status(403).json({ error: 'Origem não autorizada.' });
    return;
  }
  try {
    const clientIp =
      String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? 'local')
        .split(',')[0]
        .trim() || 'local';
    const now = Date.now();
    const bucket = logoModerationRateBucket.get(clientIp);
    if (bucket && bucket.resetAt > now) {
      if (bucket.count >= 25) {
        res.status(429).json({
          error:
            'Muitas tentativas de envio de logomarca em pouco tempo. Aguarde alguns instantes e tente novamente.',
        });
        return;
      }
      bucket.count += 1;
    } else {
      logoModerationRateBucket.set(clientIp, { count: 1, resetAt: now + 5 * 60 * 1000 });
      if (logoModerationRateBucket.size > 500) {
        for (const [k, v] of logoModerationRateBucket.entries()) {
          if (v.resetAt <= now) logoModerationRateBucket.delete(k);
        }
      }
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const imageDataUrl = typeof body.imageDataUrl === 'string' ? body.imageDataUrl.trim() : '';
    if (!imageDataUrl || !imageDataUrl.startsWith('data:image/')) {
      res.status(400).json({
        error: 'Envie uma imagem válida em PNG, JPG ou WEBP para validar a logomarca.',
      });
      return;
    }

    const result = await validateStoreLogoServer(imageDataUrl);
    res.json(result);
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Não foi possível validar a logomarca agora. Tente novamente.';
    const isClientError =
      /formato de imagem inválido|muito grande|vazia ou corrompida|envie uma imagem/i.test(
        message
      );
    res.status(isClientError ? 400 : 502).json({ error: message });
  }
});

// SUPORTE
app.post('/api/suporte', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const { origem, remetenteNome, assunto, mensagem } = req.body ?? {};
    const sessionPortal = req.customSession?.portal;
    const resolvedOrigem =
      sessionPortal && ['ENTREGADOR', 'LOJA', 'CLIENTE'].includes(sessionPortal)
        ? (sessionPortal as 'ENTREGADOR' | 'LOJA' | 'CLIENTE')
        : origem;
    const resolvedRemetente =
      sessionPortal && sessionPortal !== 'ADM' && req.customSession?.nome
        ? String(req.customSession.nome).trim()
        : String(remetenteNome ?? '').trim();

    if (
      !['ENTREGADOR', 'LOJA', 'CLIENTE'].includes(resolvedOrigem) ||
      !resolvedRemetente ||
      !assunto ||
      !mensagem
    ) {
      res.status(400).json({ error: 'Preencha origem, remetente, assunto e mensagem.' });
      return;
    }
    const created = await createChamadoSuporte({
      origem: resolvedOrigem,
      remetenteNome: resolvedRemetente.slice(0, 120),
      assunto: String(assunto).trim().slice(0, 160),
      mensagem: String(mensagem).trim().slice(0, 2000),
    });
    res.status(201).json(created);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao enviar chamado.';
    res.status(500).json({ error: message });
  }
});

app.patch('/api/suporte/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    const { status, respostaAdm } = req.body ?? {};
    if (
      !Number.isInteger(id) ||
      id <= 0 ||
      !['ABERTO', 'EM_ATENDIMENTO', 'RESOLVIDO'].includes(status)
    ) {
      res.status(400).json({ error: 'Chamado ou status inválido.' });
      return;
    }
    const updated = await updateChamadoSuporte({
      id,
      status,
      respostaAdm: typeof respostaAdm === 'string' ? respostaAdm.trim().slice(0, 2000) : '',
    });
    if (!updated) {
      res.status(404).json({ error: 'Chamado não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Erro ao atualizar chamado.';
    res.status(500).json({ error: message });
  }
});

// ROTAS BTMFOOD: CHEGADA 50M LOJA, DEVOLUÇÃO CÓDIGO, CHAT, AVALIAÇÃO/GORJETA, CUPONS, NOTIFICAÇÕES, FEEDBACKS, SÓCIOS
app.post('/api/pedidos/:id/cheguei-loja', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver) {
      res.status(403).json({ error: 'Apenas o entregador designado ou ADM pode informar chegada na loja.' });
      return;
    }
    const { entregadorId, lat, lng } = req.body ?? {};
    const resolvedEntId = isDriver ? Number(req.customSession!.targetId) : Number(entregadorId);
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(resolvedEntId) || resolvedEntId <= 0) {
      res.status(400).json({ error: 'Pedido ou entregador inválido.' });
      return;
    }
    const result = await confirmarChegadaEntregadorNaLoja({
      pedidoId: id,
      entregadorId: resolvedEntId,
      lat: typeof lat === 'number' ? lat : null,
      lng: typeof lng === 'number' ? lng : null,
    });
    if (!result) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao confirmar chegada na loja.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/gerar-codigo-devolucao', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Pedido inválido.' });
      return;
    }
    const [existing] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const ownsLoja =
      req.customSession?.portal === 'LOJA' && req.customSession.targetId === existing.lojaId;
    if (!isAdmPortalSession(req) && !ownsLoja) {
      res.status(403).json({ error: 'Apenas a loja do pedido ou ADM pode gerar código de devolução.' });
      return;
    }
    const updated = await gerarCodigoDevolucaoLoja(id);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao gerar código de devolução.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/pedidos/:id/devolver-com-codigo', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const isDriver = req.customSession?.portal === 'ENTREGADOR' && Boolean(req.customSession.targetId);
    const isLoja = req.customSession?.portal === 'LOJA' && Boolean(req.customSession.targetId);
    if (!isAdmPortalSession(req) && !isDriver && !isLoja) {
      res.status(403).json({ error: 'Sem permissão para confirmar devolução.' });
      return;
    }
    const { entregadorId, codigo } = req.body ?? {};
    const resolvedEntId = isDriver ? Number(req.customSession!.targetId) : Number(entregadorId);
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(resolvedEntId) || resolvedEntId <= 0) {
      res.status(400).json({ error: 'Dados inválidos.' });
      return;
    }
    if (isLoja) {
      const [existing] = await db.select({ lojaId: pedidos.lojaId }).from(pedidos).where(eq(pedidos.id, id)).limit(1);
      if (existing && existing.lojaId !== req.customSession!.targetId) {
        res.status(403).json({ error: 'Acesso negado para pedido de outra loja.' });
        return;
      }
    }
    const updated = await confirmarDevolucaoComCodigoLoja({
      pedidoId: id,
      entregadorId: resolvedEntId,
      codigo: String(codigo ?? ''),
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao confirmar devolução.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/mensagens', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { remetenteTipo, remetenteNome, mensagem } = req.body ?? {};
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Dados de mensagem inválidos.' });
      return;
    }
    const [existing] = await db
      .select({
        lojaId: pedidos.lojaId,
        clienteId: pedidos.clienteId,
        entregadorId: pedidos.entregadorId,
      })
      .from(pedidos)
      .where(eq(pedidos.id, id))
      .limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const isAdm = isAdmPortalSession(req);
    const isOwningLoja =
      req.customSession?.portal === 'LOJA' && req.customSession.targetId === existing.lojaId;
    const isOwningCliente =
      req.customSession?.portal === 'CLIENTE' &&
      existing.clienteId !== null &&
      req.customSession.targetId === existing.clienteId;
    const isAssignedDriver =
      req.customSession?.portal === 'ENTREGADOR' &&
      existing.entregadorId !== null &&
      req.customSession.targetId === existing.entregadorId;
    if (!isAdm && !isOwningLoja && !isOwningCliente && !isAssignedDriver) {
      res.status(403).json({ error: 'Acesso negado: você não participa do chat deste pedido.' });
      return;
    }
    const requestedTipo = String(remetenteTipo ?? '').toUpperCase();
    const resolvedTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM' = isAdm
      ? (['CLIENTE', 'ENTREGADOR', 'LOJA', 'ADM'].includes(requestedTipo)
          ? (requestedTipo as 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM')
          : 'ADM')
      : isOwningLoja
      ? 'LOJA'
      : isAssignedDriver
      ? 'ENTREGADOR'
      : 'CLIENTE';
    const cleanMessage = String(mensagem ?? '').trim().slice(0, 1000);
    if (!cleanMessage) {
      res.status(400).json({ error: 'Digite uma mensagem antes de enviar.' });
      return;
    }
    const created = await addPedidoMensagem({
      pedidoId: id,
      remetenteTipo: resolvedTipo,
      remetenteNome: String(remetenteNome ?? req.customSession?.nome ?? resolvedTipo)
        .trim()
        .slice(0, 80),
      mensagem: cleanMessage,
    });
    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao enviar mensagem.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/incidente-barro', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const [existing] = await db
      .select({ entregadorId: pedidos.entregadorId })
      .from(pedidos)
      .where(eq(pedidos.id, id))
      .limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const isAdm = isAdmPortalSession(req);
    const isAssignedDriver =
      req.customSession?.portal === 'ENTREGADOR' &&
      existing.entregadorId !== null &&
      req.customSession.targetId === existing.entregadorId;
    if (!isAdm && !isAssignedDriver) {
      res.status(403).json({ error: 'Apenas o entregador designado ou ADM pode registrar ocorrência neste pedido.' });
      return;
    }
    const { autorNome, mensagem, clienteMentiuEstradaDeChao } = req.body ?? {};
    const cleanMsg = String(mensagem ?? '').trim();
    if (!cleanMsg) {
      res.status(400).json({ error: 'Descreva a ocorrência de barro/estrada antes de registrar.' });
      return;
    }
    await addPedidoMensagem({
      pedidoId: id,
      remetenteTipo: 'ENTREGADOR',
      remetenteNome: String(autorNome || req.customSession?.nome || 'Entregador'),
      mensagem: `[OCORRÊNCIA BARRO/ESTRADA] ${cleanMsg}`,
      skipAutoMudCheck: true,
    });
    const registro = await registrarIncidenteBarroPedido({
      pedidoId: id,
      autorNome: String(autorNome || req.customSession?.nome || 'Entregador'),
      mensagem: cleanMsg,
      clienteMentiuEstradaDeChao: Boolean(clienteMentiuEstradaDeChao),
    });
    res.status(201).json(registro);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao registrar ocorrência.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/receber-avaliar-gorjeta', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const {
      clienteId,
      avaliacaoLoja,
      avaliacaoEntregador,
      gorjetaValor,
      gorjetaForma,
    } = req.body ?? {};
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const isAdm = isAdmPortalSession(req);
    const isCliente = req.customSession?.portal === 'CLIENTE' && Boolean(req.customSession.targetId);
    if (!isAdm && !isCliente) {
      res.status(403).json({ error: 'Apenas o cliente do pedido ou ADM pode avaliar e confirmar recebimento.' });
      return;
    }
    const [existing] = await db
      .select({ clienteId: pedidos.clienteId })
      .from(pedidos)
      .where(eq(pedidos.id, id))
      .limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    if (isCliente && existing.clienteId !== req.customSession!.targetId) {
      res.status(403).json({ error: 'Você só pode avaliar e dar gorjeta nos seus próprios pedidos.' });
      return;
    }
    const resolvedClienteId = isCliente
      ? Number(req.customSession!.targetId)
      : clienteId
      ? Number(clienteId)
      : null;
    const updated = await confirmarRecebimentoAvaliarGorjeta({
      pedidoId: id,
      clienteId: resolvedClienteId,
      avaliacaoLoja:
        avaliacaoLoja !== undefined && avaliacaoLoja !== null
          ? Number(avaliacaoLoja)
          : null,
      avaliacaoEntregador:
        avaliacaoEntregador !== undefined && avaliacaoEntregador !== null
          ? Number(avaliacaoEntregador)
          : null,
      gorjetaValor: gorjetaValor ? Number(gorjetaValor) : 0,
      gorjetaForma:
        gorjetaForma === 'SALDO' || gorjetaForma === 'CARTAO' ? gorjetaForma : '',
    });
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao confirmar recebimento.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/auto-confirmar-entrega', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    const [existing] = await db
      .select({
        lojaId: pedidos.lojaId,
        clienteId: pedidos.clienteId,
        entregadorId: pedidos.entregadorId,
      })
      .from(pedidos)
      .where(eq(pedidos.id, id))
      .limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    const isAdm = isAdmPortalSession(req);
    const isParticipant =
      (req.customSession?.portal === 'CLIENTE' && existing.clienteId === req.customSession.targetId) ||
      (req.customSession?.portal === 'ENTREGADOR' && existing.entregadorId === req.customSession.targetId) ||
      (req.customSession?.portal === 'LOJA' && existing.lojaId === req.customSession.targetId);
    if (!isAdm && !isParticipant) {
      res.status(403).json({ error: 'Sem permissão para confirmar este pedido.' });
      return;
    }
    const updated = await autoConfirmarEntregaPedido(id);
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao concluir entrega automaticamente.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/pedidos/:id/adm-finalizar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de pedido inválido.' });
      return;
    }
    if (req.customSession?.isSocio) {
      const [p] = await db.select().from(pedidos).where(eq(pedidos.id, id)).limit(1);
      if (p) {
        const [loja] = await db.select().from(lojas).where(eq(lojas.id, p.lojaId)).limit(1);
        if (!assertSocioEntityCity(req, res, loja?.cidade, p.enderecoEntrega)) return;
      }
    }
    const updated = await admFinalizarPedido(id, getAdmActorName(req));
    if (!updated) {
      res.status(404).json({ error: 'Pedido não encontrado.' });
      return;
    }
    if (updated.clienteId) {
      void notifyClientePedidoEvent('ENTREGUE', {
        id: updated.id,
        clienteId: updated.clienteId,
        lojaId: updated.lojaId,
      }).catch(() => {});
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao finalizar pedido.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/cupons', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const {
      codigo,
      tipo,
      valor,
      minSubtotal,
      lojaScope,
      lojaId,
      lojasIds,
      cidade,
      clienteId,
      maxUsos,
      validadeAte,
    } = req.body ?? {};

    if (req.customSession?.isSocio) {
      const allowedCity = String(req.customSession.cidadeTravada ?? '').trim();
      const scopeUpper = String(lojaScope ?? '').trim().toUpperCase();
      if (scopeUpper === 'ALL' && !clienteId) {
        res.status(403).json({ error: `Você só tem permissão para ${allowedCity}` });
        return;
      }
      if (scopeUpper === 'CITY' && !assertSocioEntityCity(req, res, typeof cidade === 'string' ? cidade : '')) {
        return;
      }
      if (clienteId) {
        const [cli] = await db.select().from(clientes).where(eq(clientes.id, Number(clienteId))).limit(1);
        if (cli && !assertSocioEntityCity(req, res, cli.cidade, cli.enderecoPadrao)) return;
      }
      if (scopeUpper === 'SELECTED' && Array.isArray(lojasIds)) {
        for (const lid of lojasIds) {
          const [l] = await db.select().from(lojas).where(eq(lojas.id, Number(lid))).limit(1);
          if (l && !assertSocioEntityCity(req, res, l.cidade, l.endereco)) return;
        }
      } else if (lojaId) {
        const [l] = await db.select().from(lojas).where(eq(lojas.id, Number(lojaId))).limit(1);
        if (l && !assertSocioEntityCity(req, res, l.cidade, l.endereco)) return;
      }
    }

    const created = await createCupom({
      codigo: String(codigo ?? ''),
      tipo: tipo === 'PERCENTUAL' || tipo === 'FRETE_GRATIS' ? tipo : 'FIXO',
      valor: Number(valor) || 0,
      minSubtotal: Number(minSubtotal) || 0,
      lojaScope:
        lojaScope !== undefined
          ? lojaScope
          : lojaId === null
          ? 'ALL'
          : lojaId !== undefined
          ? lojaId
          : '',
      lojasIds: Array.isArray(lojasIds) ? lojasIds : undefined,
      cidade: typeof cidade === 'string' ? cidade : undefined,
      clienteId: clienteId !== undefined && clienteId !== null ? Number(clienteId) : null,
      maxUsos: maxUsos ?? null,
      validadeAte: typeof validadeAte === 'string' ? validadeAte : null,
      admNome: getAdmActorName(req),
    });
    if (created) {
      const descText =
        created.tipo === 'FRETE_GRATIS'
          ? 'Frete Grátis'
          : created.tipo === 'PERCENTUAL'
          ? `${Number(created.valor || 0)}% OFF`
          : `R$ ${Number(created.valor || 0).toFixed(2).replace('.', ',')} OFF`;
      void notifyClientesPromocao({
        titulo: `Nova promoção no BTMFood! Cupom ${created.codigo}`,
        mensagem: `Aproveite ${descText} usando o cupom ${created.codigo} no seu próximo pedido!`,
        clienteId: created.clienteId ?? null,
      }).catch(() => {});
    }
    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao criar cupom.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/cupons/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    const updated = await toggleCupom(id, Boolean(req.body?.ativo), getAdmActorName(req));
    if (!updated) {
      res.status(404).json({ error: 'Cupom não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Erro ao atualizar cupom.' });
  }
});

app.delete('/api/cupons/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertAdmPortalSession(req, res)) return;
    const id = Number(req.params.id);
    const deleted = await deleteCupom(id, getAdmActorName(req));
    if (!deleted) {
      res.status(404).json({ error: 'Cupom não encontrado.' });
      return;
    }
    res.json(deleted);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Erro ao remover cupom.' });
  }
});

app.post('/api/notificacoes', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const { portal, portals, targetId, cidade, durationDays, titulo, mensagem } =
      req.body ?? {};
    const isAdm = isAdmPortalSession(req);
    const isSelfTarget =
      !Array.isArray(portals) &&
      String(portal ?? '').toUpperCase() === req.customSession?.portal &&
      Number(targetId) > 0 &&
      Number(targetId) === req.customSession?.targetId;
    if (!isAdm && !isSelfTarget) {
      res.status(403).json({
        error: 'Apenas o ADM pode enviar comunicados em massa ou para terceiros.',
      });
      return;
    }
    let resolvedCidade = typeof cidade === 'string' ? cidade : '';
    if (req.customSession?.isSocio) {
      if (resolvedCidade.trim()) {
        if (!assertSocioEntityCity(req, res, resolvedCidade)) return;
      } else {
        resolvedCidade = String(req.customSession.cidadeTravada ?? '').trim();
      }
    }
    const created = await createNotificacao({
      portal: portal || 'ALL',
      portals: Array.isArray(portals) ? portals : undefined,
      targetId: targetId ? Number(targetId) : null,
      cidade: resolvedCidade,
      durationDays:
        durationDays !== undefined && durationDays !== null
          ? Number(durationDays)
          : null,
      titulo: String(titulo ?? ''),
      mensagem: String(mensagem ?? ''),
      admNome: getAdmActorName(req),
    });
    const normalizedPortals = Array.isArray(portals)
      ? portals.map((p: unknown) => String(p ?? '').toUpperCase())
      : [String(portal || 'ALL').toUpperCase()];
    if (
      normalizedPortals.includes('CLIENTE') ||
      normalizedPortals.includes('ALL')
    ) {
      void notifyClientesPromocao({
        titulo: String(titulo ?? '').trim() || 'Nova promoção no BTMFood!',
        mensagem: String(mensagem ?? '').trim(),
        clienteId: targetId ? Number(targetId) : null,
      }).catch(() => {});
    }
    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao criar notificação.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/notificacoes/ler', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const requestedPortal = typeof req.body?.portal === 'string' ? req.body.portal : undefined;
    const resolvedPortal = isAdmPortalSession(req)
      ? requestedPortal
      : req.customSession?.portal;
    const result = await markNotificacoesLidas(resolvedPortal);
    res.json(result);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Erro ao marcar notificações como lidas.' });
  }
});

app.delete('/api/notificacoes/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const callerPortal = req.customSession?.portal;
    const callerTargetId = req.customSession?.targetId ?? null;
    const result = await deleteNotificacao(id, callerPortal, callerTargetId);
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message =
      error instanceof Error ? error.message : 'Erro ao apagar notificação.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/notificacoes', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const portalParam =
      typeof req.query?.portal === 'string'
        ? req.query.portal
        : typeof req.body?.portal === 'string'
        ? req.body.portal
        : req.customSession?.portal;
    const callerPortal = req.customSession?.portal;
    const callerTargetId = req.customSession?.targetId ?? null;
    const result = await deleteNotificacoesByPortal(
      portalParam,
      callerTargetId,
      callerPortal
    );
    res.json(result);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Erro ao apagar notificações.' });
  }
});

app.post('/api/feedbacks', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    const { portal, autorNome, nota, comentario } = req.body ?? {};
    const isAdm = isAdmPortalSession(req);
    const sessionPortal = req.customSession?.portal;
    const resolvedPortal = !isAdm && sessionPortal
      ? (sessionPortal === 'LOJA' || sessionPortal === 'ENTREGADOR' ? sessionPortal : 'CLIENTE')
      : (portal === 'LOJA' || portal === 'ENTREGADOR' ? portal : 'CLIENTE');
    const resolvedAutor = !isAdm && req.customSession
      ? String(req.customSession.nome || req.user?.email || 'Usuário').trim()
      : String(autorNome ?? 'Usuário').trim();
    const created = await createFeedback({
      portal: resolvedPortal,
      autorNome: resolvedAutor,
      nota: Number(nota) || 5,
      comentario: String(comentario ?? ''),
    });
    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao enviar feedback.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/socios', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const {
      nome,
      cpfCnpj,
      email,
      telefone,
      dataNascimento,
      participacaoPct,
      cidadeTravada,
      permissoes,
      password,
      cidadesRegras,
      chavePix,
    } = req.body ?? {};
    const created = await createSocio({
      nome: String(nome ?? ''),
      cpfCnpj: typeof cpfCnpj === 'string' ? cpfCnpj : '',
      email: typeof email === 'string' ? email : '',
      telefone: typeof telefone === 'string' ? telefone : '',
      dataNascimento: typeof dataNascimento === 'string' ? dataNascimento : '',
      participacaoPct: Number(participacaoPct) || 0,
      cidadeTravada: typeof cidadeTravada === 'string' ? cidadeTravada : '',
      permissoes: Array.isArray(permissoes) ? permissoes : undefined,
      password: typeof password === 'string' ? password : '',
      cidadesRegras: Array.isArray(cidadesRegras) ? cidadesRegras : undefined,
      chavePix: typeof chavePix === 'string' ? chavePix : '',
      admNome: getAdmActorName(req),
    });
    res.status(201).json(created);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao cadastrar sócio.';
    res.status(status).json({ error: message });
  }
});

app.patch('/api/socios/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const id = Number(req.params.id);
    const updated = await updateSocio(id, {
      ...(req.body ?? {}),
      admNome: getAdmActorName(req),
    });
    if (!updated) {
      res.status(404).json({ error: 'Sócio não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao atualizar sócio.';
    res.status(status).json({ error: message });
  }
});

app.delete('/api/socios/:id', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const id = Number(req.params.id);
    const admPassword = String(
      req.body?.admPassword || req.headers['x-adm-password'] || ''
    );
    await verifyAdmPassword(admPassword);
    const deleted = await deleteSocio(id, getAdmActorName(req));
    if (!deleted) {
      res.status(404).json({ error: 'Sócio não encontrado.' });
      return;
    }
    res.json(deleted);
  } catch (error: unknown) {
    const status = error instanceof ValidationError ? 403 : 500;
    const message = error instanceof Error ? error.message : 'Erro ao excluir sócio.';
    res.status(status).json({ error: message });
  }
});

app.post('/api/socios/:id/pagar', requireAuth, requireVerifiedEmail, async (req: AuthRequest, res) => {
  try {
    if (!assertMainAdmOnly(req, res)) return;
    const id = Number(req.params.id);
    const updated = await pagarSocio(id, getAdmActorName(req));
    if (!updated) {
      res.status(404).json({ error: 'Sócio não encontrado.' });
      return;
    }
    res.json(updated);
  } catch (error: unknown) {
    res.status(500).json({ error: 'Erro ao registrar pagamento ao sócio.' });
  }
});

async function startServer() {
  // Lazy DB connection: never run eager SQL queries before Express listens (avoids Cloud SQL Proxy cold-start ENOENT).
  // Garante que nenhuma rota /api/* caia no fallback HTML do Vite/SPA
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Rota da API não encontrada.' });
  });
  app.use(
    (
      err: unknown,
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (req.path.startsWith('/api')) {
        const message = err instanceof Error ? err.message : 'Erro interno no servidor.';
        if (!res.headersSent) {
          res.status(500).json({ error: message });
        }
        return;
      }
      next(err);
    }
  );

  // Digital Asset Links para verificação do APK TWA na Google Play Store (br.com.btmfood.twa)
  app.get('/.well-known/assetlinks.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache');
    res.status(200).json([
      {
        relation: ['delegate_permission/common.handle_all_urls'],
        target: {
          namespace: 'android_app',
          package_name: 'br.com.btmfood.twa',
          sha256_cert_fingerprints: [
            'EC:26:34:76:68:F8:81:D0:0A:D5:F4:84:4E:D6:1C:45:98:D7:9B:F1:C5:83:EA:D9:83:03:02:4F:95:57:BA:AD',
          ],
        },
      },
    ]);
  });

  // Cabeçalhos padrão PWA para Play Store (TWA), Android e iOS + bloqueio da API de compartilhar do navegador
  app.use((req, res, next) => {
    res.setHeader('Permissions-Policy', 'web-share=()');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (/^\/manifest(?:-[a-z]+)?\.(?:json|webmanifest)$/i.test(req.path)) {
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'no-cache');
    } else if (req.path === '/sw.js') {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Service-Worker-Allowed', '/');
      res.setHeader('Cache-Control', 'no-cache');
    }
    next();
  });

  if (process.env.NODE_ENV !== 'production') {
    const vitePromise = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        server: {
          middlewareMode: true,
          hmr: { overlay: false },
          ws: false,
        },
        appType: 'spa',
      })
    );
    vitePromise.catch((err) => {
      console.error('Vite dev middleware initialization error:', err);
    });
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const vite = await vitePromise;
        const result = await vite.transformRequest('/@vite/client');
        if (!result) {
          next();
          return;
        }
        const patched = result.code
          .replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '/* HMR WebSocket disabled */'
          )
          .replace(
            /const enableOverlay = (?:true|false);/,
            'const enableOverlay = false;'
          );
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.end(patched);
      } catch {
        next();
      }
    });
    app.use(async (req, res, next) => {
      if (
        req.method !== 'GET' ||
        req.path.startsWith('/api/') ||
        req.path.startsWith('/@') ||
        req.path.startsWith('/src/') ||
        req.path.startsWith('/node_modules/')
      ) {
        next();
        return;
      }
      const ext = path.extname(req.path);
      const isHtmlNav =
        !ext ||
        req.path === '/index.html' ||
        req.path === '/app.html' ||
        req.path === '/cliente/index.html';
      if (!isHtmlNav) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(process.cwd(), 'vite-entry.html');
        if (!fs.existsSync(templatePath)) {
          next();
          return;
        }
        const vite = await vitePromise;
        const rawTemplate = fs.readFileSync(templatePath, 'utf8');
        const cleanDevPath = (req.path || '/').replace(/\/+$/, '').toLowerCase();
        const allowDevIndex =
          isOfficialPublicDomainRequest(req) && !isNoIndexPrivatePath(cleanDevPath);
        const transformed = injectRuntimeFirebaseApiKey(
          applyHtmlRobotsMeta(
            await vite.transformIndexHtml(req.originalUrl, rawTemplate),
            allowDevIndex
          )
        );
        res
          .status(200)
          .setHeader('Content-Type', 'text/html; charset=utf-8')
          .setHeader('Cache-Control', 'no-cache')
          .end(transformed);
      } catch (err) {
        next(err);
      }
    });
    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');

    // Compressão gzip leve para bundles JS/CSS/HTML/SVG em produção (reduz ~70% do tráfego no celular)
    app.use((req, res, next) => {
      if (
        (req.method !== 'GET' && req.method !== 'HEAD') ||
        req.path.startsWith('/api/')
      ) {
        next();
        return;
      }
      const acceptEncoding = String(req.headers['accept-encoding'] || '');
      if (!acceptEncoding.includes('gzip')) {
        next();
        return;
      }
      if (!/\.(js|css|svg|json|html)$/i.test(req.path)) {
        next();
        return;
      }
      const rel = req.path.replace(/^\/+/, '');
      const fullPath = path.resolve(distPath, rel);
      if (!fullPath.startsWith(distPath + path.sep)) {
        next();
        return;
      }
      fs.stat(fullPath, (err, stat) => {
        if (err || !stat.isFile() || stat.size < 1024) {
          next();
          return;
        }
        const ext = path.extname(fullPath).toLowerCase();
        const mimeMap: Record<string, string> = {
          '.js': 'application/javascript; charset=utf-8',
          '.css': 'text/css; charset=utf-8',
          '.svg': 'image/svg+xml; charset=utf-8',
          '.json': 'application/json; charset=utf-8',
          '.html': 'text/html; charset=utf-8',
        };
        const isManifestRequest = /^\/manifest(?:-[a-z]+)?\.(?:json|webmanifest)$/i.test(req.path);
        res.setHeader(
          'Content-Type',
          isManifestRequest
            ? 'application/manifest+json; charset=utf-8'
            : mimeMap[ext] || 'application/octet-stream'
        );
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
        if (req.path.startsWith('/assets/') && (ext === '.js' || ext === '.css')) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (ext === '.html' || req.path === '/sw.js' || /^\/manifest(?:-[a-z]+)?\.(?:json|webmanifest)$/i.test(req.path)) {
          res.setHeader('Cache-Control', 'no-cache');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=2592000');
        }
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        const stream = fs.createReadStream(fullPath);
        stream.on('error', () => {
          if (!res.headersSent) next();
        });
        stream.pipe(zlib.createGzip({ level: 6 })).pipe(res);
      });
    });

    app.use(
      express.static(distPath, {
        index: false,
        dotfiles: 'allow',
        etag: true,
        lastModified: true,
        setHeaders: (res, filePath) => {
          const norm = filePath.replace(/\\/g, '/');
          if (norm.endsWith('/index.html') || norm.endsWith('/sw.js') || /\/manifest(?:-[a-z]+)?\.(?:json|webmanifest)$/i.test(norm)) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (/\/assets\/[^/]+\.(js|css)$/i.test(norm)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(jpg|jpeg|png|webp|gif|svg|ico|mp3|ogg|wav|woff2?)$/i.test(norm)) {
            // Mídias públicas não sensíveis ficam armazenadas localmente no navegador/aparelho
            res.setHeader('Cache-Control', 'public, max-age=2592000');
          }
        },
      })
    );
    const indexHtmlPath = path.join(distPath, 'index.html');
    const baseIndexHtml = fs.existsSync(indexHtmlPath)
      ? fs.readFileSync(indexHtmlPath, 'utf8')
      : null;

    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      if (!baseIndexHtml) {
        res.sendFile(indexHtmlPath);
        return;
      }
      const cleanPath = (req.path || '/').replace(/\/+$/, '').toLowerCase();
      let manifestHref = '/manifest-cliente.json';
      let pageTitle = 'BTM Food';
      let appIcon = '/icon-192.png';
      let canonicalPath = '/';
      if (cleanPath === '/apps') {
        manifestHref = '/manifest-cliente.json';
        pageTitle = 'BTM Food — Apps';
        appIcon = '/icon-192.png';
        canonicalPath = '/apps';
      } else if (
        cleanPath === ADM_SECRET_PATH ||
        cleanPath.startsWith(`${ADM_SECRET_PATH}/`)
      ) {
        manifestHref = '/manifest-adm.json';
        pageTitle = 'BTM Food ADM';
        appIcon = '/pwa-adm-192x192.png';
        canonicalPath = ADM_SECRET_PATH;
      } else if (
        cleanPath === '/business' ||
        cleanPath === '/negocios' ||
        cleanPath === '/loja'
      ) {
        manifestHref = '/manifest-negocios.json';
        pageTitle = 'BTM Food Negócios';
        appIcon = '/pwa-negocios-192x192.png';
        canonicalPath =
          cleanPath === '/loja'
            ? '/loja'
            : cleanPath === '/business'
            ? '/business'
            : '/negocios';
      } else if (cleanPath === '/delivery' || cleanPath === '/entregador') {
        manifestHref = '/manifest-entregador.json';
        pageTitle = 'BTM Food Entregador';
        appIcon = '/pwa-entregador-192x192.png';
        canonicalPath = cleanPath === '/delivery' ? '/delivery' : '/entregador';
      } else if (cleanPath === '/cliente') {
        manifestHref = '/manifest-cliente.json';
        pageTitle = 'BTM Food Cliente';
        appIcon = '/icon-192.png';
        canonicalPath = '/cliente';
      }

      const allowProdIndex =
        isOfficialPublicDomainRequest(req) && !isNoIndexPrivatePath(cleanPath);

      const html = injectRuntimeFirebaseApiKey(
        applyHtmlRobotsMeta(
          baseIndexHtml
            .replace(
              /<link rel="manifest" href="[^"]*"\s*\/?>/i,
              `<link rel="manifest" href="${manifestHref}">`
            )
            .replace(/<title>[^<]*<\/title>/i, `<title>${pageTitle}</title>`)
            .replace(
              /<meta name="application-name" content="[^"]*"\s*\/?>/i,
              `<meta name="application-name" content="${pageTitle}" />`
            )
            .replace(
              /<meta name="apple-mobile-web-app-title" content="[^"]*"\s*\/?>/i,
              `<meta name="apple-mobile-web-app-title" content="${pageTitle}" />`
            )
            .replace(
              /<link rel="canonical" href="[^"]*"\s*\/?>/i,
              `<link rel="canonical" href="https://btmfood.com.br${canonicalPath}" />`
            )
            .replace(
              /<link rel="icon" type="image\/png" sizes="192x192" href="[^"]*"\s*\/?>/i,
              `<link rel="icon" type="image/png" sizes="192x192" href="${appIcon}" />`
            ),
          allowProdIndex
        )
      );

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.status(200).send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BTMFood server listening on port ${PORT} (AMBIENTE = ${AMBIENTE})`);
  });
}

startServer();
