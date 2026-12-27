import crypto from 'crypto';
import { and, desc, eq, gt, or, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  clientes,
  colaboradores,
  configuracoes,
  cupons,
  emailVerificacoes,
  entregadores,
  feedbacks,
  lojas,
  notificacoes,
  type ClimaDeclaracaoTipo,
  type PedidoClimaRegistro,
  pedidoMensagens,
  pedidos,
  socios,
  users,
} from './schema.ts';
import {
  detectMudStuckInMessage,
  summarizeRegionalWeather,
} from '../lib/weather.ts';
import { geocodeBrazilianAddressServer } from '../lib/server-geocoder.ts';
import {
  generateSixDigitCode,
  hashOtpCode,
  hashPasswordScrypt,
  isSmtpConfigured,
  sendVerificationCodeEmail,
  verifyOtpCode,
  verifyPasswordScrypt,
} from '../lib/mailer.ts';
import {
  createClienteEmailResetToken,
  createEmailVerificationToken,
  createPasswordResetLinkToken,
  createWhatsappResetToken,
  decryptAdmSecret,
  encryptAdmSecret,
  issueClienteSingleDeviceSessionNonce,
  verifyClienteEmailResetToken,
  verifyClienteSingleDeviceSessionNonce,
  verifyEmailVerificationToken,
  verifyPasswordResetLinkToken,
  verifyWhatsappResetToken,
} from '../middleware/auth.ts';
import {
  createMercadoPagoCardPayment,
  createMercadoPagoPixPayment,
  deleteMercadoPagoCustomerCard,
  findOrCreateMercadoPagoCustomer,
  getMercadoPagoCollectorProfile,
  getMercadoPagoPayment,
  isValidMercadoPagoPaymentId,
  listMercadoPagoCustomerCards,
  maskMercadoPagoToken,
  refundMercadoPagoPayment,
  resolveFormaPagamentoFromMercadoPago,
  saveMercadoPagoCustomerCard,
  translateMercadoPagoRejection,
  type MercadoPagoAddressInput,
  type MercadoPagoPaymentItemInput,
} from '../lib/mercadopago.ts';
import {
  sanitizeFileName,
  saveSignatureReviewRecord,
  validateUploadedDataUrl,
} from '../lib/signature-review.ts';
import {
  AGUA_E_GAS_COMMISSION_PCT,
  ADM_SIDEBAR_TABS,
  applySignedDeltaToReceberDevedor,
  CAIXA_MOVIMENTACOES_CONFIG_KEY,
  CAIXA_PIN_CONFIG_KEY,
  CAIXA_RESET_AT_CONFIG_KEY,
  type CaixaFormaPagamento,
  type CaixaMovimentacao,
  type CaixaPedidoClienteRef,
  computeCardInstallmentDetails,
  formatCaixaFormaFromPedido,
  getPedidoCaixaInflowCents,
  getPedidoEffectiveTotalCents,
  getPedidoRefundEligibility,
  getPedidoSettledPartyDeltas,
  isPedidoCashInDriverHand,
  isPedidoConfirmedPaid,
  isPedidoDriverCashPending,
  parseCaixaMovimentacoes,
  parseCaixaResetAtMs,
  type AppMode,
  type PedidoStatus,
  DRIVER_SIGNUP_VEHICLE_OPTIONS,
  DRIVER_VEHICLE_OPTIONS,
  GIFT_CARDS_CONFIG_KEY,
  type GiftCardBtm,
  type MercadoPagoConfigSummary,
  type MercadoPagoMode,
  type MercadoPagoPublicConfig,
  type MercadoPagoTestPixResult,
  ORDER_MP_PAYMENTS_CONFIG_KEY,
  type OrderMercadoPagoPayment,
  type SavedMercadoPagoCard,
  SOCIO_PERMISSION_TABS,
  STORE_CATEGORY_PRESETS,
  type SocioCidadeRegra,
  WALLET_TOPUPS_CONFIG_KEY,
  type WalletTopUpPayment,
  fromCents,
  getDriverVehicleDisplayLabel,
  getVehicleMaxKm,
  normalizeDriverVehicleType,
  isAguaEGasCategory,
  isMercadoPagoProdToken,
  isMercadoPagoTestToken,
  isOwnerBypassEmail,
  isSupermercadoCategory,
  isValidCpf,
  isValidCpfOrCnpj,
  isValidEmail,
  maskCpf,
  maskCpfOrCnpj,
  OWNER_BYPASS_EMAIL,
  parseGfoodPlatformRules,
  stripDocumentDigits,
  toCents,
  validateAdultBirthDate,
  validateMercadoPagoPublicKeyInput,
  validateMercadoPagoTokenInput,
  validateStrongPassword,
  type MercadoPagoCardPaymentDiagnostic,
} from '../types/btm.ts';
import {
  createAutomaticProductionBackup,
  deleteAccountBirthDate,
  ensurePricingConfigs,
  getAccountBirthDate,
  getAdmFaceExemptDriverIds,
  haversineKmServer,
  logRegistro,
  saveAccountBirthDate,
  ValidationError,
} from './repository.ts';

function toMoneyString(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, value) : 0;
  return safe.toFixed(2);
}

function parseMoney(value: string | number | null | undefined): number {
  const num = typeof value === 'number' ? value : Number(value ?? 0);
  return Number.isFinite(num) ? num : 0;
}

export interface PortalAuthSessionPayload {
  portal: AppMode;
  targetId: number | null;
  email: string;
  nome: string;
  isAdmin: boolean;
  isSocio?: boolean;
  cidadeTravada?: string;
  username?: string;
  permissoes?: string[];
  emailVerificado: boolean;
  canManageMaintenance?: boolean;
  dispensaReconhecimentoFacial?: boolean;
  senhaNumeric6Changed?: boolean;
  sessionNonce?: string;
}

async function createNotificationInternal(params: {
  portal: 'ALL' | 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  targetId?: number | null;
  cidade?: string;
  expiresAt?: Date | null;
  titulo: string;
  mensagem: string;
}) {
  try {
    const [created] = await db
      .insert(notificacoes)
      .values({
        portal: params.portal,
        targetId: params.targetId ?? null,
        cidade: String(params.cidade ?? '').trim(),
        expiresAt: params.expiresAt ?? null,
        titulo: params.titulo.trim().slice(0, 140),
        mensagem: params.mensagem.trim().slice(0, 400),
        lida: false,
      })
      .returning();
    return created;
  } catch (err) {
    console.warn('Could not insert notification:', err);
    return null;
  }
}

function resolveAppBaseUrl(baseUrl?: string): string {
  const raw = (baseUrl || process.env.APP_URL || 'http://localhost:3000').trim();
  return raw.replace(/\/+$/, '');
}

async function logPasswordChangeAudit(params: {
  email: string;
  portal: AppMode;
  method: string;
  actor?: string;
}) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
  });
  const timeStr = now.toLocaleTimeString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour12: false,
  });
  const iso = now.toISOString();
  const emailClean = String(params.email ?? '').trim().toLowerCase();
  console.info('[AUDIT_PASSWORD_CHANGE]', {
    date: dateStr,
    time: timeStr,
    iso,
    email: emailClean,
    portal: params.portal,
    method: params.method,
  });
  await logRegistro(
    'SENHA_ALTERADA',
    `Senha alterada (${params.portal}) | E-mail: ${emailClean} | Data: ${dateStr} | Hora: ${timeStr} | Método: ${params.method}`,
    undefined,
    params.actor || emailClean
  );
}

export async function issuePortalEmailOtp(params: {
  email: string;
  tipo: 'USER' | 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM' | 'PASSWORD_RESET';
  resetPortal?: AppMode;
  targetId?: number | null;
  nome?: string;
  baseUrl?: string;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError('Informe um email válido.');
  }
  const code = generateSixDigitCode();
  const codeHash = hashOtpCode(code);
  const isAdmReset =
    params.tipo === 'PASSWORD_RESET' && params.resetPortal === 'ADM';
  const ttlMs = isAdmReset
    ? 10 * 60 * 1000
    : params.tipo === 'PASSWORD_RESET'
    ? 30 * 60 * 1000
    : 24 * 60 * 60 * 1000;
  const expiresAt = new Date(Date.now() + ttlMs);

  const dbTipo =
    params.tipo === 'PASSWORD_RESET' && params.resetPortal
      ? `PASSWORD_RESET:${params.resetPortal}`
      : params.tipo;

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(
      and(
        eq(emailVerificacoes.email, emailNorm),
        eq(emailVerificacoes.tipo, dbTipo),
        eq(emailVerificacoes.consumed, false)
      )
    );

  const [inserted] = await db
    .insert(emailVerificacoes)
    .values({
      email: emailNorm,
      tipo: dbTipo,
      targetId: params.targetId ?? null,
      codeHash,
      expiresAt,
      consumed: false,
    })
    .returning();

  let verificationLink: string | undefined;
  if (params.tipo === 'PASSWORD_RESET') {
    if (!isAdmReset) {
      const resetToken = createPasswordResetLinkToken({
        vid: inserted.id,
        portal: params.resetPortal ?? 'CLIENTE',
        targetId: params.targetId ?? null,
        email: emailNorm,
      });
      verificationLink = `${resolveAppBaseUrl(
        params.baseUrl
      )}/api/auth/reset-password-link?token=${encodeURIComponent(resetToken)}`;
    }
  } else {
    const token = createEmailVerificationToken({
      vid: inserted.id,
      email: emailNorm,
      tipo: params.tipo,
    });
    verificationLink = `${resolveAppBaseUrl(
      params.baseUrl
    )}/api/auth/confirm-email?token=${encodeURIComponent(token)}`;
  }

  const dispatch = await sendVerificationCodeEmail({
    to: emailNorm,
    nome: params.nome,
    code,
    tipo: params.tipo,
    verificationLink,
    expiresMinutes: isAdmReset ? 10 : 30,
  });

  if (!dispatch.smtpConfigured) {
    console.warn(
      `[BTMFood Mailer] SMTP_PASS não configurado — e-mail ${params.tipo} gerado para ${emailNorm}. Configure SMTP_PASS nas variáveis de ambiente para envio real.`
    );
  }

  return {
    sent: dispatch.sent,
    smtpConfigured: dispatch.smtpConfigured,
    email: emailNorm,
  };
}

export async function portalSignup(input: {
  portal: AppMode;
  nome: string;
  email: string;
  password: string;
  telefone?: string;
  cpf?: string;
  documento?: string;
  dataNascimento?: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  estradaDeChao?: boolean;
  cidadeCapital?: boolean;
  categoria?: string;
  categoriaOutro?: string;
  chavePix?: string;
  usaEntregadorProprio?: boolean;
  limitePesoKg?: number | null;
  tipoVeiculo?: string;
  cnh?: string;
  crlv?: string;
  pix?: string;
  fotoRosto?: string;
  proprietarioNome?: string;
  logoDataUrl?: string;
  termoAssinadoDataUrl?: string;
  termoAssinadoNome?: string;
  rgIdentidadeDataUrl?: string;
  rgIdentidadeNome?: string;
  cnhArquivoDataUrl?: string;
  cnhArquivoNome?: string;
  crlvArquivoDataUrl?: string;
  crlvArquivoNome?: string;
  deviceId?: string;
  cargo?: string;
  termosAceitos: boolean;
  baseUrl?: string;
}) {
  const portal = input.portal;
  if (portal === 'ADM') {
    throw new ValidationError('Acesso negado. Não é permitido criar conta de ADM pelo login.');
  }
  if (portal === 'CLIENTE' && !input.termosAceitos) {
    throw new ValidationError('Você precisa marcar todas as caixinhas e clicar em ACEITAR os termos do BTMFood.');
  }

  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const nome = String(input.nome ?? '').trim();
  const password = String(input.password ?? '');

  if (!nome) {
    throw new ValidationError('Informe seu nome completo ou nome da loja.');
  }
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError('Informe um endereço de e-mail válido.');
  }

  const birthCheck = validateAdultBirthDate(input.dataNascimento);
  if (!birthCheck.ok) {
    throw new ValidationError(birthCheck.error);
  }

  const pwdErr = validateStrongPassword(password, {
    cpf: input.cpf || input.documento,
    dataNascimento: birthCheck.isoDate,
    telefone: input.telefone,
  });
  if (pwdErr) {
    throw new ValidationError(pwdErr);
  }

  const senhaHash = hashPasswordScrypt(password);
  const now = new Date();

  if (portal === 'CLIENTE') {
    const cpfDigits = stripDocumentDigits(input.cpf ?? '');
    if (!isValidCpf(cpfDigits)) {
      throw new ValidationError('Informe um CPF verdadeiro e válido.');
    }
    const existingAll = await db.select().from(clientes);
    if (existingAll.some((c) => stripDocumentDigits(c.cpf) === cpfDigits)) {
      throw new ValidationError(
        'Este CPF já está cadastrado no app cliente.',
        'CPF_ALREADY_EXISTS'
      );
    }
    if (existingAll.some((c) => (c.email || '').trim().toLowerCase() === emailNorm)) {
      throw new ValidationError(
        'Este e-mail já está cadastrado no app cliente. Use Entrar ou Esqueci a senha.',
        'EMAIL_ALREADY_EXISTS'
      );
    }

    const autoVerified = !isSmtpConfigured();
    const formattedCpf = maskCpf(cpfDigits);
    const [created] = await db
      .insert(clientes)
      .values({
        nome,
        telefone: String(input.telefone ?? '').trim() || '(28) 99999-9999',
        cpf: formattedCpf,
        email: emailNorm,
        emailVerificado: autoVerified,
        senhaHash,
        termosAceitosEm: now,
        enderecoPadrao: String(input.endereco ?? '').trim() || 'Centro',
        estradaDeChao: Boolean(input.estradaDeChao),
        cidadeCapital: Boolean(input.cidadeCapital),
        lat: -20.7652,
        lng: -41.5355,
        saldoCreditos: '0.00',
      })
      .returning();

    await saveAccountBirthDate(`CLIENTE:${created.id}`, birthCheck.isoDate);

    const otp = autoVerified
      ? { sent: false, smtpConfigured: false, email: emailNorm }
      : await issuePortalEmailOtp({
          email: emailNorm,
          tipo: 'CLIENTE',
          targetId: created.id,
          nome: created.nome,
          baseUrl: input.baseUrl,
        });

    await logRegistro('CADASTRO', `Novo cliente BTMFood cadastrado: ${created.nome} (${formattedCpf}).`);
    const sessionNonce = await issueClienteSingleDeviceSessionNonce(created.id);

    return {
      session: {
        portal: 'CLIENTE' as AppMode,
        targetId: created.id,
        email: emailNorm,
        nome: created.nome,
        isAdmin: false,
        emailVerificado: autoVerified,
        sessionNonce,
      },
      email: emailNorm,
      targetId: created.id,
      needsEmailVerification: !autoVerified,
      smtpConfigured: otp.smtpConfigured,
      sent: otp.sent,
    };
  }

  if (portal === 'LOJA') {
    const proprietarioNome = String(input.proprietarioNome ?? '').trim();
    if (!proprietarioNome || proprietarioNome.length < 3) {
      throw new ValidationError('Informe o nome completo do proprietário ou representante da loja.');
    }
    const docDigits = stripDocumentDigits(input.documento ?? input.cpf ?? '');
    if (!isValidCpfOrCnpj(docDigits)) {
      throw new ValidationError('Informe um CPF ou CNPJ verdadeiro e válido para a loja.');
    }
    const telefone = String(input.telefone ?? '').trim();
    if (!telefone) {
      throw new ValidationError('Informe o telefone da loja.');
    }
    const endereco = String(input.endereco ?? '').trim();
    if (!endereco) {
      throw new ValidationError('Informe o endereço da loja.');
    }
    const rawCategoria = String(input.categoria ?? 'Delivery').trim() || 'Delivery';
    const allowedSignupCategories: readonly string[] = STORE_CATEGORY_PRESETS;
    if (!allowedSignupCategories.includes(rawCategoria)) {
      throw new ValidationError(
        'Selecione uma categoria válida: Delivery, Supermercado, Farmácia ou Água e Gás.'
      );
    }
    const categoria = rawCategoria;
    const categoriaOutro = '';
    const isAguaGas = isAguaEGasCategory(categoria);

    const logoDataUrl = validateUploadedDataUrl(input.logoDataUrl, {
      allowPdf: false,
      label: 'Logo da loja',
      required: true,
    });
    const termoAssinadoDataUrl = validateUploadedDataUrl(
      input.termoAssinadoDataUrl,
      {
        allowPdf: true,
        label: 'Termo assinado da loja',
        required: true,
      }
    );
    const rgIdentidadeDataUrl = validateUploadedDataUrl(
      input.rgIdentidadeDataUrl,
      {
        allowPdf: true,
        label: 'RG ou Identidade',
        required: true,
      }
    );

    const existingLojas = await db.select().from(lojas);
    if (
      existingLojas.some(
        (l) => (l.email || '').trim().toLowerCase() === emailNorm
      )
    ) {
      throw new ValidationError(
        'Este e-mail já está cadastrado no app lojista. Use Fazer login ou Esqueceu a senha.',
        'EMAIL_ALREADY_EXISTS'
      );
    }
    if (
      existingLojas.some((l) => stripDocumentDigits(l.documento) === docDigits)
    ) {
      throw new ValidationError(
        'Este CPF ou CNPJ já está cadastrado no app lojista.',
        'CPF_ALREADY_EXISTS'
      );
    }

    const allConfigs = await db.select().from(configuracoes);
    const rules = parseGfoodPlatformRules(allConfigs);
    const autoVerified = !isSmtpConfigured();
    const formattedDoc = maskCpfOrCnpj(docDigits);
    const cidade = String(input.cidade ?? '').trim();
    const estado = String(input.estado ?? '').trim().toUpperCase();
    const geocoded = await geocodeBrazilianAddressServer({
      endereco,
      cidade,
      estado,
    });

    const [created] = await db
      .insert(lojas)
      .values({
        nome,
        categoria,
        categoriaOutro,
        aprovadoAdm: false,
        imagemUrl: logoDataUrl,
        endereco,
        cidade,
        estado,
        lat: geocoded?.lat ?? 0,
        lng: geocoded?.lng ?? 0,
        tempoEntrega: '30-45 min',
        taxaEntrega: '5.00',
        comissaoPct: isAguaGas
          ? AGUA_E_GAS_COMMISSION_PCT.toFixed(2)
          : rules.taxaLojaAppPct.toFixed(2),
        ativa: false,
        usaEntregadorProprio: isAguaGas,
        documento: formattedDoc,
        email: emailNorm,
        emailVerificado: autoVerified,
        senhaHash,
        termosAceitosEm: now,
        chavePix: String(input.chavePix ?? '').trim() || formattedDoc,
        cardapio: [],
      })
      .returning();

    await saveAccountBirthDate(`LOJA:${created.id}`, birthCheck.isoDate);

    const nowIso = now.toISOString();
    await saveSignatureReviewRecord({
      portal: 'LOJA',
      targetId: created.id,
      status: 'EM_ANALISE',
      nome: created.nome,
      email: emailNorm,
      documento: formattedDoc,
      proprietarioNome,
      telefone,
      logoDataUrl,
      termoAssinadoDataUrl,
      termoAssinadoNome: sanitizeFileName(
        input.termoAssinadoNome,
        'termo_assinado_loja.pdf'
      ),
      rgIdentidadeDataUrl,
      rgIdentidadeNome: sanitizeFileName(
        input.rgIdentidadeNome,
        'rg_identidade.jpg'
      ),
      submittedAt: nowIso,
      updatedAt: nowIso,
    });

    const otp = autoVerified
      ? { sent: false, smtpConfigured: false, email: emailNorm }
      : await issuePortalEmailOtp({
          email: emailNorm,
          tipo: 'LOJA',
          targetId: created.id,
          nome: created.nome,
          baseUrl: input.baseUrl,
        });

    await logRegistro(
      'CADASTRO',
      `Nova loja BTMFood cadastrada para análise de assinatura: ${created.nome} (Proprietário: ${proprietarioNome} · Doc: ${formattedDoc}).`
    );

    await createNotificacao({
      portal: 'ADM',
      titulo: 'Nova loja em análise de assinatura',
      mensagem: `${created.nome} (${proprietarioNome}) enviou logo, termo assinado e RG/Identidade para conferência no ADM.`,
    });

    return {
      session: {
        portal: 'LOJA' as AppMode,
        targetId: created.id,
        email: emailNorm,
        nome: created.nome,
        isAdmin: false,
        emailVerificado: autoVerified,
      },
      email: emailNorm,
      targetId: created.id,
      needsEmailVerification: !autoVerified,
      signatureStatus: 'EM_ANALISE' as const,
      smtpConfigured: otp.smtpConfigured,
      sent: otp.sent,
    };
  }

  if (portal === 'ENTREGADOR') {
    const cpfDigits = stripDocumentDigits(input.cpf ?? '');
    if (!isValidCpf(cpfDigits)) {
      throw new ValidationError('Informe um CPF verdadeiro e válido para o entregador.');
    }
    const endereco = String(input.endereco ?? '').trim();
    const cidade = String(input.cidade ?? '').trim();
    if (!endereco || !cidade) {
      throw new ValidationError('Informe seu endereço e cidade para cadastro do entregador.');
    }
    const existingEnts = await db.select().from(entregadores);
    if (
      cpfDigits &&
      existingEnts.some((e) => stripDocumentDigits(e.cpf) === cpfDigits)
    ) {
      throw new ValidationError(
        'Este CPF já está cadastrado no app entregador.',
        'CPF_ALREADY_EXISTS'
      );
    }
    if (existingEnts.some((e) => (e.email || '').trim().toLowerCase() === emailNorm)) {
      throw new ValidationError(
        'Este e-mail já está cadastrado no app entregador. Use Entrar ou Esqueci a senha.',
        'EMAIL_ALREADY_EXISTS'
      );
    }

    const fotoRosto = validateUploadedDataUrl(input.fotoRosto, {
      allowPdf: false,
      label: 'Selfie para reconhecimento facial',
      required: true,
    });

    const vehicleType = String(input.tipoVeiculo || 'MOTO').trim().toUpperCase();
    const vehicleMeta = DRIVER_SIGNUP_VEHICLE_OPTIONS.find(
      (v) => v.id === vehicleType
    );
    if (!vehicleMeta) {
      throw new ValidationError(
        'Selecione um meio de entrega válido: Bicicleta ou Moto.'
      );
    }

    const termoAssinadoDataUrl = validateUploadedDataUrl(
      input.termoAssinadoDataUrl,
      {
        allowPdf: true,
        label: 'Termo assinado do entregador',
        required: true,
      }
    );

    const isMoto = vehicleMeta.id === 'MOTO';
    const cnhArquivoDataUrl = validateUploadedDataUrl(input.cnhArquivoDataUrl, {
      allowPdf: true,
      label: 'CNH',
      required: isMoto,
    });
    const crlvArquivoDataUrl = validateUploadedDataUrl(input.crlvArquivoDataUrl, {
      allowPdf: true,
      label: 'CRLV',
      required: isMoto,
    });

    const allConfigs = await db.select().from(configuracoes);
    const rules = parseGfoodPlatformRules(allConfigs);
    const maxKm = getVehicleMaxKm(vehicleMeta.id, rules);
    const autoVerified = !isSmtpConfigured();
    const formattedCpf = maskCpf(cpfDigits);
    const cnhFileName = isMoto
      ? sanitizeFileName(input.cnhArquivoNome, 'cnh_enviada.jpg')
      : 'Não exigida';
    const crlvFileName = isMoto
      ? sanitizeFileName(input.crlvArquivoNome, 'crlv_enviado.jpg')
      : 'Não exigido';

    const [created] = await db
      .insert(entregadores)
      .values({
        nome,
        telefone: String(input.telefone ?? '').trim() || '(28) 99999-9999',
        email: emailNorm,
        emailVerificado: autoVerified,
        senhaHash,
        termosAceitosEm: now,
        cpf: formattedCpf,
        cnh: cnhFileName,
        crlv: crlvFileName,
        pix: String(input.pix ?? '').trim() || formattedCpf,
        endereco,
        cidade,
        veiculo: vehicleMeta.label,
        tipoVeiculo: vehicleMeta.id,
        distanciaMaxKm: maxKm,
        fotoRosto,
        dispositivosConfiaveis: input.deviceId ? [String(input.deviceId)] : [],
        status: 'RESERVA',
        gpsAtivo: false,
        lat: null,
        lng: null,
        ultimaAtividadeEm: now,
      })
      .returning();

    await saveAccountBirthDate(`ENTREGADOR:${created.id}`, birthCheck.isoDate);

    const nowIso = now.toISOString();
    await saveSignatureReviewRecord({
      portal: 'ENTREGADOR',
      targetId: created.id,
      status: 'EM_ANALISE',
      nome: created.nome,
      email: emailNorm,
      documento: formattedCpf,
      telefone: created.telefone,
      tipoVeiculo: vehicleMeta.id,
      fotoRosto,
      termoAssinadoDataUrl,
      termoAssinadoNome: sanitizeFileName(
        input.termoAssinadoNome,
        'termo_assinado_entregador.pdf'
      ),
      cnhArquivoDataUrl: cnhArquivoDataUrl || undefined,
      cnhArquivoNome: isMoto ? cnhFileName : undefined,
      crlvArquivoDataUrl: crlvArquivoDataUrl || undefined,
      crlvArquivoNome: isMoto ? crlvFileName : undefined,
      submittedAt: nowIso,
      updatedAt: nowIso,
    });

    const otp = autoVerified
      ? { sent: false, smtpConfigured: false, email: emailNorm }
      : await issuePortalEmailOtp({
          email: emailNorm,
          tipo: 'ENTREGADOR',
          targetId: created.id,
          nome: created.nome,
          baseUrl: input.baseUrl,
        });

    await logRegistro(
      'CADASTRO',
      `Novo entregador BTMFood para análise de assinatura: ${created.nome} (${vehicleMeta.label} até ${maxKm} km).`
    );

    await createNotificacao({
      portal: 'ADM',
      titulo: 'Novo entregador em análise de assinatura',
      mensagem: `${created.nome} (${vehicleMeta.label}) enviou termo assinado${
        isMoto ? ', CNH, CRLV' : ''
      } e selfie para conferência no ADM.`,
    });

    return {
      session: {
        portal: 'ENTREGADOR' as AppMode,
        targetId: created.id,
        email: emailNorm,
        nome: created.nome,
        isAdmin: false,
        emailVerificado: autoVerified,
      },
      email: emailNorm,
      targetId: created.id,
      needsEmailVerification: !autoVerified,
      signatureStatus: 'EM_ANALISE' as const,
      smtpConfigured: otp.smtpConfigured,
      sent: otp.sent,
    };
  }

  throw new ValidationError('Cadastro autônomo não disponível para este módulo.');
}

export async function syncLegacyOwnerClienteHash(): Promise<void> {
  try {
    const [admPassCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
      .limit(1);
    const [admEmailCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1);
    const masterHash = admPassCfg?.valor?.trim();
    const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();
    if (!masterHash || !masterEmail) return;

    const allCli = await db.select().from(clientes);
    for (const cli of allCli) {
      if (
        (cli.email || '').trim().toLowerCase() === masterEmail &&
        (!cli.senhaHash || !cli.senhaHash.trim())
      ) {
        await db
          .update(clientes)
          .set({ senhaHash: masterHash, email: masterEmail, emailVerificado: true })
          .where(eq(clientes.id, cli.id));
      }
    }
  } catch (err) {
    console.warn('syncLegacyOwnerClienteHash skipped:', err);
  }
}

export async function portalLogin(input: {
  portal: AppMode;
  identifier: string;
  password: string;
}): Promise<PortalAuthSessionPayload> {
  const identifier = String(input.identifier ?? '').trim().toLowerCase();
  const password = String(input.password ?? '');

  if (!identifier || !password) {
    throw new ValidationError('Preencha seus dados de acesso e senha.');
  }

  if (input.portal === 'CLIENTE') {
    const digits = stripDocumentDigits(identifier);
    const emailCandidate = identifier;
    const allCli = await db.select().from(clientes);
    const cli = allCli.find(
      (c) =>
        (digits.length === 11 && stripDocumentDigits(c.cpf) === digits) ||
        (emailCandidate.includes('@') && (c.email || '').trim().toLowerCase() === emailCandidate)
    );
    if (!cli) {
      throw new ValidationError('E-mail não encontrado, crie uma conta', 'EMAIL_NOT_FOUND');
    }

    let passwordMatches = Boolean(
      cli.senhaHash && verifyPasswordScrypt(password, cli.senhaHash)
    );

    // Repair legacy owner account created before password auth was mandatory
    if (!passwordMatches && (!cli.senhaHash || !cli.senhaHash.trim())) {
      const [admEmailCfg] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_email'))
        .limit(1);
      const [admPassCfg] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
        .limit(1);
      const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();
      if (
        (cli.email || '').trim().toLowerCase() === masterEmail &&
        admPassCfg?.valor &&
        verifyPasswordScrypt(password, admPassCfg.valor)
      ) {
        await db
          .update(clientes)
          .set({ senhaHash: admPassCfg.valor, email: masterEmail })
          .where(eq(clientes.id, cli.id));
        passwordMatches = true;
      }
    }

    if (!passwordMatches) {
      throw new ValidationError(
        'Senha incorreta, clique em Esqueci a senha',
        'WRONG_PASSWORD'
      );
    }
    if (cli.bloqueado) {
      throw new ValidationError('Sua conta foi bloqueada pelo Administrativo do BTMFood.');
    }
    const sessionNonce = await issueClienteSingleDeviceSessionNonce(cli.id);
    return {
      portal: 'CLIENTE',
      targetId: cli.id,
      email: (cli.email || '').trim().toLowerCase(),
      nome: cli.nome,
      isAdmin: false,
      emailVerificado: cli.emailVerificado,
      sessionNonce,
    };
  }

  if (input.portal === 'LOJA') {
    const digits = stripDocumentDigits(identifier);
    const emailCandidate = identifier;
    const allLojas = await db.select().from(lojas);
    const loja = allLojas.find(
      (l) =>
        (digits.length >= 11 && stripDocumentDigits(l.documento) === digits) ||
        (emailCandidate.includes('@') && (l.email || '').trim().toLowerCase() === emailCandidate)
    );
    if (!loja) {
      throw new ValidationError(
        'Loja não encontrada. Clique em "Crie uma conta" para cadastrar sua loja.',
        'EMAIL_NOT_FOUND'
      );
    }
    if (!loja.senhaHash || !verifyPasswordScrypt(password, loja.senhaHash)) {
      throw new ValidationError(
        'Senha incorreta, clique em Esqueci a senha',
        'WRONG_PASSWORD'
      );
    }
    return {
      portal: 'LOJA',
      targetId: loja.id,
      email: (loja.email || '').trim().toLowerCase(),
      nome: loja.nome,
      isAdmin: false,
      canManageMaintenance: false,
      emailVerificado: loja.emailVerificado,
    };
  }

  if (input.portal === 'ENTREGADOR') {
    const emailCandidate = identifier;
    const digits = stripDocumentDigits(identifier);
    const allEnts = await db.select().from(entregadores);
    const ent = allEnts.find(
      (e) =>
        (emailCandidate.includes('@') && (e.email || '').trim().toLowerCase() === emailCandidate) ||
        (digits.length === 11 && stripDocumentDigits(e.cpf) === digits)
    );
    if (!ent) {
      throw new ValidationError('E-mail não encontrado, crie uma conta', 'EMAIL_NOT_FOUND');
    }
    if (!ent.senhaHash || !verifyPasswordScrypt(password, ent.senhaHash)) {
      throw new ValidationError(
        'Senha incorreta, clique em Esqueci a senha',
        'WRONG_PASSWORD'
      );
    }
    if (ent.motivoSuspensao && ent.motivoSuspensao.trim()) {
      throw new ValidationError(
        'Sua conta de entregador está suspensa pelo Administrativo do BTMFood.'
      );
    }
    if (ent.bloqueadoAte && new Date(ent.bloqueadoAte).getTime() > Date.now()) {
      throw new ValidationError(
        'Sua conta de entregador está temporariamente bloqueada.'
      );
    }
    const admFaceExemptIds = await getAdmFaceExemptDriverIds();
    return {
      portal: 'ENTREGADOR',
      targetId: ent.id,
      email: (ent.email || '').trim().toLowerCase(),
      nome: ent.nome,
      isAdmin: false,
      canManageMaintenance: false,
      dispensaReconhecimentoFacial: admFaceExemptIds.has(ent.id),
      emailVerificado: ent.emailVerificado,
    };
  }

  if (input.portal === 'ADM') {
    await ensurePricingConfigs();
    const emailNorm = identifier;
    const identDigits = stripDocumentDigits(identifier);

    const tryAuthenticateSocio = async (
      rawIdent: string
    ): Promise<PortalAuthSessionPayload | null> => {
      const identLower = rawIdent.trim().toLowerCase();
      const socioDigits = stripDocumentDigits(rawIdent);
      const allSocios = await db.select().from(socios);
      const matchedSocio = allSocios.find(
        (s) =>
          (s.email && s.email.trim().toLowerCase() === identLower) ||
          (socioDigits.length >= 11 && stripDocumentDigits(s.cpfCnpj) === socioDigits)
      );
      if (!matchedSocio) return null;
      if (!matchedSocio.ativo) {
        throw new ValidationError('Acesso negado. Este sócio foi desativado pelo ADM.');
      }
      if (!matchedSocio.senhaHash || !verifyPasswordScrypt(password, matchedSocio.senhaHash)) {
        throw new ValidationError(
          'Senha incorreta, clique em Esqueci a senha',
          'WRONG_PASSWORD'
        );
      }
      const lockedCity = String(
        matchedSocio.cidadeTravada || matchedSocio.cidadesRegras?.[0]?.cidade || ''
      ).trim();
      if (!lockedCity) {
        throw new ValidationError('Acesso negado. Sócio sem cidade travada configurada pelo ADM.');
      }
      const cleanPerms = (Array.isArray(matchedSocio.permissoes)
        ? matchedSocio.permissoes
        : []
      ).filter((p) => (SOCIO_PERMISSION_TABS as readonly string[]).includes(p));
      if (cleanPerms.length === 0) {
        throw new ValidationError(
          'Acesso negado. Nenhuma permissão liberada para este sócio. Fale com o ADM.'
        );
      }
      return {
        portal: 'ADM',
        targetId: matchedSocio.id,
        email: (matchedSocio.email || `socio-${matchedSocio.id}@btmfood.local`).trim().toLowerCase(),
        nome: matchedSocio.nome,
        isAdmin: false,
        isSocio: true,
        canManageMaintenance: false,
        cidadeTravada: lockedCity,
        permissoes: cleanPerms,
        emailVerificado: true,
      };
    };

    // 1. Verifica Administrador principal (Master ADM)
    const [admPassCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
      .limit(1);
    const [admEmailCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1);
    const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();

    const allColabs = await db.select().from(colaboradores);
    const ownerColab = allColabs.find(
      (c) => (c.email || '').trim().toLowerCase() === masterEmail && c.isAdmin && c.ativo
    );

    let isMasterIdentifier = Boolean(emailNorm && emailNorm === masterEmail);
    if (!isMasterIdentifier && identDigits.length === 11) {
      if (ownerColab?.cpf && stripDocumentDigits(ownerColab.cpf) === identDigits) {
        isMasterIdentifier = true;
      } else {
        const allCli = await db.select().from(clientes);
        const ownerCli = allCli.find(
          (c) =>
            (c.email || '').trim().toLowerCase() === masterEmail &&
            stripDocumentDigits(c.cpf) === identDigits
        );
        if (ownerCli) {
          isMasterIdentifier = true;
        }
      }
    }

    if (isMasterIdentifier) {
      const matchesMasterHash = Boolean(
        admPassCfg?.valor && verifyPasswordScrypt(password, admPassCfg.valor)
      );
      const matchesOwnerColabHash = Boolean(
        ownerColab?.senhaHash && verifyPasswordScrypt(password, ownerColab.senhaHash)
      );

      if (!matchesMasterHash && !matchesOwnerColabHash) {
        throw new ValidationError(
          'Senha incorreta, clique em Esqueci a senha',
          'WRONG_PASSWORD'
        );
      }

      return {
        portal: 'ADM',
        targetId: ownerColab?.id ?? null,
        email: masterEmail,
        nome: ownerColab?.nome?.trim() || 'Gilberto Macedo',
        isAdmin: true,
        isSocio: false,
        canManageMaintenance: true,
        permissoes: [...ADM_SIDEBAR_TABS],
        emailVerificado: true,
      };
    }

    // 2. Verifica Colaborador (Administrador ou Operacional)
    const matchedColab = allColabs.find(
      (c) =>
        (c.email || '').trim().toLowerCase() === emailNorm ||
        (c.username && c.username.trim().toLowerCase() === emailNorm) ||
        (identDigits.length === 11 && c.cpf && stripDocumentDigits(c.cpf) === identDigits)
    );
    if (matchedColab) {
      if (!matchedColab.ativo) {
        throw new ValidationError('Acesso negado. Colaborador inativo ou desativado pelo ADM.');
      }
      if (!matchedColab.senhaHash || !verifyPasswordScrypt(password, matchedColab.senhaHash)) {
        throw new ValidationError(
          'Senha incorreta, clique em Esqueci a senha',
          'WRONG_PASSWORD'
        );
      }
      const perms = Array.isArray(matchedColab.permissoes)
        ? matchedColab.permissoes.filter((p) => matchedColab.isAdmin || p !== 'Configurações')
        : [];
      return {
        portal: 'ADM',
        targetId: matchedColab.id,
        email: (matchedColab.email || '').trim().toLowerCase(),
        nome: matchedColab.nome,
        isAdmin: Boolean(matchedColab.isAdmin),
        isSocio: false,
        canManageMaintenance: Boolean(matchedColab.ativo),
        username: matchedColab.username || matchedColab.email,
        permissoes: matchedColab.isAdmin ? [...ADM_SIDEBAR_TABS] : perms,
        emailVerificado: matchedColab.isAdmin ? true : matchedColab.emailVerificado,
        senhaNumeric6Changed: Boolean(matchedColab.senhaNumeric6Changed),
      };
    }

    // 3. Verifica Sócio ativo
    const socioSession = await tryAuthenticateSocio(identifier);
    if (socioSession) return socioSession;

    throw new ValidationError('Acesso negado. Esta conta não é administradora.');
  }

  throw new ValidationError('Portal inválido.');
}

/**
 * Always resolves the authoritative portal session directly from PostgreSQL
 * using the authenticated user's real DB ID (never trusting stale client cache).
 */
export async function resolveAuthoritativePortalSessionFromDb(session: {
  portal: AppMode;
  targetId: number | null;
  email: string;
  isAdmin?: boolean;
  isSocio?: boolean;
  cidadeTravada?: string;
  username?: string;
  permissoes?: string[];
  senhaNumeric6Changed?: boolean;
  sessionNonce?: string;
}): Promise<PortalAuthSessionPayload | null> {
  const emailNorm = String(session.email ?? '').trim().toLowerCase();

  if (session.portal === 'CLIENTE') {
    if (!session.targetId || !Number.isInteger(session.targetId)) {
      return null;
    }
    const validDevice = await verifyClienteSingleDeviceSessionNonce(
      session.targetId,
      session.sessionNonce
    );
    if (!validDevice) {
      return null;
    }
    const [cli] = await db
      .select()
      .from(clientes)
      .where(eq(clientes.id, session.targetId))
      .limit(1);
    if (!cli || cli.bloqueado) return null;
    const activeNonce =
      session.sessionNonce ||
      (await issueClienteSingleDeviceSessionNonce(cli.id));
    return {
      portal: 'CLIENTE',
      targetId: cli.id,
      email: (cli.email || emailNorm).trim().toLowerCase(),
      nome: cli.nome,
      isAdmin: false,
      emailVerificado: Boolean(cli.emailVerificado),
      sessionNonce: activeNonce,
    };
  }

  if (session.portal === 'LOJA') {
    if (!session.targetId || !Number.isInteger(session.targetId)) {
      return null;
    }
    const [loja] = await db
      .select()
      .from(lojas)
      .where(eq(lojas.id, session.targetId))
      .limit(1);
    if (!loja) return null;
    return {
      portal: 'LOJA',
      targetId: loja.id,
      email: (loja.email || emailNorm).trim().toLowerCase(),
      nome: loja.nome,
      isAdmin: false,
      emailVerificado: Boolean(loja.emailVerificado),
    };
  }

  if (session.portal === 'ENTREGADOR') {
    if (!session.targetId || !Number.isInteger(session.targetId)) {
      return null;
    }
    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, session.targetId))
      .limit(1);
    if (!ent) return null;
    if (ent.motivoSuspensao && ent.motivoSuspensao.trim()) return null;
    if (ent.bloqueadoAte && new Date(ent.bloqueadoAte).getTime() > Date.now()) {
      return null;
    }
    const admFaceExemptIds = await getAdmFaceExemptDriverIds();
    return {
      portal: 'ENTREGADOR',
      targetId: ent.id,
      email: (ent.email || emailNorm).trim().toLowerCase(),
      nome: ent.nome,
      isAdmin: false,
      canManageMaintenance: false,
      dispensaReconhecimentoFacial: admFaceExemptIds.has(ent.id),
      emailVerificado: Boolean(ent.emailVerificado),
    };
  }

  if (session.portal === 'ADM') {
    if (session.isSocio) {
      if (!session.targetId || !Number.isInteger(session.targetId)) return null;
      const [socio] = await db
        .select()
        .from(socios)
        .where(eq(socios.id, session.targetId))
        .limit(1);
      if (!socio || !socio.ativo) return null;
      const lockedCity = String(
        socio.cidadeTravada || socio.cidadesRegras?.[0]?.cidade || ''
      ).trim();
      if (!lockedCity) return null;
      const cleanPerms = (Array.isArray(socio.permissoes)
        ? socio.permissoes
        : []
      ).filter((p) => (SOCIO_PERMISSION_TABS as readonly string[]).includes(p));
      if (cleanPerms.length === 0) return null;
      return {
        portal: 'ADM',
        targetId: socio.id,
        email: (socio.email || `socio-${socio.id}@btmfood.local`).trim().toLowerCase(),
        nome: socio.nome,
        isAdmin: false,
        isSocio: true,
        canManageMaintenance: false,
        cidadeTravada: lockedCity,
        permissoes: cleanPerms,
        emailVerificado: true,
      };
    }

    if (session.targetId && Number.isInteger(session.targetId)) {
      const [colab] = await db
        .select()
        .from(colaboradores)
        .where(eq(colaboradores.id, session.targetId))
        .limit(1);
      if (colab) {
        if (!colab.ativo) return null;
        return {
          portal: 'ADM',
          targetId: colab.id,
          email: (colab.email || emailNorm).trim().toLowerCase(),
          nome: colab.nome,
          isAdmin: Boolean(colab.isAdmin),
          isSocio: false,
          canManageMaintenance: true,
          username: colab.username || colab.email,
          permissoes: colab.isAdmin
            ? [...ADM_SIDEBAR_TABS]
            : Array.isArray(colab.permissoes)
            ? colab.permissoes
            : [],
          emailVerificado: true,
          senhaNumeric6Changed: Boolean(
            colab.senhaNumeric6Changed ?? session.senhaNumeric6Changed
          ),
        };
      }
    }

    if (session.isAdmin) {
      const [admEmailCfg] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_email'))
        .limit(1);
      const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();
      if (emailNorm && emailNorm === masterEmail) {
        return {
          portal: 'ADM',
          targetId: session.targetId ?? null,
          email: masterEmail,
          nome: 'Gilberto Macedo',
          isAdmin: true,
          isSocio: false,
          canManageMaintenance: true,
          permissoes: [...ADM_SIDEBAR_TABS],
          emailVerificado: true,
        };
      }
    }

    return null;
  }

  return null;
}

export async function resolvePortalSessionByFirebaseEmail(input: {
  email: string;
  portal: AppMode;
  emailVerified?: boolean;
  displayName?: string | null;
}): Promise<PortalAuthSessionPayload | null> {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  if (!emailNorm) return null;
  const fallbackName =
    (input.displayName || '').trim() ||
    emailNorm.split('@')[0] ||
    'Usuário BTMFood';

  if (input.portal === 'ADM') {
    const [admEmailCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1);
    const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL)
      .trim()
      .toLowerCase();

    if (
      input.emailVerified === true &&
      (emailNorm === masterEmail || emailNorm === OWNER_BYPASS_EMAIL)
    ) {
      const allColabs = await db.select().from(colaboradores);
      const ownerColab = allColabs.find(
        (c) => (c.email || '').trim().toLowerCase() === emailNorm
      );
      return {
        portal: 'ADM',
        targetId: ownerColab?.id ?? null,
        email: emailNorm,
        nome: ownerColab?.nome || 'Gilberto Macedo',
        isAdmin: true,
        isSocio: false,
        canManageMaintenance: true,
        permissoes: [...ADM_SIDEBAR_TABS],
        emailVerificado: true,
      };
    }

    if (input.emailVerified !== true) {
      return null;
    }

    const allColabs = await db.select().from(colaboradores);
    const matchedColab = allColabs.find(
      (c) => (c.email || '').trim().toLowerCase() === emailNorm && c.ativo
    );
    if (matchedColab) {
      return {
        portal: 'ADM',
        targetId: matchedColab.id,
        email: emailNorm,
        nome: matchedColab.nome,
        isAdmin: Boolean(matchedColab.isAdmin),
        isSocio: false,
        canManageMaintenance: true,
        username: matchedColab.username || matchedColab.email,
        permissoes: matchedColab.isAdmin
          ? [...ADM_SIDEBAR_TABS]
          : Array.isArray(matchedColab.permissoes)
          ? matchedColab.permissoes
          : [],
        emailVerificado: true,
      };
    }

    const allSocios = await db.select().from(socios);
    const matchedSocio = allSocios.find(
      (s) => (s.email || '').trim().toLowerCase() === emailNorm && s.ativo
    );
    if (matchedSocio) {
      const lockedCity = String(
        matchedSocio.cidadeTravada ||
          matchedSocio.cidadesRegras?.[0]?.cidade ||
          ''
      ).trim();
      const cleanPerms = (Array.isArray(matchedSocio.permissoes)
        ? matchedSocio.permissoes
        : []
      ).filter((p) => (SOCIO_PERMISSION_TABS as readonly string[]).includes(p));
      if (lockedCity && cleanPerms.length > 0) {
        return {
          portal: 'ADM',
          targetId: matchedSocio.id,
          email: emailNorm,
          nome: matchedSocio.nome,
          isAdmin: false,
          isSocio: true,
          canManageMaintenance: false,
          cidadeTravada: lockedCity,
          permissoes: cleanPerms,
          emailVerificado: true,
        };
      }
    }

    return null;
  }

  if (input.portal === 'CLIENTE') {
    const allClientes = await db.select().from(clientes);
    const cli = allClientes.find(
      (c) => (c.email || '').trim().toLowerCase() === emailNorm
    );
    if (cli) {
      if (cli.bloqueado) return null;
      const sessionNonce = await issueClienteSingleDeviceSessionNonce(cli.id);
      return {
        portal: 'CLIENTE',
        targetId: cli.id,
        email: emailNorm,
        nome: cli.nome || fallbackName,
        isAdmin: false,
        emailVerificado: true,
        sessionNonce,
      };
    }
    return {
      portal: 'CLIENTE',
      targetId: null,
      email: emailNorm,
      nome: fallbackName,
      isAdmin: false,
      emailVerificado: true,
    };
  }

  if (input.portal === 'LOJA') {
    const allLojas = await db.select().from(lojas);
    const loja = allLojas.find(
      (l) => (l.email || '').trim().toLowerCase() === emailNorm
    );
    if (loja) {
      return {
        portal: 'LOJA',
        targetId: loja.id,
        email: emailNorm,
        nome: loja.nome || fallbackName,
        isAdmin: false,
        emailVerificado: true,
      };
    }
    return {
      portal: 'LOJA',
      targetId: null,
      email: emailNorm,
      nome: fallbackName,
      isAdmin: false,
      emailVerificado: true,
    };
  }

  if (input.portal === 'ENTREGADOR') {
    const allEnt = await db.select().from(entregadores);
    const ent = allEnt.find(
      (e) => (e.email || '').trim().toLowerCase() === emailNorm
    );
    if (ent) {
      if (ent.motivoSuspensao && ent.motivoSuspensao.trim()) return null;
      if (ent.bloqueadoAte && new Date(ent.bloqueadoAte).getTime() > Date.now()) {
        return null;
      }
      const admFaceExemptIds = await getAdmFaceExemptDriverIds();
      return {
        portal: 'ENTREGADOR',
        targetId: ent.id,
        email: emailNorm,
        nome: ent.nome || fallbackName,
        isAdmin: false,
        canManageMaintenance: false,
        dispensaReconhecimentoFacial: admFaceExemptIds.has(ent.id),
        emailVerificado: true,
      };
    }
    return {
      portal: 'ENTREGADOR',
      targetId: null,
      email: emailNorm,
      nome: fallbackName,
      isAdmin: false,
      canManageMaintenance: false,
      emailVerificado: true,
    };
  }

  return null;
}

const ADM_FIRST_SETUP_FLAG_KEY = 'adm_first_setup_completed';

export async function getFirstAdmSetupStatus(): Promise<{
  needsFirstAdmSetup: boolean;
}> {
  await ensurePricingConfigs();
  const [flagRow] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, ADM_FIRST_SETUP_FLAG_KEY))
    .limit(1);
  return {
    needsFirstAdmSetup: flagRow?.valor !== 'true',
  };
}

export async function completeFirstAdmSetup(input: {
  email: string;
  password: string;
  dataNascimento?: string;
}): Promise<PortalAuthSessionPayload> {
  await ensurePricingConfigs();

  const [flagRow] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, ADM_FIRST_SETUP_FLAG_KEY))
    .limit(1);

  if (flagRow?.valor === 'true') {
    throw new ValidationError('Acesso negado. O primeiro ADM já foi criado.');
  }

  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const password = String(input.password ?? '');

  if (emailNorm !== OWNER_BYPASS_EMAIL) {
    throw new ValidationError(
      'Acesso negado. Apenas o email beto.maced@gmail.com pode criar o primeiro ADM.'
    );
  }
  const birthCheck = validateAdultBirthDate(input.dataNascimento);
  if (!birthCheck.ok) {
    throw new ValidationError(birthCheck.error);
  }
  const pwdErr = validateStrongPassword(password, {
    dataNascimento: birthCheck.isoDate,
  });
  if (pwdErr) {
    throw new ValidationError(pwdErr);
  }

  const senhaHash = hashPasswordScrypt(password);
  const senhaEnc = encryptAdmSecret(password);
  const now = new Date();

  for (const item of [
    { chave: 'adm_master_email', valor: OWNER_BYPASS_EMAIL },
    { chave: 'adm_master_senha_hash', valor: senhaHash },
    { chave: 'adm_master_senha_enc', valor: senhaEnc },
    { chave: 'adm_master_beto2103_v1_applied', valor: 'true' },
    { chave: 'adm_colab_beto2103_synced_v1', valor: 'true' },
    { chave: ADM_FIRST_SETUP_FLAG_KEY, valor: 'true' },
  ]) {
    await db
      .insert(configuracoes)
      .values({ chave: item.chave, valor: item.valor, updatedAt: now })
      .onConflictDoUpdate({
        target: configuracoes.chave,
        set: { valor: item.valor, updatedAt: now },
      });
  }
  await saveAccountBirthDate('ADM:owner', birthCheck.isoDate);

  const allColabs = await db.select().from(colaboradores);
  const existingOwner = allColabs.find(
    (c) => c.email.toLowerCase() === OWNER_BYPASS_EMAIL
  );

  let ownerColabId: number | null = null;
  if (existingOwner) {
    const [updated] = await db
      .update(colaboradores)
      .set({
        nome: existingOwner.nome || 'Gilberto Macedo',
        cargo: existingOwner.cargo || 'Administrador Master',
        senhaHash,
        isAdmin: true,
        ativo: true,
        emailVerificado: true,
        permissoes: [...ADM_SIDEBAR_TABS],
      })
      .where(eq(colaboradores.id, existingOwner.id))
      .returning();
    ownerColabId = updated?.id ?? existingOwner.id;
  } else {
    const [created] = await db
      .insert(colaboradores)
      .values({
        nome: 'Gilberto Macedo',
        cargo: 'Administrador Master',
        username: OWNER_BYPASS_EMAIL,
        email: OWNER_BYPASS_EMAIL,
        emailVerificado: true,
        senhaHash,
        senhaNumeric6Changed: true,
        isAdmin: true,
        permissoes: [...ADM_SIDEBAR_TABS],
        telefone: '',
        ativo: true,
      })
      .returning();
    ownerColabId = created?.id ?? null;
  }

  await logRegistro(
    'CADASTRO_ADM',
    `Primeiro ADM principal criado com sucesso (${OWNER_BYPASS_EMAIL}).`
  );

  return {
    portal: 'ADM',
    targetId: ownerColabId,
    email: OWNER_BYPASS_EMAIL,
    nome: 'Gilberto Macedo',
    isAdmin: true,
    isSocio: false,
    permissoes: [...ADM_SIDEBAR_TABS],
    emailVerificado: true,
  };
}

export async function verifyPortalEmailCodePublic(params: {
  email: string;
  tipo: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM' | 'USER';
  code: string;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  const cleanCode = String(params.code ?? '').trim();
  if (!isValidEmail(emailNorm) || !/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Informe e-mail válido e código de 6 dígitos.');
  }

  const now = new Date();
  const conditions = [
    eq(emailVerificacoes.email, emailNorm),
    eq(emailVerificacoes.consumed, false),
    gt(emailVerificacoes.expiresAt, now),
  ];
  if (params.tipo && params.tipo !== 'USER') {
    conditions.push(eq(emailVerificacoes.tipo, params.tipo));
  }

  const candidates = await db
    .select()
    .from(emailVerificacoes)
    .where(and(...conditions))
    .orderBy(desc(emailVerificacoes.id))
    .limit(10);

  const matched = candidates.find((c) => verifyOtpCode(cleanCode, c.codeHash));
  if (!matched) {
    throw new ValidationError('Código inválido ou expirado.');
  }

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(eq(emailVerificacoes.id, matched.id));

  await markEmailVerifiedForPortal(
    emailNorm,
    matched.tipo || params.tipo,
    matched.targetId ?? null
  );

  await logRegistro(
    'EMAIL_CONFIRMADO',
    `E-mail verificado no BTMFood (${matched.tipo || params.tipo}): ${emailNorm}.`
  );
  return { verified: true, email: emailNorm, tipo: matched.tipo || params.tipo };
}

async function markEmailVerifiedForPortal(
  emailNorm: string,
  tipo: string,
  targetId?: number | null
) {
  const normalizedTipo = String(tipo ?? '').trim().toUpperCase();

  if (normalizedTipo === 'CLIENTE') {
    if (targetId) {
      await db
        .update(clientes)
        .set({ emailVerificado: true })
        .where(eq(clientes.id, targetId));
    } else {
      const allCli = await db.select().from(clientes);
      for (const cli of allCli) {
        if ((cli.email || '').trim().toLowerCase() === emailNorm) {
          await db
            .update(clientes)
            .set({ emailVerificado: true })
            .where(eq(clientes.id, cli.id));
        }
      }
    }
    await db
      .update(users)
      .set({ emailVerificado: true })
      .where(and(eq(users.email, emailNorm), eq(users.portal, 'CLIENTE')));
    return;
  }

  if (normalizedTipo === 'LOJA') {
    const matchingLojas = targetId
      ? await db.select().from(lojas).where(eq(lojas.id, targetId))
      : (await db.select().from(lojas)).filter(
          (l) => (l.email || '').trim().toLowerCase() === emailNorm
        );
    for (const loja of matchingLojas) {
      await db
        .update(lojas)
        .set({
          emailVerificado: true,
          ativa: loja.aprovadoAdm !== false,
        })
        .where(eq(lojas.id, loja.id));
    }
    await db
      .update(users)
      .set({ emailVerificado: true })
      .where(and(eq(users.email, emailNorm), eq(users.portal, 'LOJA')));
    return;
  }

  if (normalizedTipo === 'ENTREGADOR') {
    if (targetId) {
      await db
        .update(entregadores)
        .set({ emailVerificado: true })
        .where(eq(entregadores.id, targetId));
    } else {
      const allEnts = await db.select().from(entregadores);
      for (const ent of allEnts) {
        if ((ent.email || '').trim().toLowerCase() === emailNorm) {
          await db
            .update(entregadores)
            .set({ emailVerificado: true })
            .where(eq(entregadores.id, ent.id));
        }
      }
    }
    await db
      .update(users)
      .set({ emailVerificado: true })
      .where(and(eq(users.email, emailNorm), eq(users.portal, 'ENTREGADOR')));
    return;
  }

  if (normalizedTipo === 'ADM') {
    if (targetId) {
      await db
        .update(colaboradores)
        .set({ emailVerificado: true, ativo: true })
        .where(eq(colaboradores.id, targetId));
    } else {
      const allColabs = await db.select().from(colaboradores);
      for (const col of allColabs) {
        if ((col.email || '').trim().toLowerCase() === emailNorm) {
          await db
            .update(colaboradores)
            .set({ emailVerificado: true, ativo: true })
            .where(eq(colaboradores.id, col.id));
        }
      }
    }
    await db
      .update(users)
      .set({ emailVerificado: true })
      .where(and(eq(users.email, emailNorm), eq(users.portal, 'ADM')));
    return;
  }

  await db
    .update(users)
    .set({ emailVerificado: true })
    .where(eq(users.email, emailNorm));
}

export async function isPortalEmailVerifiedInDb(
  portal: AppMode,
  targetId: number | null,
  email: string
): Promise<boolean> {
  const emailNorm = String(email ?? '').trim().toLowerCase();
  if (portal === 'CLIENTE') {
    const row = targetId
      ? (await db.select().from(clientes).where(eq(clientes.id, targetId)).limit(1))[0]
      : (await db.select().from(clientes).where(eq(clientes.email, emailNorm)).limit(1))[0];
    return Boolean(row?.emailVerificado);
  }
  if (portal === 'LOJA') {
    const row = targetId
      ? (await db.select().from(lojas).where(eq(lojas.id, targetId)).limit(1))[0]
      : (await db.select().from(lojas).where(eq(lojas.email, emailNorm)).limit(1))[0];
    return Boolean(row?.emailVerificado);
  }
  if (portal === 'ENTREGADOR') {
    const row = targetId
      ? (await db.select().from(entregadores).where(eq(entregadores.id, targetId)).limit(1))[0]
      : (await db.select().from(entregadores).where(eq(entregadores.email, emailNorm)).limit(1))[0];
    return Boolean(row?.emailVerificado);
  }
  if (portal === 'ADM' && targetId) {
    const [row] = await db
      .select()
      .from(colaboradores)
      .where(eq(colaboradores.id, targetId))
      .limit(1);
    return Boolean(row?.emailVerificado);
  }
  const [u] = await db.select().from(users).where(eq(users.email, emailNorm)).limit(1);
  return Boolean(u?.emailVerificado);
}

export async function confirmEmailByToken(token: string) {
  const parsed = verifyEmailVerificationToken(token);
  if (!parsed) {
    throw new ValidationError(
      'Link de confirmação inválido ou expirado. Solicite um novo e-mail de confirmação.'
    );
  }
  const emailNorm = parsed.email.trim().toLowerCase();
  const now = new Date();

  const [consumedRow] = await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(
      and(
        eq(emailVerificacoes.id, parsed.vid),
        eq(emailVerificacoes.email, emailNorm),
        eq(emailVerificacoes.consumed, false),
        gt(emailVerificacoes.expiresAt, now)
      )
    )
    .returning();

  if (!consumedRow) {
    const [existingRecord] = await db
      .select()
      .from(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.id, parsed.vid),
          eq(emailVerificacoes.email, emailNorm)
        )
      )
      .limit(1);
    const portalCast = (
      ['CLIENTE', 'LOJA', 'ENTREGADOR', 'ADM'].includes(parsed.tipo)
        ? parsed.tipo
        : 'CLIENTE'
    ) as AppMode;
    const alreadyVerified = await isPortalEmailVerifiedInDb(
      portalCast,
      existingRecord?.targetId ?? null,
      emailNorm
    );
    if (alreadyVerified) {
      return { verified: true, alreadyVerified: true, email: emailNorm };
    }
    throw new ValidationError(
      'Este link já foi utilizado ou expirou. Clique em REENVIAR E-MAIL DE CONFIRMAÇÃO no app.'
    );
  }

  await markEmailVerifiedForPortal(
    emailNorm,
    parsed.tipo,
    consumedRow.targetId ?? null
  );
  await logRegistro(
    'EMAIL_CONFIRMADO',
    `E-mail confirmado via link (${parsed.tipo}): ${emailNorm}.`
  );
  return { verified: true, alreadyVerified: false, email: emailNorm };
}

export async function adminConfirmPortalUserEmail(params: {
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
  targetId: number;
}) {
  if (params.portal === 'CLIENTE') {
    const [updated] = await db
      .update(clientes)
      .set({ emailVerificado: true })
      .where(eq(clientes.id, params.targetId))
      .returning();
    if (!updated) throw new ValidationError('Cliente não encontrado.');
    await logRegistro(
      'EMAIL_CONFIRMADO',
      `ADM confirmou e-mail do cliente ${updated.nome} (${updated.email}).`
    );
    return { ok: true, email: updated.email };
  }
  if (params.portal === 'ENTREGADOR') {
    const [updated] = await db
      .update(entregadores)
      .set({ emailVerificado: true })
      .where(eq(entregadores.id, params.targetId))
      .returning();
    if (!updated) throw new ValidationError('Entregador não encontrado.');
    await logRegistro(
      'EMAIL_CONFIRMADO',
      `ADM confirmou e-mail do entregador ${updated.nome} (${updated.email}).`
    );
    return { ok: true, email: updated.email };
  }
  const [loja] = await db
    .select()
    .from(lojas)
    .where(eq(lojas.id, params.targetId))
    .limit(1);
  if (!loja) throw new ValidationError('Loja não encontrada.');
  await db
    .update(lojas)
    .set({
      emailVerificado: true,
      ativa: loja.aprovadoAdm !== false,
    })
    .where(eq(lojas.id, loja.id));
  await logRegistro(
    'EMAIL_CONFIRMADO',
    `ADM confirmou e-mail da loja ${loja.nome} (${loja.email}).`
  );
  return { ok: true, email: loja.email };
}

export async function requestPasswordRecovery(input: {
  portal: AppMode;
  email: string;
  cpf?: string;
  baseUrl?: string;
}) {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError('Informe um email válido para recuperar a senha.');
  }

  let targetId: number | null = null;
  let recipientName = 'BTMFood';

  if (input.portal === 'ADM') {
    const [allColabs, allSocios, admEmailRows] = await Promise.all([
      db.select().from(colaboradores),
      db.select().from(socios),
      db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_email'))
        .limit(1),
    ]);
    const matchedColab = allColabs.find(
      (c) => c.ativo && (c.email || '').trim().toLowerCase() === emailNorm
    );
    const matchedSocio = allSocios.find(
      (s) => s.ativo && (s.email || '').trim().toLowerCase() === emailNorm
    );
    const masterEmail = (admEmailRows[0]?.valor || OWNER_BYPASS_EMAIL)
      .trim()
      .toLowerCase();
    const matchesMaster = emailNorm === masterEmail;

    if (matchesMaster || matchedColab || matchedSocio) {
      targetId = matchedColab?.id ?? matchedSocio?.id ?? null;
      recipientName =
        matchedColab?.nome || matchedSocio?.nome || 'Administrador BTMFood';
      await issuePortalEmailOtp({
        email: emailNorm,
        tipo: 'PASSWORD_RESET',
        resetPortal: 'ADM',
        targetId,
        nome: recipientName,
        baseUrl: input.baseUrl,
      });
    }

    // Never reveal whether the ADM email exists in the system
    return {
      ok: true,
      message: 'Se esse e-mail estiver cadastrado, você receberá um código.',
    };
  } else if (input.portal === 'CLIENTE') {
    const allCli = await db.select().from(clientes);
    const cli = allCli.find((c) => (c.email || '').trim().toLowerCase() === emailNorm);
    if (!cli) {
      throw new ValidationError('E-mail não encontrado, crie uma conta', 'EMAIL_NOT_FOUND');
    }
    targetId = cli.id;
    recipientName = cli.nome;
  } else if (input.portal === 'LOJA') {
    const allLojas = await db.select().from(lojas);
    const loja = allLojas.find((l) => (l.email || '').trim().toLowerCase() === emailNorm);
    if (!loja) {
      throw new ValidationError('E-mail não encontrado, crie uma conta', 'EMAIL_NOT_FOUND');
    }
    targetId = loja.id;
    recipientName = loja.nome;
  } else if (input.portal === 'ENTREGADOR') {
    const allEnts = await db.select().from(entregadores);
    const ent = allEnts.find((e) => (e.email || '').trim().toLowerCase() === emailNorm);
    if (!ent) {
      throw new ValidationError('E-mail não encontrado, crie uma conta', 'EMAIL_NOT_FOUND');
    }
    targetId = ent.id;
    recipientName = ent.nome;
  }

  const otp = await issuePortalEmailOtp({
    email: emailNorm,
    tipo: 'PASSWORD_RESET',
    resetPortal: input.portal,
    targetId,
    nome: recipientName,
    baseUrl: input.baseUrl,
  });
  return {
    ...otp,
    ok: true,
    message: 'Verifique seu e-mail, enviamos o link',
  };
}

export async function getPasswordResetLinkInfo(token: string) {
  const payload = verifyPasswordResetLinkToken(token);
  if (!payload) {
    throw new ValidationError('Link de redefinição inválido ou expirado.');
  }
  const [row] = await db
    .select()
    .from(emailVerificacoes)
    .where(eq(emailVerificacoes.id, payload.vid))
    .limit(1);
  const expectedPortalTipo = `PASSWORD_RESET:${payload.portal}`;
  if (
    !row ||
    row.consumed ||
    (row.tipo !== expectedPortalTipo && row.tipo !== 'PASSWORD_RESET') ||
    row.email.trim().toLowerCase() !== payload.email ||
    new Date(row.expiresAt).getTime() < Date.now()
  ) {
    throw new ValidationError('Link de redefinição já utilizado ou expirado.');
  }
  return payload;
}

export async function completePasswordResetByLink(input: {
  token: string;
  newPassword: string;
  confirmPassword?: string;
}) {
  const payload = await getPasswordResetLinkInfo(input.token);
  if (payload.portal === 'ADM') {
    throw new ValidationError(
      'A senha do ADM só pode ser redefinida informando o código de 6 dígitos enviado por e-mail.'
    );
  }
  const newPassword = String(input.newPassword ?? '');
  if (
    input.confirmPassword !== undefined &&
    newPassword !== String(input.confirmPassword)
  ) {
    throw new ValidationError('As senhas digitadas não conferem.');
  }

  let personal: { cpf?: string; telefone?: string; dataNascimento?: string | null } = {};
  if (payload.portal === 'CLIENTE') {
    const allCli = await db.select().from(clientes);
    const cli = allCli.find((c) => (c.email || '').trim().toLowerCase() === payload.email);
    if (cli) {
      personal = {
        cpf: cli.cpf,
        telefone: cli.telefone,
        dataNascimento: await getAccountBirthDate(`CLIENTE:${cli.id}`),
      };
    }
  } else if (payload.portal === 'LOJA') {
    const allLojas = await db.select().from(lojas);
    const loj = allLojas.find((l) => (l.email || '').trim().toLowerCase() === payload.email);
    if (loj) {
      personal = {
        cpf: loj.documento,
        dataNascimento: await getAccountBirthDate(`LOJA:${loj.id}`),
      };
    }
  } else if (payload.portal === 'ENTREGADOR') {
    const allEnts = await db.select().from(entregadores);
    const ent = allEnts.find((e) => (e.email || '').trim().toLowerCase() === payload.email);
    if (ent) {
      personal = {
        cpf: ent.cpf,
        telefone: ent.telefone,
        dataNascimento: await getAccountBirthDate(`ENTREGADOR:${ent.id}`),
      };
    }
  } else if (payload.portal === 'ADM') {
    const ownerDob = await getAccountBirthDate('ADM:owner');
    personal = { dataNascimento: ownerDob };
  }

  const pwdErr = validateStrongPassword(newPassword, personal);
  if (pwdErr) {
    throw new ValidationError(pwdErr);
  }

  const newHash = hashPasswordScrypt(newPassword);

  if (payload.portal === 'CLIENTE') {
    const allCli = await db.select().from(clientes);
    const matched = allCli.filter(
      (c) => (c.email || '').trim().toLowerCase() === payload.email
    );
    for (const cli of matched) {
      await db
        .update(clientes)
        .set({ senhaHash: newHash, emailVerificado: true, email: payload.email })
        .where(eq(clientes.id, cli.id));
    }
  } else if (payload.portal === 'LOJA') {
    const allLojas = await db.select().from(lojas);
    const matched = allLojas.filter(
      (l) => (l.email || '').trim().toLowerCase() === payload.email
    );
    for (const loj of matched) {
      await db
        .update(lojas)
        .set({ senhaHash: newHash, emailVerificado: true, email: payload.email })
        .where(eq(lojas.id, loj.id));
    }
  } else if (payload.portal === 'ENTREGADOR') {
    const allEnts = await db.select().from(entregadores);
    const matched = allEnts.filter(
      (e) => (e.email || '').trim().toLowerCase() === payload.email
    );
    for (const ent of matched) {
      await db
        .update(entregadores)
        .set({ senhaHash: newHash, emailVerificado: true, email: payload.email })
        .where(eq(entregadores.id, ent.id));
    }
  } else if (payload.portal === 'ADM') {
    const allColabs = await db.select().from(colaboradores);
    for (const col of allColabs) {
      if ((col.email || '').trim().toLowerCase() === payload.email) {
        await db
          .update(colaboradores)
          .set({ senhaHash: newHash, emailVerificado: true, email: payload.email })
          .where(eq(colaboradores.id, col.id));
      }
    }
    const [admEmailCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1);
    const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();
    if (payload.email === masterEmail) {
      const now = new Date();
      for (const item of [
        { chave: 'adm_master_senha_hash', valor: newHash },
        { chave: 'adm_master_senha_enc', valor: encryptAdmSecret(newPassword) },
      ]) {
        await db
          .insert(configuracoes)
          .values({ chave: item.chave, valor: item.valor, updatedAt: now })
          .onConflictDoUpdate({
            target: configuracoes.chave,
            set: { valor: item.valor, updatedAt: now },
          });
      }
    }
  }

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(eq(emailVerificacoes.id, payload.vid));

  await logPasswordChangeAudit({
    email: payload.email,
    portal: payload.portal,
    method: 'LINK_EMAIL',
  });

  return { ok: true, email: payload.email, portal: payload.portal };
}

export async function confirmPasswordRecovery(input: {
  portal: AppMode;
  email: string;
  code: string;
  newPassword: string;
  confirmPassword?: string;
  cpf?: string;
}) {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const cleanCode = String(input.code ?? '').trim();
  const newPassword = String(input.newPassword ?? '');

  if (!isValidEmail(emailNorm) || !/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Informe e-mail válido e o código de 6 dígitos.');
  }
  if (
    input.confirmPassword !== undefined &&
    newPassword !== String(input.confirmPassword)
  ) {
    throw new ValidationError('As duas senhas digitadas não conferem.');
  }

  let recoveryPersonal: { cpf?: string; telefone?: string; dataNascimento?: string | null } = {
    cpf: input.cpf,
  };
  if (input.portal === 'CLIENTE') {
    const [cli] = await db.select().from(clientes).where(eq(clientes.email, emailNorm)).limit(1);
    if (cli) {
      recoveryPersonal = {
        cpf: cli.cpf,
        telefone: cli.telefone,
        dataNascimento: await getAccountBirthDate(`CLIENTE:${cli.id}`),
      };
    }
  } else if (input.portal === 'LOJA') {
    const [loj] = await db.select().from(lojas).where(eq(lojas.email, emailNorm)).limit(1);
    if (loj) {
      recoveryPersonal = {
        cpf: loj.documento,
        dataNascimento: await getAccountBirthDate(`LOJA:${loj.id}`),
      };
    }
  } else if (input.portal === 'ENTREGADOR') {
    const [ent] = await db.select().from(entregadores).where(eq(entregadores.email, emailNorm)).limit(1);
    if (ent) {
      recoveryPersonal = {
        cpf: ent.cpf,
        telefone: ent.telefone,
        dataNascimento: await getAccountBirthDate(`ENTREGADOR:${ent.id}`),
      };
    }
  } else if (input.portal === 'ADM') {
    const [colab] = await db.select().from(colaboradores).where(eq(colaboradores.email, emailNorm)).limit(1);
    const ownerDob = await getAccountBirthDate('ADM:owner');
    const colabDob = colab ? await getAccountBirthDate(`COLABORADOR:${colab.id}`) : null;
    recoveryPersonal = {
      cpf: input.cpf || colab?.cpf,
      telefone: colab?.telefone,
      dataNascimento: colabDob || ownerDob,
    };
  }

  const recoveryPwdErr = validateStrongPassword(newPassword, recoveryPersonal);
  if (recoveryPwdErr) {
    throw new ValidationError(recoveryPwdErr);
  }

  const portalResetTipo = `PASSWORD_RESET:${input.portal}`;
  const candidates = await db
    .select()
    .from(emailVerificacoes)
    .where(
      and(
        eq(emailVerificacoes.email, emailNorm),
        or(
          eq(emailVerificacoes.tipo, portalResetTipo),
          eq(emailVerificacoes.tipo, 'PASSWORD_RESET')
        ),
        eq(emailVerificacoes.consumed, false),
        gt(emailVerificacoes.expiresAt, new Date())
      )
    )
    .orderBy(desc(emailVerificacoes.id))
    .limit(10);

  const matched = candidates.find((c) => verifyOtpCode(cleanCode, c.codeHash));
  if (!matched) {
    throw new ValidationError('Código de recuperação inválido ou expirado.');
  }

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(eq(emailVerificacoes.id, matched.id));

  const newHash = hashPasswordScrypt(newPassword);

  if (input.portal === 'CLIENTE') {
    const allCli = await db.select().from(clientes);
    const targets = allCli.filter(
      (c) => (c.email || '').trim().toLowerCase() === emailNorm
    );
    for (const cli of targets) {
      await db
        .update(clientes)
        .set({ senhaHash: newHash, email: emailNorm })
        .where(eq(clientes.id, cli.id));
    }
  } else if (input.portal === 'LOJA') {
    const allLojas = await db.select().from(lojas);
    const targets = allLojas.filter(
      (l) => (l.email || '').trim().toLowerCase() === emailNorm
    );
    for (const loj of targets) {
      await db
        .update(lojas)
        .set({ senhaHash: newHash, email: emailNorm })
        .where(eq(lojas.id, loj.id));
    }
  } else if (input.portal === 'ENTREGADOR') {
    const allEnts = await db.select().from(entregadores);
    const targets = allEnts.filter(
      (e) => (e.email || '').trim().toLowerCase() === emailNorm
    );
    for (const ent of targets) {
      await db
        .update(entregadores)
        .set({ senhaHash: newHash, email: emailNorm })
        .where(eq(entregadores.id, ent.id));
    }
  } else if (input.portal === 'ADM') {
    const cpfDigits = stripDocumentDigits(input.cpf ?? '');
    const [admEmailCfg] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1);
    const masterEmail = (admEmailCfg?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();

    if (emailNorm === masterEmail) {
      const encSecret = encryptAdmSecret(newPassword);
      await db
        .update(colaboradores)
        .set({ senhaHash: newHash })
        .where(eq(colaboradores.email, emailNorm));
      for (const item of [
        { chave: 'adm_master_senha_hash', valor: newHash },
        { chave: 'adm_master_senha_enc', valor: encSecret },
        { chave: 'adm_master_beto2103_v1_applied', valor: 'true' },
      ]) {
        await db
          .insert(configuracoes)
          .values({ chave: item.chave, valor: item.valor, updatedAt: new Date() })
          .onConflictDoUpdate({
            target: configuracoes.chave,
            set: { valor: item.valor, updatedAt: new Date() },
          });
      }
      if (isValidCpf(cpfDigits)) {
        await db
          .insert(configuracoes)
          .values({ chave: 'adm_master_cpf', valor: maskCpf(cpfDigits), updatedAt: new Date() })
          .onConflictDoUpdate({
            target: configuracoes.chave,
            set: { valor: maskCpf(cpfDigits), updatedAt: new Date() },
          });
      }
    } else {
      const [allColabs, allSocios] = await Promise.all([
        db.select().from(colaboradores),
        db.select().from(socios),
      ]);
      const matchedColab = allColabs.find(
        (c) => c.ativo && (c.email || '').trim().toLowerCase() === emailNorm
      );
      const matchedSocio = allSocios.find(
        (s) => s.ativo && (s.email || '').trim().toLowerCase() === emailNorm
      );
      if (!matchedColab && !matchedSocio) {
        throw new ValidationError('Acesso negado. Conta administrativa não autorizada.');
      }
      if (matchedColab) {
        await db
          .update(colaboradores)
          .set({ senhaHash: newHash })
          .where(eq(colaboradores.id, matchedColab.id));
      }
      if (matchedSocio) {
        await db
          .update(socios)
          .set({ senhaHash: newHash })
          .where(eq(socios.id, matchedSocio.id));
      }
    }
  }

  await logPasswordChangeAudit({
    email: emailNorm,
    portal: input.portal,
    method: 'CODIGO_EMAIL_6_DIGITOS',
  });
  return { ok: true };
}

export async function changePortalPassword(input: {
  portal: AppMode;
  targetId?: number | null;
  email: string;
  currentPassword?: string;
  newPassword: string;
}) {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const newPassword = String(input.newPassword ?? '');

  if (input.portal === 'ADM') {
    throw new ValidationError(
      'Para alterar a senha do ADM, utilize a recuperação com código de 6 dígitos enviado por e-mail.'
    );
  }

  if (input.portal === 'CLIENTE') {
    const whereClause = input.targetId
      ? eq(clientes.id, input.targetId)
      : eq(clientes.email, emailNorm);
    const [row] = await db.select().from(clientes).where(whereClause).limit(1);
    if (!row) throw new ValidationError('Cliente não encontrado.');
    const pwdErr = validateStrongPassword(newPassword, {
      cpf: row.cpf,
      telefone: row.telefone,
      dataNascimento: await getAccountBirthDate(`CLIENTE:${row.id}`),
    });
    if (pwdErr) throw new ValidationError(pwdErr);
    if (
      row.senhaHash &&
      (!input.currentPassword || !verifyPasswordScrypt(input.currentPassword, row.senhaHash))
    ) {
      throw new ValidationError('Senha atual incorreta.', 'WRONG_PASSWORD');
    }
    const newHash = hashPasswordScrypt(newPassword);
    await db.update(clientes).set({ senhaHash: newHash }).where(eq(clientes.id, row.id));
    await logPasswordChangeAudit({
      email: row.email || emailNorm,
      portal: 'CLIENTE',
      method: 'SENHA_ATUAL',
    });
    return { ok: true };
  }

  if (input.portal === 'LOJA') {
    const whereClause = input.targetId
      ? eq(lojas.id, input.targetId)
      : eq(lojas.email, emailNorm);
    const [row] = await db.select().from(lojas).where(whereClause).limit(1);
    if (!row) throw new ValidationError('Loja não encontrada.');
    const pwdErr = validateStrongPassword(newPassword, {
      cpf: row.documento,
      dataNascimento: await getAccountBirthDate(`LOJA:${row.id}`),
    });
    if (pwdErr) throw new ValidationError(pwdErr);
    if (
      row.senhaHash &&
      (!input.currentPassword || !verifyPasswordScrypt(input.currentPassword, row.senhaHash))
    ) {
      throw new ValidationError('Senha atual incorreta.', 'WRONG_PASSWORD');
    }
    const newHash = hashPasswordScrypt(newPassword);
    await db.update(lojas).set({ senhaHash: newHash }).where(eq(lojas.id, row.id));
    await logPasswordChangeAudit({
      email: row.email || emailNorm,
      portal: 'LOJA',
      method: 'SENHA_ATUAL',
    });
    return { ok: true };
  }

  if (input.portal === 'ENTREGADOR') {
    const whereClause = input.targetId
      ? eq(entregadores.id, input.targetId)
      : eq(entregadores.email, emailNorm);
    const [row] = await db.select().from(entregadores).where(whereClause).limit(1);
    if (!row) throw new ValidationError('Entregador não encontrado.');
    const pwdErr = validateStrongPassword(newPassword, {
      cpf: row.cpf,
      telefone: row.telefone,
      dataNascimento: await getAccountBirthDate(`ENTREGADOR:${row.id}`),
    });
    if (pwdErr) throw new ValidationError(pwdErr);
    if (
      row.senhaHash &&
      (!input.currentPassword || !verifyPasswordScrypt(input.currentPassword, row.senhaHash))
    ) {
      throw new ValidationError('Senha atual incorreta.', 'WRONG_PASSWORD');
    }
    const newHash = hashPasswordScrypt(newPassword);
    await db.update(entregadores).set({ senhaHash: newHash }).where(eq(entregadores.id, row.id));
    await logPasswordChangeAudit({
      email: row.email || emailNorm,
      portal: 'ENTREGADOR',
      method: 'SENHA_ATUAL',
    });
    return { ok: true };
  }

  throw new ValidationError('Portal inválido.');
}

const LOJA_OWNER_PIN_CONFIG_PREFIX = 'loja_owner_pin_hash:';

function getLojaOwnerPinConfigKey(email: string): string {
  return `${LOJA_OWNER_PIN_CONFIG_PREFIX}${String(email ?? '').trim().toLowerCase()}`;
}

export async function getLojaOwnerPinStatus(email: string): Promise<{ hasPin: boolean }> {
  const cleanEmail = String(email ?? '').trim().toLowerCase();
  if (!cleanEmail) return { hasPin: false };
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, getLojaOwnerPinConfigKey(cleanEmail)))
    .limit(1);
  return {
    hasPin: Boolean(row?.valor && row.valor.trim().length > 0),
  };
}

export async function saveLojaOwnerPin(input: {
  email: string;
  targetId?: number | null;
  pin: string;
  currentPassword?: string;
}): Promise<{ ok: true; hasPin: true }> {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  if (!emailNorm) {
    throw new ValidationError('Faça login novamente para salvar seu PIN.');
  }
  const cleanPin = String(input.pin ?? '').replace(/\D/g, '').trim();
  if (!/^\d{4}$/.test(cleanPin)) {
    throw new ValidationError('Informe um PIN válido de exatamente 4 números.');
  }
  const key = getLojaOwnerPinConfigKey(emailNorm);
  const [existingPinRow] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, key))
    .limit(1);
  const alreadyHasPin = Boolean(
    existingPinRow?.valor && existingPinRow.valor.trim().length > 0
  );

  if (alreadyHasPin) {
    const pwd = String(input.currentPassword ?? '');
    if (!pwd.trim()) {
      throw new ValidationError(
        'Informe sua senha de login para alterar o PIN de 4 dígitos.'
      );
    }
    const whereClause = input.targetId
      ? eq(lojas.id, input.targetId)
      : eq(lojas.email, emailNorm);
    const [lojaRow] = await db.select().from(lojas).where(whereClause).limit(1);
    if (
      lojaRow?.senhaHash &&
      !verifyPasswordScrypt(pwd, lojaRow.senhaHash)
    ) {
      throw new ValidationError(
        'Senha de login incorreta. Informe sua senha de login para alterar o PIN.',
        'WRONG_PASSWORD'
      );
    }
  }

  const pinHash = hashPasswordScrypt(cleanPin);
  await db
    .insert(configuracoes)
    .values({
      chave: key,
      valor: pinHash,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: {
        valor: pinHash,
        updatedAt: new Date(),
      },
    });

  return { ok: true, hasPin: true };
}

export async function verifyLojaOwnerPin(input: {
  email: string;
  pin: string;
}): Promise<{ ok: true; verified?: boolean; hasPin: boolean }> {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const cleanPin = String(input.pin ?? '').replace(/\D/g, '').trim();
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, getLojaOwnerPinConfigKey(emailNorm)))
    .limit(1);
  const storedHash = row?.valor?.trim() || '';
  if (!storedHash) {
    return { ok: true, hasPin: false };
  }
  if (!/^\d{4}$/.test(cleanPin) || !verifyPasswordScrypt(cleanPin, storedHash)) {
    throw new ValidationError(
      'PIN incorreto, tente novamente, ou trocar em configurações com senha de login'
    );
  }
  return { ok: true, verified: true, hasPin: true };
}

export async function changeColaboradorSixDigitPin(input: {
  colaboradorId: number;
  currentPassword?: string;
  newPin6: string;
}) {
  const cleanPin = String(input.newPin6 ?? '').trim();
  if (!/^\d{6}$/.test(cleanPin)) {
    throw new ValidationError('A nova senha do colaborador deve ter exatamente 6 dígitos numéricos.');
  }
  const [colab] = await db
    .select()
    .from(colaboradores)
    .where(eq(colaboradores.id, input.colaboradorId))
    .limit(1);
  if (!colab) {
    throw new ValidationError('Colaborador não encontrado.');
  }
  if (
    colab.senhaHash &&
    input.currentPassword &&
    !verifyPasswordScrypt(input.currentPassword, colab.senhaHash)
  ) {
    throw new ValidationError('Senha atual do colaborador incorreta.', 'WRONG_PASSWORD');
  }
  const [updated] = await db
    .update(colaboradores)
    .set({
      senhaHash: hashPasswordScrypt(cleanPin),
      senhaNumeric6Changed: true,
    })
    .where(eq(colaboradores.id, colab.id))
    .returning();
  await logRegistro(
    'SEGURANCA_COLABORADOR',
    `Colaborador ${colab.nome} definiu sua senha pessoal de 6 dígitos numéricos.`
  );
  const { senhaHash: _omit, ...safe } = updated;
  return safe;
}

export async function deleteLoja(id: number) {
  const [existing] = await db.select().from(lojas).where(eq(lojas.id, id)).limit(1);
  if (!existing) return null;
  await createAutomaticProductionBackup(`ANTES_EXCLUIR_LOJA_${id}`);

  if (existing.email) {
    await db
      .delete(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, existing.email.trim().toLowerCase()),
          eq(emailVerificacoes.tipo, 'LOJA')
        )
      );
  }
  await db
    .delete(emailVerificacoes)
    .where(and(eq(emailVerificacoes.targetId, id), eq(emailVerificacoes.tipo, 'LOJA')));
  await db
    .delete(notificacoes)
    .where(and(eq(notificacoes.portal, 'LOJA'), eq(notificacoes.targetId, id)));
  await db.delete(cupons).where(eq(cupons.lojaId, id));
  await db.delete(users).where(eq(users.uid, `portal:LOJA:${id}`));
  await db
    .delete(configuracoes)
    .where(eq(configuracoes.chave, `signature_review_v1_LOJA_${id}`));
  await deleteAccountBirthDate(`LOJA:${id}`);

  const [deleted] = await db.delete(lojas).where(eq(lojas.id, id)).returning();
  if (deleted) {
    await logRegistro('CADASTRO', `Loja excluída do sistema: ${deleted.nome}.`);
    await createAutomaticProductionBackup(`APOS_EXCLUIR_LOJA_${id}`);
  }
  return deleted ?? null;
}

export async function deleteCliente(id: number) {
  const [existing] = await db.select().from(clientes).where(eq(clientes.id, id)).limit(1);
  if (!existing) return null;
  await createAutomaticProductionBackup(`ANTES_EXCLUIR_CLIENTE_${id}`);

  if (existing.email) {
    await db
      .delete(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, existing.email.trim().toLowerCase()),
          eq(emailVerificacoes.tipo, 'CLIENTE')
        )
      );
  }
  await db
    .delete(emailVerificacoes)
    .where(and(eq(emailVerificacoes.targetId, id), eq(emailVerificacoes.tipo, 'CLIENTE')));
  await db
    .delete(notificacoes)
    .where(and(eq(notificacoes.portal, 'CLIENTE'), eq(notificacoes.targetId, id)));
  await db.delete(cupons).where(eq(cupons.clienteId, id));
  await db.delete(users).where(eq(users.uid, `portal:CLIENTE:${id}`));
  await db
    .delete(configuracoes)
    .where(eq(configuracoes.chave, `cliente_active_session_v1_${id}`));
  await deleteAccountBirthDate(`CLIENTE:${id}`);

  const [deleted] = await db.delete(clientes).where(eq(clientes.id, id)).returning();
  if (deleted) {
    await logRegistro(
      'EXCLUSAO_CONTA',
      `Cliente excluído pelo ADM (CPF liberado para novo cadastro): ${deleted.nome} (${deleted.cpf || 'sem CPF'}).`
    );
    await createAutomaticProductionBackup(`APOS_EXCLUIR_CLIENTE_${id}`);
  }
  return deleted ?? null;
}

function normalizeBrPhoneDigits(raw: string): string {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
    return digits.slice(2);
  }
  return digits;
}

function phonesMatchForReset(stored: string, input: string): boolean {
  const a = normalizeBrPhoneDigits(stored);
  const b = normalizeBrPhoneDigits(input);
  if (a.length < 8 || b.length < 10) return false;
  if (a === b) return true;
  if (
    a.length >= 10 &&
    b.length >= 10 &&
    a.slice(0, 2) === b.slice(0, 2) &&
    a.slice(-8) === b.slice(-8)
  ) {
    return true;
  }
  return false;
}

export async function checkClienteCpfExists(cpf: string) {
  const cpfDigits = stripDocumentDigits(cpf);
  if (!isValidCpf(cpfDigits)) {
    return { valid: false, exists: false };
  }
  const allCli = await db.select({ id: clientes.id, cpf: clientes.cpf }).from(clientes);
  const exists = allCli.some((c) => stripDocumentDigits(c.cpf) === cpfDigits);
  return { valid: true, exists };
}

export async function verifyClienteWhatsappForReset(input: {
  cpf: string;
  whatsapp: string;
}) {
  const cpfDigits = stripDocumentDigits(input.cpf);
  if (!isValidCpf(cpfDigits)) {
    throw new ValidationError('Informe um CPF válido.');
  }
  if (normalizeBrPhoneDigits(input.whatsapp).length < 10) {
    throw new ValidationError('Informe o WhatsApp completo com DDD.');
  }
  const allCli = await db.select().from(clientes);
  const cli = allCli.find((c) => stripDocumentDigits(c.cpf) === cpfDigits);
  if (!cli || !phonesMatchForReset(cli.telefone, input.whatsapp)) {
    throw new ValidationError(
      'CPF ou WhatsApp não conferem com nenhuma conta cadastrada.'
    );
  }
  if (cli.bloqueado) {
    throw new ValidationError('Sua conta foi bloqueada pelo Administrativo do BTMFood.');
  }
  const resetToken = createWhatsappResetToken({
    clienteId: cli.id,
    cpfDigits,
  });
  return { ok: true, resetToken };
}

export async function resetClientePasswordByWhatsapp(input: {
  cpf: string;
  whatsapp: string;
  resetToken: string;
  newPassword: string;
}): Promise<PortalAuthSessionPayload> {
  const cpfDigits = stripDocumentDigits(input.cpf);
  if (!isValidCpf(cpfDigits)) {
    throw new ValidationError('CPF inválido.');
  }
  const newPassword = String(input.newPassword ?? '');
  const verifiedToken = verifyWhatsappResetToken(input.resetToken);
  if (!verifiedToken || verifiedToken.cpf !== cpfDigits) {
    throw new ValidationError(
      'Sessão de verificação expirada. Confirme seu CPF e WhatsApp novamente.'
    );
  }
  const [cli] = await db
    .select()
    .from(clientes)
    .where(eq(clientes.id, verifiedToken.cid))
    .limit(1);
  if (
    !cli ||
    stripDocumentDigits(cli.cpf) !== cpfDigits ||
    !phonesMatchForReset(cli.telefone, input.whatsapp)
  ) {
    throw new ValidationError('CPF ou WhatsApp não conferem.');
  }
  if (cli.bloqueado) {
    throw new ValidationError('Sua conta foi bloqueada pelo Administrativo do BTMFood.');
  }
  const pwdErr = validateStrongPassword(newPassword, {
    cpf: cli.cpf,
    telefone: cli.telefone,
    dataNascimento: await getAccountBirthDate(`CLIENTE:${cli.id}`),
  });
  if (pwdErr) {
    throw new ValidationError(pwdErr);
  }

  const newHash = hashPasswordScrypt(newPassword);
  await db
    .update(clientes)
    .set({ senhaHash: newHash })
    .where(eq(clientes.id, cli.id));

  await logRegistro(
    'SENHA_RECUPERADA',
    `Cliente ${cli.nome} (${maskCpf(cpfDigits)}) redefiniu a senha via CPF + WhatsApp.`
  );

  const sessionNonce = await issueClienteSingleDeviceSessionNonce(cli.id);
  return {
    portal: 'CLIENTE',
    targetId: cli.id,
    email: cli.email,
    nome: cli.nome,
    isAdmin: false,
    emailVerificado: cli.emailVerificado,
    sessionNonce,
  };
}

export async function deleteClienteAccountByCpf(input: {
  cpf: string;
  confirmDelete: boolean;
}) {
  if (!input.confirmDelete) {
    throw new ValidationError('Confirmação obrigatória para excluir a conta.');
  }
  const cpfDigits = stripDocumentDigits(input.cpf);
  if (!isValidCpf(cpfDigits)) {
    throw new ValidationError('Informe um CPF válido.');
  }
  const allCli = await db.select().from(clientes);
  const cli = allCli.find((c) => stripDocumentDigits(c.cpf) === cpfDigits);
  if (!cli) {
    return { ok: true, deletedId: null, cpf: maskCpf(cpfDigits) };
  }

  await db.delete(pedidos).where(eq(pedidos.clienteId, cli.id));
  if (cli.email) {
    await db
      .delete(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, cli.email.trim().toLowerCase()),
          eq(emailVerificacoes.tipo, 'CLIENTE')
        )
      );
  }
  await db
    .delete(emailVerificacoes)
    .where(and(eq(emailVerificacoes.targetId, cli.id), eq(emailVerificacoes.tipo, 'CLIENTE')));
  await db
    .delete(notificacoes)
    .where(and(eq(notificacoes.portal, 'CLIENTE'), eq(notificacoes.targetId, cli.id)));
  await db.delete(cupons).where(eq(cupons.clienteId, cli.id));
  await db.delete(users).where(eq(users.uid, `portal:CLIENTE:${cli.id}`));
  await db
    .delete(configuracoes)
    .where(eq(configuracoes.chave, `cliente_active_session_v1_${cli.id}`));
  await deleteAccountBirthDate(`CLIENTE:${cli.id}`);
  await db.delete(clientes).where(eq(clientes.id, cli.id));

  await logRegistro(
    'EXCLUSAO_CONTA',
    `Cliente excluiu a própria conta pelo CPF para criar nova: ${cli.nome} (${maskCpf(
      cpfDigits
    )}).`
  );
  await createAutomaticProductionBackup(`APOS_EXCLUIR_CONTA_CLIENTE_${cli.id}`);

  return { ok: true, deletedId: cli.id, cpf: maskCpf(cpfDigits) };
}

export async function requestClienteEmailPasswordReset(input: {
  cpf?: string;
  email: string;
  baseUrl?: string;
}) {
  const cpfDigits = stripDocumentDigits(input.cpf ?? '');
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  if (cpfDigits && !isValidCpf(cpfDigits)) {
    throw new ValidationError('Informe um CPF válido (000.000.000-00).');
  }
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError('Informe um e-mail válido.');
  }

  const allCli = await db.select().from(clientes);
  const cli = allCli.find(
    (c) =>
      (c.email || '').trim().toLowerCase() === emailNorm &&
      (!cpfDigits || !stripDocumentDigits(c.cpf) || stripDocumentDigits(c.cpf) === cpfDigits)
  );
  if (!cli) {
    throw new ValidationError('E-mail não encontrado, crie uma conta', 'EMAIL_NOT_FOUND');
  }
  if (cli.bloqueado) {
    throw new ValidationError('Sua conta foi bloqueada pelo Administrativo do BTMFood.');
  }

  const otp = await issuePortalEmailOtp({
    email: emailNorm,
    tipo: 'PASSWORD_RESET',
    resetPortal: 'CLIENTE',
    targetId: cli.id,
    nome: cli.nome,
    baseUrl: input.baseUrl,
  });

  await logRegistro(
    'SENHA_RECUPERACAO_SOLICITADA',
    `Link e código de redefinição gerados para ${emailNorm} (Cliente ${cli.nome}${
      cpfDigits ? ` · ${maskCpf(cpfDigits)}` : ''
    }).`
  );

  return {
    ok: true,
    sent: otp.sent,
    smtpConfigured: otp.smtpConfigured,
    email: emailNorm,
    cpf: cli.cpf || (cpfDigits ? maskCpf(cpfDigits) : ''),
    message: 'Verifique seu e-mail, enviamos o link',
  };
}

export async function verifyClienteEmailResetCode(input: {
  cpf: string;
  email: string;
  code: string;
}) {
  const cpfDigits = stripDocumentDigits(input.cpf);
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const cleanCode = String(input.code ?? '').replace(/\D/g, '').trim();

  if (!isValidCpf(cpfDigits) || !isValidEmail(emailNorm)) {
    throw new ValidationError('CPF ou e-mail inválido.');
  }
  if (!/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Digite o código de 6 números que chegou no seu e-mail.');
  }

  const allCli = await db.select().from(clientes);
  const cli = allCli.find(
    (c) =>
      stripDocumentDigits(c.cpf) === cpfDigits &&
      (c.email || '').trim().toLowerCase() === emailNorm
  );
  if (!cli) {
    throw new ValidationError('CPF e e-mail não conferem com a conta.');
  }
  if (cli.bloqueado) {
    throw new ValidationError('Sua conta foi bloqueada pelo Administrativo do BTMFood.');
  }

  const candidates = await db
    .select()
    .from(emailVerificacoes)
    .where(
      and(
        eq(emailVerificacoes.email, emailNorm),
        eq(emailVerificacoes.tipo, 'PASSWORD_RESET'),
        eq(emailVerificacoes.consumed, false),
        gt(emailVerificacoes.expiresAt, new Date())
      )
    )
    .orderBy(desc(emailVerificacoes.id))
    .limit(5);

  const matched = candidates.find((c) => verifyOtpCode(cleanCode, c.codeHash));
  if (!matched) {
    throw new ValidationError(
      'Código inválido ou expirado. Confira o código no seu e-mail ou peça um novo.'
    );
  }

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(eq(emailVerificacoes.id, matched.id));

  const resetToken = createClienteEmailResetToken({
    clienteId: cli.id,
    cpfDigits,
    email: emailNorm,
  });

  return { ok: true, resetToken };
}

export async function confirmClienteEmailPasswordReset(input: {
  cpf: string;
  email: string;
  resetToken: string;
  newPassword: string;
  confirmPassword?: string;
}): Promise<PortalAuthSessionPayload> {
  const cpfDigits = stripDocumentDigits(input.cpf);
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const newPassword = String(input.newPassword ?? '');

  if (!isValidCpf(cpfDigits) || !isValidEmail(emailNorm)) {
    throw new ValidationError('CPF ou e-mail inválido.');
  }
  if (
    input.confirmPassword !== undefined &&
    newPassword !== String(input.confirmPassword)
  ) {
    throw new ValidationError('As senhas digitadas não conferem.');
  }

  const verifiedToken = verifyClienteEmailResetToken(input.resetToken);
  if (
    !verifiedToken ||
    verifiedToken.cpf !== cpfDigits ||
    verifiedToken.email !== emailNorm
  ) {
    throw new ValidationError(
      'Sessão de troca de senha expirada. Solicite um novo código por e-mail.'
    );
  }

  const [cli] = await db
    .select()
    .from(clientes)
    .where(eq(clientes.id, verifiedToken.cid))
    .limit(1);
  if (
    !cli ||
    stripDocumentDigits(cli.cpf) !== cpfDigits ||
    (cli.email || '').trim().toLowerCase() !== emailNorm
  ) {
    throw new ValidationError('Conta não encontrada.');
  }
  const emailResetPwdErr = validateStrongPassword(newPassword, {
    cpf: cli.cpf,
    telefone: cli.telefone,
    dataNascimento: await getAccountBirthDate(`CLIENTE:${cli.id}`),
  });
  if (emailResetPwdErr) {
    throw new ValidationError(emailResetPwdErr);
  }
  if (cli.bloqueado) {
    throw new ValidationError('Sua conta foi bloqueada pelo Administrativo do BTMFood.');
  }

  const newHash = hashPasswordScrypt(newPassword);
  await db
    .update(clientes)
    .set({
      senhaHash: newHash,
      emailVerificado: true,
    })
    .where(eq(clientes.id, cli.id));

  await logRegistro(
    'SENHA_RECUPERADA',
    `Cliente ${cli.nome} (${maskCpf(cpfDigits)}) trocou a senha com código por e-mail (${emailNorm}).`
  );

  const sessionNonce = await issueClienteSingleDeviceSessionNonce(cli.id);
  return {
    portal: 'CLIENTE',
    targetId: cli.id,
    email: cli.email,
    nome: cli.nome,
    isAdmin: false,
    emailVerificado: true,
    sessionNonce,
  };
}

export async function approveLojaOutroCategory(id: number, approved: boolean) {
  const [loja] = await db.select().from(lojas).where(eq(lojas.id, id)).limit(1);
  if (!loja) return null;

  const [updated] = await db
    .update(lojas)
    .set({
      aprovadoAdm: approved,
      ativa: approved && loja.emailVerificado ? true : false,
    })
    .where(eq(lojas.id, id))
    .returning();

  await createNotificationInternal({
    portal: 'LOJA',
    targetId: loja.id,
    titulo: approved
      ? 'Categoria Outro aprovada pelo ADM'
      : 'Categoria Outro não aprovada',
    mensagem: approved
      ? `A loja ${loja.nome} foi aprovada pelo Administrativo do BTMFood e já pode operar normalmente.`
      : `O cadastro da loja ${loja.nome} na categoria Outro foi reprovado pelo Administrativo.`,
  });

  await logRegistro(
    'LOJA_APROVACAO',
    `Loja ${loja.nome} (${loja.categoriaOutro || loja.categoria}): ${
      approved ? 'APROVADA' : 'REPROVADA'
    } pelo ADM.`
  );
  return updated;
}

export async function updateClienteFlags(input: {
  id: number;
  estradaDeChao?: boolean;
  cidadeCapital?: boolean;
  enderecoPadrao?: string;
  lat?: number;
  lng?: number;
}) {
  const [cli] = await db
    .select()
    .from(clientes)
    .where(eq(clientes.id, input.id))
    .limit(1);
  if (!cli) return null;

  if (cli.estradaDeChaoTravada && input.estradaDeChao === false) {
    throw new ValidationError(
      'Seu endereço foi alterado automaticamente para Estrada de chão após ocorrência de barro e está travado. Peça para a loja corrigir com prova.'
    );
  }

  const [updated] = await db
    .update(clientes)
    .set({
      ...(input.estradaDeChao !== undefined
        ? {
            estradaDeChao: cli.estradaDeChaoTravada
              ? true
              : Boolean(input.estradaDeChao),
          }
        : {}),
      ...(input.cidadeCapital !== undefined
        ? { cidadeCapital: Boolean(input.cidadeCapital) }
        : {}),
      ...(input.enderecoPadrao !== undefined && input.enderecoPadrao.trim()
        ? { enderecoPadrao: input.enderecoPadrao.trim() }
        : {}),
      ...(typeof input.lat === 'number' && Number.isFinite(input.lat)
        ? { lat: input.lat }
        : {}),
      ...(typeof input.lng === 'number' && Number.isFinite(input.lng)
        ? { lng: input.lng }
        : {}),
    })
    .where(eq(clientes.id, input.id))
    .returning();
  return updated;
}

export async function corrigirClienteEstradaDeChaoPorLoja(input: {
  clienteId: number;
  lojaNome: string;
  prova: string;
  pedidoId?: number | null;
}) {
  const provaClean = String(input.prova ?? '').trim();
  if (provaClean.length < 5) {
    throw new ValidationError(
      'Informe uma prova válida (mínimo 5 caracteres) para liberar a troca do endereço para Estrada pavimentada.'
    );
  }

  const [cli] = await db
    .select()
    .from(clientes)
    .where(eq(clientes.id, input.clienteId))
    .limit(1);
  if (!cli) {
    throw new ValidationError('Cliente não encontrado.');
  }

  const nowIso = new Date().toISOString();
  const [updated] = await db
    .update(clientes)
    .set({
      estradaDeChao: false,
      estradaDeChaoTravada: false,
      estradaDeChaoTravadaEm: null,
      estradaDeChaoTravadaMotivo: '',
    })
    .where(eq(clientes.id, input.clienteId))
    .returning();

  if (input.pedidoId) {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, input.pedidoId))
      .limit(1);
    if (pedido && pedido.climaRegistro) {
      const nextRegistro: PedidoClimaRegistro = {
        ...pedido.climaRegistro,
        eventos: [
          ...pedido.climaRegistro.eventos,
          {
            id: `corr-${Date.now()}`,
            papel: 'LOJA',
            autorNome: input.lojaNome,
            declaracao: 'CORRECAO_ENDERECO_LOJA',
            descricao: `Loja ${input.lojaNome} corrigiu o endereço de ${cli.nome} para Estrada pavimentada com prova: "${provaClean}".`,
            registradoEm: nowIso,
          },
        ],
      };
      await db
        .update(pedidos)
        .set({ climaRegistro: nextRegistro, updatedAt: new Date() })
        .where(eq(pedidos.id, pedido.id));

      await db.insert(pedidoMensagens).values({
        pedidoId: pedido.id,
        remetenteTipo: 'ADM',
        remetenteNome: 'SISTEMA · PROVA DE ENDEREÇO',
        mensagem: `Loja ${input.lojaNome} corrigiu o endereço do cliente ${cli.nome} para Estrada pavimentada após conferência de prova: "${provaClean}".`,
      });
    }
  }

  await logRegistro(
    'CORRECAO_ENDERECO_LOJA',
    `Loja ${input.lojaNome} liberou e corrigiu endereço do cliente ${cli.nome} (#${cli.id}) de Estrada de chão travada para Estrada pavimentada. Prova: "${provaClean}".`,
    undefined,
    input.lojaNome
  );

  return updated;
}

export async function updateEntregadorVehicle(input: {
  id: number;
  tipoVeiculo: string;
}) {
  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, input.id))
    .limit(1);
  if (!ent) return null;

  const allConfigs = await db.select().from(configuracoes);
  const rules = parseGfoodPlatformRules(allConfigs);
  const normType = normalizeDriverVehicleType(input.tipoVeiculo);
  const vehicleMeta =
    DRIVER_VEHICLE_OPTIONS.find((v) => v.id === normType) ??
    DRIVER_VEHICLE_OPTIONS.find((v) => v.id === 'MOTO') ??
    DRIVER_VEHICLE_OPTIONS[0];
  const maxKm = getVehicleMaxKm(vehicleMeta.id, rules);

  const [updated] = await db
    .update(entregadores)
    .set({
      tipoVeiculo: vehicleMeta.id,
      veiculo: vehicleMeta.label,
      distanciaMaxKm: maxKm,
    })
    .where(eq(entregadores.id, input.id))
    .returning();

  await logRegistro(
    'ENTREGADOR_VEICULO',
    `Entregador ${ent.nome} selecionou veículo: ${vehicleMeta.label} (até ${maxKm} km da loja).`
  );
  return updated;
}

export async function confirmarChegadaEntregadorNaLoja(input: {
  pedidoId: number;
  entregadorId: number;
  lat?: number | null;
  lng?: number | null;
}) {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) return null;
  if (pedido.entregadorId !== input.entregadorId) {
    throw new ValidationError('Este pedido não está atribuído a você.');
  }

  const [loja] = await db
    .select()
    .from(lojas)
    .where(eq(lojas.id, pedido.lojaId))
    .limit(1);
  if (!loja) throw new ValidationError('Loja do pedido não encontrada.');

  let distMeters = 0;
  if (
    typeof input.lat === 'number' &&
    typeof input.lng === 'number' &&
    Number.isFinite(input.lat) &&
    Number.isFinite(input.lng)
  ) {
    const distKm = haversineKmServer(loja.lat, loja.lng, input.lat, input.lng);
    distMeters = Math.round(distKm * 1000);
    if (distMeters > 100) {
      throw new ValidationError(
        'Você precisa estar na loja para marcar chegada'
      );
    }
  } else {
    throw new ValidationError(
      'Você precisa estar na loja para marcar chegada'
    );
  }

  await createNotificationInternal({
    portal: 'LOJA',
    targetId: loja.id,
    titulo: `Entregador chegou — Pedido #${pedido.id}`,
    mensagem: `Entregador chegou à loja para retirar Pedido #${pedido.id} de ${pedido.clienteNome}.`,
  });

  await logRegistro(
    'CHEGADA_LOJA',
    `Entregador #${input.entregadorId} chegou à loja (${distMeters} m) para retirar Pedido #${pedido.id} (${pedido.clienteNome}).`
  );

  return {
    chegou: true,
    pedidoId: pedido.id,
    clienteNome: pedido.clienteNome,
    lojaNome: loja.nome,
    distanciaMetros: distMeters,
  };
}

export async function gerarCodigoDevolucaoLoja(pedidoId: number) {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, pedidoId))
    .limit(1);
  if (!pedido) return null;

  const codigo = pedido.codigoDevolucaoLoja?.trim()
    ? pedido.codigoDevolucaoLoja
    : String(Math.floor(1000 + Math.random() * 9000));

  const [updated] = await db
    .update(pedidos)
    .set({
      codigoDevolucaoLoja: codigo,
      devolucaoStatus: pedido.devolucaoStatus || 'AGUARDANDO_DEVOLUCAO',
      devolucaoIniciadaEm: pedido.devolucaoIniciadaEm ?? new Date(),
      updatedAt: new Date(),
    })
    .where(eq(pedidos.id, pedidoId))
    .returning();

  await logRegistro(
    'DEVOLUCAO_CODIGO',
    `Loja gerou código de devolução ${codigo} para o Pedido #${pedido.id}.`
  );
  return updated;
}

export async function confirmarDevolucaoComCodigoLoja(input: {
  pedidoId: number;
  entregadorId: number;
  codigo: string;
}) {
  const cleanCode = String(input.codigo ?? '').trim();
  if (!/^\d{4}$/.test(cleanCode)) {
    throw new ValidationError('Informe o código de devolução de 4 dígitos gerado pela loja.');
  }

  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) return null;
  if (pedido.entregadorId !== input.entregadorId) {
    throw new ValidationError('Este pedido não pertence a você.');
  }
  if (pedido.codigoDevolucaoLoja !== cleanCode) {
    throw new ValidationError('Código de devolução incorreto. Peça o código gerado na tela da loja.');
  }

  const allConfigs = await db.select().from(configuracoes);
  const rules = parseGfoodPlatformRules(allConfigs);
  const ratePorKmCents = rules.taxaDevolucaoPorKmCents || 60; // R$ 0,60 por km padrão
  const kmTotal = Math.max(1, Number(pedido.distanciaKm) || 1);
  const payoutCents = Math.round(kmTotal * ratePorKmCents);
  const payoutStr = fromCents(payoutCents).toFixed(2);
  const now = new Date();

  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, input.entregadorId))
    .limit(1);

  if (ent) {
    await db
      .update(entregadores)
      .set({
        status: ent.gpsAtivo ? 'ONLINE' : 'OFFLINE',
        ultimaAtividadeEm: now,
        saldoReceber: sql`${entregadores.saldoReceber} + ${payoutStr}::numeric`,
      })
      .where(eq(entregadores.id, ent.id));
  }

  const [updated] = await db
    .update(pedidos)
    .set({
      status: 'DEVOLVIDO',
      devolucaoStatus: 'DEVOLVIDO',
      devolucaoIniciadaEm: pedido.devolucaoIniciadaEm ?? now,
      devolucaoResolvidaEm: now,
      devolucaoValorAjuste: payoutStr,
      valorEntregador: payoutStr,
      taxaDevolucaoKm: fromCents(ratePorKmCents).toFixed(2),
      updatedAt: now,
    })
    .where(eq(pedidos.id, input.pedidoId))
    .returning();

  await logRegistro(
    'DEVOLUCAO_CONFIRMADA',
    `Pedido #${pedido.id} devolvido à loja com código ${cleanCode}. Pagamento de R$ ${payoutStr} (${kmTotal.toFixed(1)} km × R$ ${fromCents(ratePorKmCents).toFixed(2)}/km) creditado ao entregador.`,
    fromCents(payoutCents)
  );
  return updated;
}

export async function registrarIncidenteBarroPedido(input: {
  pedidoId: number;
  autorNome: string;
  mensagem: string;
  clienteMentiuEstradaDeChao?: boolean;
}) {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) throw new ValidationError('Pedido não encontrado.');

  const [loja] = await db
    .select()
    .from(lojas)
    .where(eq(lojas.id, pedido.lojaId))
    .limit(1);
  const cliente = pedido.clienteId
    ? (
        await db
          .select()
          .from(clientes)
          .where(eq(clientes.id, pedido.clienteId))
          .limit(1)
      )[0] ?? null
    : null;
  const entregador = pedido.entregadorId
    ? (
        await db
          .select()
          .from(entregadores)
          .where(eq(entregadores.id, pedido.entregadorId))
          .limit(1)
      )[0] ?? null
    : null;

  const allDrivers = await db.select().from(entregadores);
  const allLojas = await db.select().from(lojas);
  const regional = summarizeRegionalWeather({
    entregadores: allDrivers,
    lojas: allLojas,
    region: {
      cidade: loja?.cidade || entregador?.cidade || '',
      endereco: loja?.endereco || pedido.enderecoEntrega,
      lat: loja?.lat ?? pedido.destinoLat,
      lng: loja?.lng ?? pedido.destinoLng,
    },
    excludeEntregadorId: entregador?.id ?? null,
  });

  const nowIso = new Date().toISOString();
  const baseRegistro: PedidoClimaRegistro = pedido.climaRegistro ?? {
    clienteTipoEndereco: cliente?.estradaDeChao
      ? 'ESTRADA_DE_CHAO'
      : 'ZONA_URBANA',
    clienteNome: cliente?.nome || pedido.clienteNome,
    clienteDeclaradoEm: pedido.createdAt.toISOString(),
    lojaClima:
      loja?.climaDeclarado === 'TEMPO_BOM' ||
      loja?.climaDeclarado === 'MAU_TEMPO'
        ? loja.climaDeclarado
        : '',
    lojaNome: loja?.nome || 'Loja',
    lojaDeclaradoEm: loja?.climaDeclaradoEm
      ? loja.climaDeclaradoEm.toISOString()
      : null,
    entregadorClima:
      entregador?.climaDeclarado === 'TEMPO_BOM' ||
      entregador?.climaDeclarado === 'MAU_TEMPO'
        ? entregador.climaDeclarado
        : '',
    entregadorNome: entregador?.nome || input.autorNome,
    entregadorDeclaradoEm: entregador?.climaDeclaradoEm
      ? entregador.climaDeclaradoEm.toISOString()
      : null,
    openMeteoChuvaForte: false,
    openMeteoResumo: 'Registro aberto por ocorrência no chat.',
    openMeteoConsultadoEm: nowIso,
    incidenteBarro: null,
    eventos: [],
  };

  const clienteMarcouZonaUrbana =
    baseRegistro.clienteTipoEndereco === 'ZONA_URBANA';
  const entregadorClima: ClimaDeclaracaoTipo =
    baseRegistro.entregadorClima ||
    (entregador?.climaDeclarado === 'TEMPO_BOM' ||
    entregador?.climaDeclarado === 'MAU_TEMPO'
      ? entregador.climaDeclarado
      : '');
  const lojaClima: ClimaDeclaracaoTipo =
    baseRegistro.lojaClima ||
    (loja?.climaDeclarado === 'TEMPO_BOM' ||
    loja?.climaDeclarado === 'MAU_TEMPO'
      ? loja.climaDeclarado
      : '');

  const { mentionsDirtRoad } = detectMudStuckInMessage(input.mensagem);

  let responsavel: 'ENTREGADOR' | 'CLIENTE' | 'LOJA' | 'CLIMA' = 'CLIMA';
  let resumoResponsabilidade = '';
  let clienteTravadoEstradaChao = false;

  // Regra 1: Cliente marcou Estrada pavimentada, mas endereço é Estrada de chão e entregador agarrou no barro
  if (
    clienteMarcouZonaUrbana &&
    (input.clienteMentiuEstradaDeChao ||
      mentionsDirtRoad ||
      entregadorClima !== 'TEMPO_BOM')
  ) {
    responsavel = 'CLIENTE';
    clienteTravadoEstradaChao = true;
    resumoResponsabilidade =
      'CULPA DO CLIENTE: O cliente marcou "Estrada pavimentada", mas o endereço é Estrada de chão e o entregador agarrou no barro. O sistema mudou automaticamente o cadastro do cliente para "Estrada de chão" e bloqueou alterações sozinho (somente a loja pode corrigir com prova).';

    if (cliente) {
      await db
        .update(clientes)
        .set({
          estradaDeChao: true,
          estradaDeChaoTravada: true,
          estradaDeChaoTravadaEm: new Date(),
          estradaDeChaoTravadaMotivo: `Pedido #${pedido.id}: entregador ${input.autorNome} relatou barro/estrada de chão enquanto o cadastro estava como Estrada pavimentada.`,
        })
        .where(eq(clientes.id, cliente.id));
    }
  }
  // Regra 2: Entregador marcou "Tempo bom" e depois mandou no chat que agarrou no barro
  else if (entregadorClima === 'TEMPO_BOM') {
    responsavel = 'ENTREGADOR';
    resumoResponsabilidade =
      'CULPA DO ENTREGADOR: O entregador marcou "Tempo bom" ao ficar online e depois relatou no chat que agarrou no barro. Ele é responsável pelo pagamento do pedido se não houver entrega e devolução para o cliente.';
  }
  // Regra 3: Loja marcou "Tempo bom" mentindo para vender em mau tempo e o entregador agarrou
  else if (
    lojaClima === 'TEMPO_BOM' &&
    (entregadorClima === 'MAU_TEMPO' ||
      baseRegistro.openMeteoChuvaForte ||
      regional.totalMauTempoDrivers > 0)
  ) {
    responsavel = 'LOJA';
    resumoResponsabilidade =
      'CULPA DA LOJA: A loja marcou "Tempo bom" para vender mesmo com indicação de mau tempo na região/entregadores, e o entregador agarrou. A loja é responsável pelo prejuízo.';
  } else {
    responsavel = 'CLIMA';
    resumoResponsabilidade =
      'OCORRÊNCIA DE BARRO REGISTRADA: Todas as declarações (cliente, loja, entregador e previsão do tempo) estão salvas de forma imutável com data e hora neste pedido como prova.';
  }

  const nextRegistro: PedidoClimaRegistro = {
    ...baseRegistro,
    incidenteBarro: {
      reportadoPor: input.autorNome,
      mensagem: input.mensagem.slice(0, 400),
      reportadoEm: nowIso,
      responsavel,
      resumoResponsabilidade,
      clienteTravadoEstradaChao,
    },
    eventos: [
      ...baseRegistro.eventos,
      {
        id: `barro-${Date.now()}`,
        papel: 'SISTEMA',
        autorNome: input.autorNome,
        declaracao: `ATOLOU_NO_BARRO_${responsavel}`,
        descricao: resumoResponsabilidade,
        registradoEm: nowIso,
      },
    ],
  };

  await db
    .update(pedidos)
    .set({ climaRegistro: nextRegistro, updatedAt: new Date() })
    .where(eq(pedidos.id, pedido.id));

  await db.insert(pedidoMensagens).values({
    pedidoId: pedido.id,
    remetenteTipo: 'ADM',
    remetenteNome: 'SISTEMA · RESPONSABILIDADE',
    mensagem: resumoResponsabilidade,
  });

  await logRegistro(
    'RESPONSABILIDADE_CLIMA',
    `Pedido #${pedido.id} · ${resumoResponsabilidade} (Relato: "${input.mensagem.slice(0, 140)}")`,
    undefined,
    input.autorNome
  );

  return nextRegistro;
}

export async function addPedidoMensagem(input: {
  pedidoId: number;
  remetenteTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
  remetenteNome: string;
  mensagem: string;
  skipAutoMudCheck?: boolean;
}) {
  const cleanMsg = String(input.mensagem ?? '').trim();
  if (!cleanMsg) {
    throw new ValidationError('Digite uma mensagem antes de enviar.');
  }
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) throw new ValidationError('Pedido não encontrado.');

  const [created] = await db
    .insert(pedidoMensagens)
    .values({
      pedidoId: input.pedidoId,
      remetenteTipo: input.remetenteTipo,
      remetenteNome: String(input.remetenteNome || input.remetenteTipo).trim().slice(0, 80),
      mensagem: cleanMsg.slice(0, 600),
    })
    .returning();

  // Detecção automática de relato de atolamento/barro no chat pelo entregador
  if (input.remetenteTipo === 'ENTREGADOR' && !input.skipAutoMudCheck) {
    const { isMudIncident } = detectMudStuckInMessage(cleanMsg);
    if (isMudIncident) {
      await registrarIncidenteBarroPedido({
        pedidoId: input.pedidoId,
        autorNome: created.remetenteNome,
        mensagem: cleanMsg,
      });
    }
  }

  return created;
}

export const PEDIDO_DELIVERY_META_CONFIG_KEY = 'pedido_delivery_meta_v1';

export interface PedidoDeliveryMetaEntry {
  entregueEm?: string | null;
  avaliacaoLoja?: number | null;
  avaliadoEm?: string | null;
  confirmadoAutomaticamenteApp?: boolean;
}

export function parsePedidoDeliveryMetaMap(
  allConfigs: Array<{ chave: string; valor: string }>
): Record<string, PedidoDeliveryMetaEntry> {
  const row = allConfigs.find((c) => c.chave === PEDIDO_DELIVERY_META_CONFIG_KEY);
  if (!row?.valor) return {};
  try {
    const parsed = JSON.parse(row.valor);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, PedidoDeliveryMetaEntry>)
      : {};
  } catch {
    return {};
  }
}

export async function upsertPedidoDeliveryMeta(
  pedidoId: number,
  patch: Partial<PedidoDeliveryMetaEntry>
): Promise<PedidoDeliveryMetaEntry> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, PEDIDO_DELIVERY_META_CONFIG_KEY))
    .limit(1);
  let map: Record<string, PedidoDeliveryMetaEntry> = {};
  if (row?.valor) {
    try {
      const parsed = JSON.parse(row.valor);
      if (parsed && typeof parsed === 'object') {
        map = parsed as Record<string, PedidoDeliveryMetaEntry>;
      }
    } catch {
      map = {};
    }
  }
  const key = String(pedidoId);
  const nextEntry: PedidoDeliveryMetaEntry = {
    ...(map[key] ?? {}),
    ...patch,
  };
  map[key] = nextEntry;
  const serialized = JSON.stringify(map);
  await db
    .insert(configuracoes)
    .values({
      chave: PEDIDO_DELIVERY_META_CONFIG_KEY,
      valor: serialized,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized },
    });
  return nextEntry;
}

export async function confirmarRecebimentoAvaliarGorjeta(input: {
  pedidoId: number;
  clienteId?: number | null;
  avaliacaoLoja?: number | null;
  avaliacaoEntregador?: number | null;
  gorjetaValor?: number;
  gorjetaForma?: 'SALDO' | 'CARTAO' | '';
}) {
  const [pedidoInitial] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedidoInitial) return null;

  const isRetirada = pedidoInitial.tipoEntrega === 'RETIRADA';

  let storeRating: number | null = null;
  if (input.avaliacaoLoja !== undefined && input.avaliacaoLoja !== null) {
    const num = Math.round(Number(input.avaliacaoLoja));
    if (!Number.isFinite(num) || num < 1 || num > 5) {
      throw new ValidationError('Dê de 1 a 5 estrelas para a loja.');
    }
    storeRating = num;
  } else {
    throw new ValidationError('Dê de 1 a 5 estrelas para a loja para concluir a avaliação.');
  }

  let rating: number | null = isRetirada ? null : pedidoInitial.avaliacaoEntregador ?? null;
  if (!isRetirada) {
    if (input.avaliacaoEntregador !== undefined && input.avaliacaoEntregador !== null) {
      const num = Math.round(Number(input.avaliacaoEntregador));
      if (!Number.isFinite(num) || num < 1 || num > 5) {
        throw new ValidationError('Dê de 1 a 5 estrelas para o entregador.');
      }
      rating = num;
    } else if (rating === null || rating < 1) {
      throw new ValidationError('Dê de 1 a 5 estrelas para o entregador.');
    }
  }

  let tipCents = 0;
  const gorjetaForma = String(input.gorjetaForma || '').trim().toUpperCase();
  if (!isRetirada && input.gorjetaValor && Number(input.gorjetaValor) > 0) {
    tipCents = toCents(Number(input.gorjetaValor));
  }

  if (tipCents > 0) {
    if (!pedidoInitial.entregadorId) {
      throw new ValidationError('Este pedido não possui entregador vinculado para receber gorjeta.');
    }
    if (gorjetaForma !== 'SALDO') {
      throw new ValidationError(
        'A gorjeta é descontada do seu Saldo da Carteira BTM. Adicione saldo via Pix ou Cartão para deixar gorjeta.'
      );
    }
  }

  const txResult = await db.transaction(async (tx) => {
    const [pedido] = await tx
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, input.pedidoId))
      .limit(1);
    if (!pedido) return null;

    const prevTipCents = Math.max(0, toCents(pedido.gorjetaEntregador));
    if (tipCents > 0 && prevTipCents > 0) {
      throw new ValidationError(
        'A gorjeta deste pedido já foi registrada e descontada. Não é possível descontar novamente.'
      );
    }

    let saldoAntesStr: string | undefined;
    let saldoDepoisStr: string | undefined;

    if (tipCents > 0) {
      const cliId = input.clienteId ?? pedido.clienteId;
      if (!cliId) {
        throw new ValidationError('Cliente não identificado para descontar gorjeta do saldo.');
      }
      const [cli] = await tx.select().from(clientes).where(eq(clientes.id, cliId)).limit(1);
      if (!cli) throw new ValidationError('Cliente não encontrado.');
      const saldoCents = Math.max(0, toCents(cli.saldoCreditos));
      if (saldoCents < tipCents) {
        throw new ValidationError(
          `Saldo na conta insuficiente para esta gorjeta (disponível: R$ ${fromCents(saldoCents)
            .toFixed(2)
            .replace('.', ',')}).`
        );
      }
      saldoAntesStr = toMoneyString(fromCents(saldoCents));
      saldoDepoisStr = toMoneyString(fromCents(saldoCents - tipCents));

      await tx
        .update(clientes)
        .set({ saldoCreditos: saldoDepoisStr })
        .where(eq(clientes.id, cliId));

      if (pedido.entregadorId) {
        const tipStr = toMoneyString(fromCents(tipCents));
        await tx
          .update(entregadores)
          .set({
            saldoReceber: sql`${entregadores.saldoReceber} + ${tipStr}::numeric`,
          })
          .where(eq(entregadores.id, pedido.entregadorId));
      }
    }

    const totalTipStr = toMoneyString(fromCents(tipCents > 0 ? tipCents : prevTipCents));

    const [updated] = await tx
      .update(pedidos)
      .set({
        clienteConfirmouRecebimento: true,
        avaliacaoEntregador: rating,
        gorjetaEntregador: totalTipStr,
        gorjetaForma: tipCents > 0 ? 'SALDO' : pedido.gorjetaForma,
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, input.pedidoId))
      .returning();

    return { updated, saldoAntesStr, saldoDepoisStr };
  });

  if (!txResult) return null;
  const { updated, saldoAntesStr, saldoDepoisStr } = txResult;

  const avaliadoEm = new Date().toISOString();
  const meta = await upsertPedidoDeliveryMeta(updated.id, {
    avaliacaoLoja: storeRating,
    avaliadoEm,
    confirmadoAutomaticamenteApp: false,
  });

  if (tipCents > 0 && saldoDepoisStr) {
    const tipBr = fromCents(tipCents).toFixed(2).replace('.', ',');
    const saldoBr = saldoDepoisStr.replace('.', ',');
    await logRegistro(
      'GORJETA_CLIENTE',
      `Gorjeta - Pedido #${updated.id} - R$ ${tipBr} - Saldo restante R$ ${saldoBr}`,
      fromCents(tipCents)
    );
  }

  await logRegistro(
    'AVALIACAO_ENTREGADOR',
    `Cliente confirmou recebimento do Pedido #${updated.id} (Loja: ${storeRating}/5${
      rating !== null ? ` · Entregador: ${rating}/5` : ''
    }${tipCents > 0 ? ` · Gorjeta: R$ ${fromCents(tipCents).toFixed(2)}` : ''}).`
  );
  return {
    ...updated,
    avaliacaoLoja: meta.avaliacaoLoja ?? storeRating,
    avaliadoEm: meta.avaliadoEm ?? avaliadoEm,
    entregueEm: meta.entregueEm ?? null,
    confirmadoAutomaticamenteApp: false,
    ...(tipCents > 0
      ? {
          gorjetaPaga: true,
          saldoAntesGorjeta: saldoAntesStr,
          saldoDepoisGorjeta: saldoDepoisStr,
        }
      : {}),
  };
}

export async function autoConfirmarEntregaPedido(pedidoId: number) {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, pedidoId))
    .limit(1);
  if (!pedido) return null;
  if (pedido.status !== 'ENTREGUE' || pedido.clienteConfirmouRecebimento) {
    return pedido;
  }

  const allConfigs = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, PEDIDO_DELIVERY_META_CONFIG_KEY));
  const metaMap = parsePedidoDeliveryMetaMap(allConfigs);
  const meta = metaMap[String(pedido.id)];
  const refMs = meta?.entregueEm
    ? Date.parse(meta.entregueEm)
    : pedido.updatedAt instanceof Date
    ? pedido.updatedAt.getTime()
    : Date.parse(String(pedido.updatedAt));
  if (!Number.isFinite(refMs) || Date.now() - refMs < 3 * 60 * 60 * 1000) {
    return pedido;
  }

  const [updated] = await db
    .update(pedidos)
    .set({
      clienteConfirmouRecebimento: true,
      updatedAt: new Date(),
    })
    .where(eq(pedidos.id, pedidoId))
    .returning();

  const nextMeta = await upsertPedidoDeliveryMeta(pedido.id, {
    confirmadoAutomaticamenteApp: true,
  });

  return {
    ...updated,
    entregueEm: nextMeta.entregueEm ?? null,
    avaliacaoLoja: nextMeta.avaliacaoLoja ?? null,
    avaliadoEm: nextMeta.avaliadoEm ?? null,
    confirmadoAutomaticamenteApp: true,
  };
}

export async function createCupom(input: {
  codigo: string;
  tipo: 'FIXO' | 'PERCENTUAL' | 'FRETE_GRATIS';
  valor: number;
  minSubtotal?: number;
  lojaScope?: string | number | null;
  lojasIds?: number[];
  cidade?: string;
  clienteId?: number | null;
  maxUsos?: number | string | null;
  validadeAte?: string | null;
  admNome?: string;
}) {
  const code = String(input.codigo ?? '').trim().toUpperCase().replace(/\s+/g, '');
  if (!code || code.length < 3) {
    throw new ValidationError('Informe um código de cupom com pelo menos 3 letras.');
  }

  let resolvedClienteId: number | null = null;
  let clienteLabel = '';
  if (input.clienteId !== undefined && input.clienteId !== null) {
    const parsedCli = Number(input.clienteId);
    if (!Number.isInteger(parsedCli) || parsedCli <= 0) {
      throw new ValidationError('Cliente selecionado para o cupom é inválido.');
    }
    const [cli] = await db
      .select()
      .from(clientes)
      .where(eq(clientes.id, parsedCli))
      .limit(1);
    if (!cli) {
      throw new ValidationError('Cliente não encontrado para emitir o cupom.');
    }
    resolvedClienteId = cli.id;
    clienteLabel = ` · Cliente: ${cli.nome}`;
  }

  const rawScope = String(
    input.lojaScope ?? (resolvedClienteId ? 'ALL' : '')
  ).trim();
  if (!rawScope) {
    throw new ValidationError('Selecione o alcance do cupom (todas, selecionadas ou cidade).');
  }

  let resolvedLojaId: number | null = null;
  let resolvedLojasIds: number[] = [];
  let resolvedCidade = '';
  let scopeLabel = 'Todas as Lojas';

  const upperScope = rawScope.toUpperCase();
  if (upperScope === 'ALL') {
    scopeLabel = 'Todas as Lojas';
  } else if (upperScope === 'SELECTED') {
    const ids = Array.isArray(input.lojasIds)
      ? Array.from(
          new Set(
            input.lojasIds
              .map((v) => Number(v))
              .filter((v) => Number.isInteger(v) && v > 0)
          )
        )
      : [];
    if (ids.length === 0) {
      throw new ValidationError('Selecione pelo menos uma loja para este cupom.');
    }
    resolvedLojasIds = ids;
    resolvedLojaId = ids.length === 1 ? ids[0] : null;
    scopeLabel = `${ids.length} loja(s) selecionada(s)`;
  } else if (upperScope === 'CITY') {
    const cityClean = String(input.cidade ?? '').trim();
    if (!cityClean) {
      throw new ValidationError('Informe a cidade para aplicar o cupom.');
    }
    resolvedCidade = cityClean;
    scopeLabel = `Cidade: ${cityClean}`;
  } else {
    const parsedLojaId = Number(rawScope);
    if (!Number.isInteger(parsedLojaId) || parsedLojaId <= 0) {
      throw new ValidationError('Loja selecionada para o cupom é inválida.');
    }
    const [store] = await db
      .select()
      .from(lojas)
      .where(eq(lojas.id, parsedLojaId))
      .limit(1);
    if (!store) {
      throw new ValidationError('A loja selecionada para o cupom não foi encontrada.');
    }
    resolvedLojaId = store.id;
    resolvedLojasIds = [store.id];
    scopeLabel = store.nome;
  }

  let resolvedMaxUsos: number | null = null;
  if (input.maxUsos !== undefined && input.maxUsos !== null && String(input.maxUsos).trim() !== '') {
    const parsedMax = Math.floor(Number(input.maxUsos));
    if (!Number.isFinite(parsedMax) || parsedMax <= 0) {
      throw new ValidationError('A quantidade máxima de usos deve ser maior que zero.');
    }
    resolvedMaxUsos = parsedMax;
  }

  let resolvedValidadeAte: Date | null = null;
  if (input.validadeAte && String(input.validadeAte).trim() !== '') {
    const rawDate = String(input.validadeAte).trim();
    const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
      ? new Date(`${rawDate}T23:59:59`)
      : new Date(rawDate);
    if (Number.isNaN(parsedDate.getTime())) {
      throw new ValidationError('Data de validade inválida.');
    }
    resolvedValidadeAte = parsedDate;
  }

  const [existingCode] = await db
    .select()
    .from(cupons)
    .where(eq(cupons.codigo, code))
    .limit(1);
  if (existingCode) {
    throw new ValidationError(`O cupom ${code} já existe.`);
  }

  const [created] = await db
    .insert(cupons)
    .values({
      codigo: code,
      tipo: input.tipo,
      valor:
        input.tipo === 'FRETE_GRATIS'
          ? '0.00'
          : toMoneyString(Math.max(0, Number(input.valor) || 0)),
      minSubtotal: toMoneyString(Math.max(0, Number(input.minSubtotal) || 0)),
      lojaId: resolvedLojaId,
      lojasIds: resolvedLojasIds,
      cidade: resolvedCidade,
      clienteId: resolvedClienteId,
      maxUsos: resolvedMaxUsos,
      validadeAte: resolvedValidadeAte,
      ativo: true,
      usos: 0,
    })
    .returning();

  if (resolvedClienteId) {
    await createNotificationInternal({
      portal: 'CLIENTE',
      targetId: resolvedClienteId,
      titulo: `Você ganhou um cupom: ${created.codigo}`,
      mensagem:
        created.tipo === 'FRETE_GRATIS'
          ? `Use o cupom ${created.codigo} para ganhar Frete Grátis no BTMFood!`
          : `Use o cupom ${created.codigo} (${created.valor}% OFF) nos seus pedidos no BTMFood!`,
    });
  }

  await logRegistro(
    'CUPOM',
    `Cupom ${created.codigo} criado (${scopeLabel}${clienteLabel}).`,
    undefined,
    input.admNome || 'ADM'
  );
  return created;
}

export async function toggleCupom(id: number, ativo: boolean, admNome = 'ADM') {
  const [updated] = await db
    .update(cupons)
    .set({ ativo })
    .where(eq(cupons.id, id))
    .returning();
  if (updated) {
    await logRegistro(
      'CUPOM',
      `Cupom ${updated.codigo} ${ativo ? 'ativado' : 'pausado'}.`,
      undefined,
      admNome
    );
  }
  return updated ?? null;
}

export async function deleteCupom(id: number, admNome = 'ADM') {
  const [deleted] = await db.delete(cupons).where(eq(cupons.id, id)).returning();
  if (deleted) {
    await logRegistro('CUPOM', `Cupom ${deleted.codigo} removido.`, undefined, admNome);
  }
  return deleted ?? null;
}

export async function createNotificacao(input: {
  portal?: 'ALL' | 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  portals?: Array<'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM'>;
  targetId?: number | null;
  cidade?: string;
  durationDays?: number | null;
  titulo: string;
  mensagem: string;
  admNome?: string;
}) {
  const titulo = String(input.titulo ?? '').trim();
  const mensagem = String(input.mensagem ?? '').trim();
  if (!titulo || !mensagem) {
    throw new ValidationError('Informe o título e a mensagem da notificação.');
  }

  const combinedText = `${titulo} ${mensagem}`.toLowerCase();
  const isPromoNotif = /promo[çc][aã]o|oferta/.test(combinedText);
  const days =
    typeof input.durationDays === 'number' && Number.isFinite(input.durationDays) && input.durationDays > 0
      ? Math.round(input.durationDays)
      : null;

  let expiresAt: Date;
  if (days) {
    expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  } else if (isPromoNotif) {
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    expiresAt = endOfToday;
  } else {
    expiresAt = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
  }
  const cidade = String(input.cidade ?? '').trim();

  const targets: Array<'ALL' | 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM'> =
    Array.isArray(input.portals) && input.portals.length > 0
      ? input.portals
      : [input.portal || 'ALL'];

  const createdList = [];
  for (const portalTarget of targets) {
    const created = await createNotificationInternal({
      portal: portalTarget,
      targetId: input.targetId ?? null,
      cidade,
      expiresAt,
      titulo,
      mensagem,
    });
    if (created) createdList.push(created);
  }

  await logRegistro(
    'NOTIFICACAO',
    `Notificação "${titulo}" enviada para ${targets.join(', ')}${cidade ? ` (Cidade: ${cidade})` : ''}${days ? ` · Duração: ${days} dia(s)` : ''}.`,
    undefined,
    input.admNome || 'ADM'
  );

  return createdList[0] ?? null;
}

export async function markNotificacoesLidas(portal?: string) {
  if (portal) {
    await db
      .update(notificacoes)
      .set({ lida: true })
      .where(eq(notificacoes.portal, portal));
  } else {
    await db.update(notificacoes).set({ lida: true });
  }
  return { ok: true };
}

export async function deleteNotificacao(
  id: number,
  callerPortal?: string,
  callerTargetId?: number | null
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('ID de notificação inválido.');
  }
  const [existing] = await db
    .select()
    .from(notificacoes)
    .where(eq(notificacoes.id, id));
  if (!existing) {
    return { ok: true, deleted: false };
  }

  const isAdm = callerPortal === 'ADM';
  const isOwnedByTarget =
    existing.targetId !== null &&
    callerTargetId !== null &&
    callerTargetId !== undefined &&
    existing.targetId === callerTargetId &&
    (!callerPortal || existing.portal === callerPortal);

  // Only permanently delete from DB if ADM or specifically targeted to this user;
  // broadcast ('ALL' or null targetId) notifications for non-ADM users stay for others
  // and are hidden locally on the caller's device.
  if (isAdm || isOwnedByTarget) {
    await db.delete(notificacoes).where(eq(notificacoes.id, id));
    return { ok: true, deleted: true };
  }
  return { ok: true, deleted: false, localOnly: true };
}

export async function deleteNotificacoesByPortal(
  portal?: string,
  targetId?: number | null,
  callerPortal?: string
) {
  const isAdm = callerPortal === 'ADM';
  if (isAdm) {
    if (portal && portal !== 'ALL') {
      await db.delete(notificacoes).where(eq(notificacoes.portal, portal));
    } else {
      await db.delete(notificacoes);
    }
    return { ok: true, deletedAll: true };
  }

  if (portal && targetId && Number.isInteger(targetId)) {
    await db
      .delete(notificacoes)
      .where(
        and(eq(notificacoes.portal, portal), eq(notificacoes.targetId, targetId))
      );
  }
  return { ok: true, deletedAll: false };
}

export async function createFeedback(input: {
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
  autorNome: string;
  nota: number;
  comentario: string;
}) {
  const comentario = String(input.comentario ?? '').trim();
  if (!comentario) {
    throw new ValidationError('Escreva seu comentário de feedback.');
  }
  const nota = Math.min(5, Math.max(1, Math.round(Number(input.nota) || 5)));
  const [created] = await db
    .insert(feedbacks)
    .values({
      portal: input.portal,
      autorNome: String(input.autorNome || input.portal).trim().slice(0, 80),
      nota,
      comentario: comentario.slice(0, 500),
    })
    .returning();
  return created;
}

function sanitizeCidadesRegras(raw: unknown): SocioCidadeRegra[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r) => {
      const row = r as Record<string, unknown> | null;
      const cidade = String(row?.cidade ?? '').trim();
      const pct = Math.min(100, Math.max(0, Number(row?.pct) || 0));
      if (!cidade) return null;
      return { cidade, pct };
    })
    .filter((v): v is SocioCidadeRegra => v !== null);
}

function sanitizeSocioPermissoes(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const allowed = new Set<string>(SOCIO_PERMISSION_TABS);
  return Array.from(
    new Set(
      raw
        .map((item) => String(item ?? '').trim())
        .filter((item) => allowed.has(item))
    )
  );
}

export async function createSocio(input: {
  nome: string;
  cpfCnpj?: string;
  email?: string;
  telefone?: string;
  dataNascimento?: string;
  participacaoPct: number;
  cidadeTravada?: string;
  permissoes?: string[];
  password?: string;
  cidadesRegras?: SocioCidadeRegra[];
  chavePix?: string;
  admNome?: string;
}) {
  await ensurePricingConfigs();
  const nome = String(input.nome ?? '').trim();
  if (!nome) throw new ValidationError('Informe o nome completo do sócio.');
  const birthCheck = validateAdultBirthDate(input.dataNascimento);
  if (!birthCheck.ok) {
    throw new ValidationError(birthCheck.error);
  }
  const pct = Math.min(100, Math.max(0, Number(input.participacaoPct) || 0));
  let cidadesRegras = sanitizeCidadesRegras(input.cidadesRegras);
  const cidadeTravada = String(
    input.cidadeTravada || cidadesRegras[0]?.cidade || ''
  ).trim();
  if (!cidadeTravada) {
    throw new ValidationError('Informe a cidade travada para o sócio.');
  }
  if (cidadesRegras.length === 0) {
    cidadesRegras = [{ cidade: cidadeTravada, pct }];
  }

  const permissoes =
    input.permissoes === undefined
      ? ['Meu Painel', 'Atendimentos']
      : sanitizeSocioPermissoes(input.permissoes);

  let senhaHash = '';
  if (input.password !== undefined && String(input.password).trim().length > 0) {
    const cleanPass = String(input.password).trim();
    const pwdErr = validateStrongPassword(cleanPass, {
      cpf: input.cpfCnpj,
      dataNascimento: birthCheck.isoDate,
      telefone: input.telefone,
    });
    if (pwdErr) {
      throw new ValidationError(pwdErr);
    }
    senhaHash = hashPasswordScrypt(cleanPass);
  }

  const [created] = await db
    .insert(socios)
    .values({
      nome,
      cpfCnpj: String(input.cpfCnpj ?? '').trim(),
      email: String(input.email ?? '').trim().toLowerCase(),
      telefone: String(input.telefone ?? '').trim(),
      participacaoPct: pct.toFixed(2),
      cidadeTravada,
      permissoes,
      senhaHash,
      cidadesRegras,
      chavePix: String(input.chavePix ?? '').trim(),
      saldoReceber: '0.00',
      totalPago: '0.00',
      ativo: true,
    })
    .returning();
  await saveAccountBirthDate(`SOCIO:${created.id}`, birthCheck.isoDate);
  await logRegistro(
    'SOCIO',
    `Sócio ${created.nome} cadastrado (${pct.toFixed(1)}% · Cidade travada: ${cidadeTravada}).`,
    undefined,
    input.admNome || 'ADM'
  );
  const { senhaHash: _omit, ...safe } = created;
  return safe;
}

export async function updateSocio(
  id: number,
  input: {
    nome?: string;
    cpfCnpj?: string;
    email?: string;
    participacaoPct?: number;
    cidadeTravada?: string;
    permissoes?: string[];
    password?: string;
    cidadesRegras?: SocioCidadeRegra[];
    chavePix?: string;
    ativo?: boolean;
    saldoAdicionar?: number;
    admNome?: string;
  }
) {
  await ensurePricingConfigs();
  const [existing] = await db.select().from(socios).where(eq(socios.id, id)).limit(1);
  if (!existing) return null;
  const nextSaldo =
    input.saldoAdicionar && Number.isFinite(input.saldoAdicionar)
      ? Math.max(0, parseMoney(existing.saldoReceber) + input.saldoAdicionar)
      : parseMoney(existing.saldoReceber);
  const nextRegras =
    input.cidadesRegras !== undefined
      ? sanitizeCidadesRegras(input.cidadesRegras)
      : existing.cidadesRegras ?? [];

  const updateSet: Record<string, unknown> = {
    ...(typeof input.nome === 'string' && input.nome.trim()
      ? { nome: input.nome.trim() }
      : {}),
    ...(typeof input.cpfCnpj === 'string'
      ? { cpfCnpj: input.cpfCnpj.trim() }
      : {}),
    ...(typeof input.email === 'string'
      ? { email: input.email.trim().toLowerCase() }
      : {}),
    ...(input.participacaoPct !== undefined
      ? {
          participacaoPct: Math.min(
            100,
            Math.max(0, Number(input.participacaoPct) || 0)
          ).toFixed(2),
        }
      : {}),
    ...(typeof input.cidadeTravada === 'string' && input.cidadeTravada.trim()
      ? { cidadeTravada: input.cidadeTravada.trim() }
      : {}),
    ...(input.permissoes !== undefined
      ? { permissoes: sanitizeSocioPermissoes(input.permissoes) }
      : {}),
    cidadesRegras: nextRegras,
    ...(input.chavePix !== undefined ? { chavePix: String(input.chavePix).trim() } : {}),
    ...(input.ativo !== undefined ? { ativo: Boolean(input.ativo) } : {}),
    saldoReceber: toMoneyString(nextSaldo),
  };

  if (typeof input.password === 'string' && input.password.trim().length > 0) {
    const socioDob = await getAccountBirthDate(`SOCIO:${existing.id}`);
    const pwdErr = validateStrongPassword(input.password.trim(), {
      cpf: input.cpfCnpj ?? existing.cpfCnpj,
      telefone: existing.telefone,
      dataNascimento: socioDob,
    });
    if (pwdErr) {
      throw new ValidationError(pwdErr);
    }
    updateSet.senhaHash = hashPasswordScrypt(input.password.trim());
  }

  const [updated] = await db
    .update(socios)
    .set(updateSet)
    .where(eq(socios.id, id))
    .returning();

  await logRegistro(
    'SOCIO',
    `Sócio ${updated.nome} atualizado.`,
    undefined,
    input.admNome || 'ADM'
  );
  const { senhaHash: _omit, ...safe } = updated;
  return safe;
}

export async function deleteSocio(id: number, admNome = 'ADM') {
  const [deleted] = await db.delete(socios).where(eq(socios.id, id)).returning();
  if (deleted) {
    await logRegistro(
      'SOCIO',
      `Sócio ${deleted.nome} excluído do sistema.`,
      undefined,
      admNome
    );
    const { senhaHash: _omit, ...safe } = deleted;
    return safe;
  }
  return null;
}

export async function pagarSocio(id: number, admNome = 'ADM') {
  const [socio] = await db.select().from(socios).where(eq(socios.id, id)).limit(1);
  if (!socio) return null;
  const saldo = parseMoney(socio.saldoReceber);
  if (saldo <= 0) {
    const { senhaHash: _omit, ...safe } = socio;
    return safe;
  }
  const [updated] = await db
    .update(socios)
    .set({
      saldoReceber: '0.00',
      totalPago: toMoneyString(parseMoney(socio.totalPago) + saldo),
    })
    .where(eq(socios.id, id))
    .returning();
  await logRegistro(
    'PAGAMENTO_SOCIO',
    `Repasse societário pago para ${socio.nome} (PIX: ${socio.chavePix || 'não informado'}).`,
    saldo,
    admNome
  );
  const { senhaHash: _omit, ...safe } = updated;
  return safe;
}

// ============================================================
// SEGURANÇA ADM (SENHA MESTRE, SENHA PROVISÓRIA, FINANCEIRO, OPERAÇÕES)
// ============================================================

export async function isAdmMasterPasswordConfigured(): Promise<boolean> {
  await ensurePricingConfigs();
  const [admPassCfg] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
    .limit(1);
  if (admPassCfg?.valor && admPassCfg.valor.trim().length > 0) {
    return true;
  }
  const allColabs = await db.select().from(colaboradores);
  return allColabs.some((c) => c.isAdmin && c.senhaHash && c.senhaHash.trim().length > 0);
}

export async function getAdmPasswordConfig(): Promise<{
  configured: boolean;
  currentPassword: string | null;
  admEmail: string;
}> {
  await ensurePricingConfigs();
  const [hashRow, emailRow] = await Promise.all([
    db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
      .limit(1),
    db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_email'))
      .limit(1),
  ]);
  return {
    configured: Boolean(hashRow[0]?.valor && hashRow[0].valor.trim().length > 0),
    currentPassword: null,
    admEmail: emailRow[0]?.valor || OWNER_BYPASS_EMAIL,
  };
}

export async function verifyAdmPassword(password: string): Promise<boolean> {
  await ensurePricingConfigs();
  const clean = String(password ?? '');
  if (!clean) {
    throw new ValidationError('Informe a senha do ADM.');
  }

  const [admPassCfg] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
    .limit(1);

  if (admPassCfg?.valor && verifyPasswordScrypt(clean, admPassCfg.valor)) {
    return true;
  }

  const allColabs = await db.select().from(colaboradores);
  const adminMatches = allColabs.some(
    (c) => c.isAdmin && c.senhaHash && verifyPasswordScrypt(clean, c.senhaHash)
  );
  if (adminMatches) {
    return true;
  }

  const configured = await isAdmMasterPasswordConfigured();
  if (!configured) {
    throw new ValidationError('Nenhuma senha ADM configurada. Crie uma senha ADM antes de abrir.');
  }
  throw new ValidationError('Senha do ADM incorreta.');
}

export async function setAdmMasterPassword(input: {
  newPassword: string;
  currentPassword?: string;
  emailCode?: string;
  admNome?: string;
}) {
  await ensurePricingConfigs();
  const next = String(input.newPassword ?? '').trim();
  const [admCpfRow, admEmailRow] = await Promise.all([
    db.select().from(configuracoes).where(eq(configuracoes.chave, 'adm_master_cpf')).limit(1),
    db.select().from(configuracoes).where(eq(configuracoes.chave, 'adm_master_email')).limit(1),
  ]);
  const masterEmail = (admEmailRow[0]?.valor || OWNER_BYPASS_EMAIL).trim().toLowerCase();
  const [ownerColab] = await db
    .select()
    .from(colaboradores)
    .where(eq(colaboradores.email, masterEmail))
    .limit(1);
  const admPwdErr = validateStrongPassword(next, {
    cpf: admCpfRow[0]?.valor || ownerColab?.cpf,
    telefone: ownerColab?.telefone,
    dataNascimento: await getAccountBirthDate('ADM:owner'),
  });
  if (admPwdErr) {
    throw new ValidationError(admPwdErr);
  }
  const configured = await isAdmMasterPasswordConfigured();
  if (configured) {
    const cleanCurrent = String(input.currentPassword ?? '').trim();
    const cleanCode = String(input.emailCode ?? '').trim();
    if (cleanCurrent) {
      await verifyAdmPassword(cleanCurrent);
    } else if (/^\d{6}$/.test(cleanCode)) {
      const candidates = await db
        .select()
        .from(emailVerificacoes)
        .where(
          and(
            eq(emailVerificacoes.email, masterEmail),
            eq(emailVerificacoes.tipo, 'PASSWORD_RESET'),
            eq(emailVerificacoes.consumed, false),
            gt(emailVerificacoes.expiresAt, new Date())
          )
        )
        .orderBy(desc(emailVerificacoes.id))
        .limit(5);
      const matched = candidates.find((c) => verifyOtpCode(cleanCode, c.codeHash));
      if (!matched) {
        throw new ValidationError('Código de recuperação inválido ou expirado.');
      }
      await db
        .update(emailVerificacoes)
        .set({ consumed: true })
        .where(eq(emailVerificacoes.id, matched.id));
    } else {
      throw new ValidationError(
        'Para alterar a senha do ADM, informe a senha atual ou o código de 6 dígitos enviado para o e-mail cadastrado.'
      );
    }
  }
  const hash = hashPasswordScrypt(next);
  const enc = encryptAdmSecret(next);
  for (const item of [
    { chave: 'adm_master_senha_hash', valor: hash },
    { chave: 'adm_master_senha_enc', valor: enc },
    { chave: 'adm_master_beto2103_v1_applied', valor: 'true' },
    { chave: 'adm_colab_beto2103_synced_v1', valor: 'true' },
  ]) {
    await db
      .insert(configuracoes)
      .values({
        chave: item.chave,
        valor: item.valor,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: configuracoes.chave,
        set: {
          valor: item.valor,
          updatedAt: new Date(),
        },
      });
  }
  await db
    .update(colaboradores)
    .set({ senhaHash: hash })
    .where(and(eq(colaboradores.email, masterEmail), eq(colaboradores.isAdmin, true)));

  await logPasswordChangeAudit({
    email: masterEmail,
    portal: 'ADM',
    method: configured ? 'CODIGO_EMAIL_6_DIGITOS_CONFIG' : 'CONFIGURACAO_INICIAL',
    actor: input.admNome || 'Gilberto Macedo',
  });
  return { configured: true };
}

function generateTempPassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i += 1) {
    suffix += chars[crypto.randomInt(0, chars.length)];
  }
  return `BTM${suffix}`;
}

export async function resetEntityTempPassword(input: {
  entityType: 'LOJA' | 'ENTREGADOR' | 'COLABORADOR' | 'SOCIO';
  id: number;
  admNome?: string;
}) {
  const tempPassword = generateTempPassword();
  const senhaHash = hashPasswordScrypt(tempPassword);

  if (input.entityType === 'LOJA') {
    const [updated] = await db
      .update(lojas)
      .set({ senhaHash })
      .where(eq(lojas.id, input.id))
      .returning();
    if (!updated) throw new ValidationError('Loja não encontrada.');
    await logRegistro(
      'SENHA_PROVISORIA',
      `Senha provisória gerada para a loja ${updated.nome} (${updated.email}).`,
      undefined,
      input.admNome || 'ADM'
    );
    return { tempPassword, nome: updated.nome, email: updated.email };
  }

  if (input.entityType === 'ENTREGADOR') {
    const [updated] = await db
      .update(entregadores)
      .set({ senhaHash })
      .where(eq(entregadores.id, input.id))
      .returning();
    if (!updated) throw new ValidationError('Entregador não encontrado.');
    await logRegistro(
      'SENHA_PROVISORIA',
      `Senha provisória gerada para o entregador ${updated.nome} (${updated.email}).`,
      undefined,
      input.admNome || 'ADM'
    );
    return { tempPassword, nome: updated.nome, email: updated.email };
  }

  if (input.entityType === 'SOCIO') {
    const [updated] = await db
      .update(socios)
      .set({ senhaHash })
      .where(eq(socios.id, input.id))
      .returning();
    if (!updated) throw new ValidationError('Sócio não encontrado.');
    await logRegistro(
      'SENHA_PROVISORIA',
      `Senha provisória gerada para sócio ${updated.nome} (${updated.email}).`,
      undefined,
      input.admNome || 'ADM'
    );
    return { tempPassword, nome: updated.nome, email: updated.email };
  }

  const [updated] = await db
    .update(colaboradores)
    .set({ senhaHash, senhaNumeric6Changed: false })
    .where(eq(colaboradores.id, input.id))
    .returning();
  if (!updated) throw new ValidationError('Colaborador não encontrado.');
  await logRegistro(
    'SENHA_PROVISORIA',
    `Senha provisória gerada para colaborador ${updated.nome}.`,
    undefined,
    input.admNome || 'ADM'
  );
  return { tempPassword, nome: updated.nome, email: updated.email };
}

export async function settleEntityFinance(input: {
  tipo: 'LOJA' | 'ENTREGADOR';
  id: number;
  action: 'PAGAR' | 'RECEBER';
  amount?: number;
  admPassword?: string;
  pin?: string;
  admNome?: string;
}) {
  if (input.admPassword && String(input.admPassword).trim()) {
    await verifyAdmPassword(input.admPassword);
  } else if (input.action !== 'PAGAR') {
    await verifyAdmPassword('');
  }

  if (input.action === 'PAGAR') {
    const pinOk = await verifyCaixaPinDb(input.pin);
    if (!pinOk) {
      throw new ValidationError(
        'PIN de 4 dígitos do Caixa incorreto ou não configurado. Configure o PIN na aba Caixa Financeiro.'
      );
    }
  }

  if (input.tipo === 'LOJA') {
    const [loja] = await db.select().from(lojas).where(eq(lojas.id, input.id)).limit(1);
    if (!loja) throw new ValidationError('Loja não encontrada.');

    if (input.action === 'PAGAR') {
      const saldo = parseMoney(loja.saldoReceber);
      const rawAmount =
        typeof input.amount === 'number' && Number.isFinite(input.amount) && input.amount > 0
          ? Math.min(saldo, input.amount)
          : saldo;
      if (rawAmount <= 0) {
        throw new ValidationError('Esta loja não possui saldo a receber.');
      }
      const nextSaldo = Math.max(0, saldo - rawAmount);
      const [updated] = await db
        .update(lojas)
        .set({
          saldoReceber: toMoneyString(nextSaldo),
          totalPago: toMoneyString(parseMoney(loja.totalPago) + rawAmount),
        })
        .where(eq(lojas.id, loja.id))
        .returning();
      if (nextSaldo <= 0) {
        await db
          .update(pedidos)
          .set({ pagoLoja: true, updatedAt: new Date() })
          .where(and(eq(pedidos.lojaId, loja.id), eq(pedidos.pagoLoja, false)));
      }
      await logRegistro(
        'PAGAMENTO_LOJA',
        `Pagamento de R$ ${rawAmount.toFixed(2)} efetuado para a loja ${loja.nome}.`,
        rawAmount,
        input.admNome || 'ADM'
      );
      const { senhaHash: _omit, ...safe } = updated;
      return safe;
    }

    const devedor = parseMoney(loja.saldoDevedor);
    const receiveAmount =
      typeof input.amount === 'number' && Number.isFinite(input.amount) && input.amount > 0
        ? Math.min(devedor, input.amount)
        : devedor;
    if (receiveAmount <= 0) {
      throw new ValidationError('Esta loja não possui débito em aberto para receber.');
    }
    const [updated] = await db
      .update(lojas)
      .set({
        saldoDevedor: toMoneyString(Math.max(0, devedor - receiveAmount)),
      })
      .where(eq(lojas.id, loja.id))
      .returning();
    await logRegistro(
      'RECEBIMENTO_LOJA',
      `Recebido R$ ${receiveAmount.toFixed(2)} da loja ${loja.nome}.`,
      receiveAmount,
      input.admNome || 'ADM'
    );
    const { senhaHash: _omit, ...safe } = updated;
    return safe;
  }

  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, input.id))
    .limit(1);
  if (!ent) throw new ValidationError('Entregador não encontrado.');

  if (input.action === 'PAGAR') {
    const saldo = parseMoney(ent.saldoReceber);
    const payAmount =
      typeof input.amount === 'number' && Number.isFinite(input.amount) && input.amount > 0
        ? Math.min(saldo, input.amount)
        : saldo;
    if (payAmount <= 0) {
      throw new ValidationError('Este entregador não possui saldo a receber.');
    }
    const nextSaldo = Math.max(0, saldo - payAmount);
    const [updated] = await db
      .update(entregadores)
      .set({
        saldoReceber: toMoneyString(nextSaldo),
        totalPago: toMoneyString(parseMoney(ent.totalPago) + payAmount),
      })
      .where(eq(entregadores.id, ent.id))
      .returning();
    if (nextSaldo <= 0) {
      await db
        .update(pedidos)
        .set({ pagoEntregador: true, updatedAt: new Date() })
        .where(and(eq(pedidos.entregadorId, ent.id), eq(pedidos.pagoEntregador, false)));
    }
    await logRegistro(
      'PAGAMENTO_ENTREGADOR',
      `Pagamento de R$ ${payAmount.toFixed(2)} efetuado para o entregador ${ent.nome}.`,
      payAmount,
      input.admNome || 'ADM'
    );
    const { senhaHash: _s, codigoSemCameraHash: _c, ...safe } = updated;
    return safe;
  }

  const devedor = parseMoney(ent.saldoDevedor);
  const receiveAmount =
    typeof input.amount === 'number' && Number.isFinite(input.amount) && input.amount > 0
      ? Math.min(devedor, input.amount)
      : devedor;
  if (receiveAmount <= 0) {
    throw new ValidationError('Este entregador não possui débito em aberto para receber.');
  }
  const [updated] = await db
    .update(entregadores)
    .set({
      saldoDevedor: toMoneyString(Math.max(0, devedor - receiveAmount)),
    })
    .where(eq(entregadores.id, ent.id))
    .returning();
  await logRegistro(
    'RECEBIMENTO_ENTREGADOR',
    `Recebido R$ ${receiveAmount.toFixed(2)} do entregador ${ent.nome}.`,
    receiveAmount,
    input.admNome || 'ADM'
  );
  const { senhaHash: _s, codigoSemCameraHash: _c, ...safe } = updated;
  return safe;
}

export async function isCaixaPinConfiguredDb(): Promise<boolean> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, CAIXA_PIN_CONFIG_KEY))
    .limit(1);
  if (row?.valor && row.valor.includes(':')) return true;
  const envPin = process.env.INITIAL_CAIXA_PIN?.trim() ?? '';
  return /^\d{4}$/.test(envPin);
}

async function verifyCaixaPinDb(rawPin: unknown): Promise<boolean> {
  const pin = String(rawPin ?? '').trim();
  if (!/^\d{4}$/.test(pin)) return false;
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, CAIXA_PIN_CONFIG_KEY))
    .limit(1);
  if (row?.valor && row.valor.includes(':')) {
    return verifyPasswordScrypt(pin, row.valor);
  }
  const envPin = process.env.INITIAL_CAIXA_PIN?.trim() ?? '';
  if (/^\d{4}$/.test(envPin)) {
    return pin === envPin;
  }
  return false;
}

export async function alterarPinCaixa(input: {
  currentPin: string;
  newPin: string;
  confirmPin?: string;
  admNome?: string;
}) {
  const alreadyConfigured = await isCaixaPinConfiguredDb();
  if (alreadyConfigured) {
    const validCurrent = await verifyCaixaPinDb(input.currentPin);
    if (!validCurrent) {
      throw new ValidationError('PIN atual incorreto.');
    }
  }
  const cleanNew = String(input.newPin ?? '').trim();
  const cleanConfirm = String(input.confirmPin ?? cleanNew).trim();
  if (!/^\d{4}$/.test(cleanNew)) {
    throw new ValidationError('O novo PIN deve conter exatamente 4 dígitos numéricos.');
  }
  if (cleanNew !== cleanConfirm) {
    throw new ValidationError('A confirmação do novo PIN não confere.');
  }
  const hashed = hashPasswordScrypt(cleanNew);
  await db
    .insert(configuracoes)
    .values({
      chave: CAIXA_PIN_CONFIG_KEY,
      valor: hashed,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: hashed },
    });
  await logRegistro(
    'CAIXA_PIN_ALTERADO',
    `${String(input.admNome || 'ADM').trim()} ${alreadyConfigured ? 'alterou' : 'definiu'} o PIN de 4 dígitos de pagamento do Caixa.`,
    0,
    String(input.admNome || 'ADM').trim()
  );
  return { ok: true, configured: true };
}

function buildPedidoCaixaEntradaMovDb(
  pedido: typeof pedidos.$inferSelect,
  loja?: { nome: string; cidade: string | null } | null
): CaixaMovimentacao | null {
  const pedidoLike = {
    status: pedido.status as 'NOVO',
    pixConfirmado: Boolean(pedido.pixConfirmado),
    formaPagamento: pedido.formaPagamento as 'PIX' | 'DINHEIRO' | 'CARTAO',
    tipoEntrega: pedido.tipoEntrega as 'ENTREGA' | 'RETIRADA',
    creditoUsado: String(pedido.creditoUsado ?? '0.00'),
    valorTotal: String(pedido.valorTotal ?? '0.00'),
    subtotal: String(pedido.subtotal ?? '0.00'),
    taxaEntrega: String(pedido.taxaEntrega ?? '0.00'),
    descontoCupom: String(pedido.descontoCupom ?? '0.00'),
    valorLoja: String(pedido.valorLoja ?? '0.00'),
    valorEntregador: String(pedido.valorEntregador ?? '0.00'),
    valorApp: String(pedido.valorApp ?? '0.00'),
  };
  const inflowCents = getPedidoCaixaInflowCents(pedidoLike);
  const totalCents = getPedidoEffectiveTotalCents(pedidoLike);
  const isDriverCash = isPedidoDriverCashPending({
    ...pedidoLike,
    entregadorOrigem: (pedido as any).entregadorOrigem,
    pagoEntregador: Boolean(pedido.pagoEntregador),
  });
  if (inflowCents <= 0 && !isDriverCash) return null;
  const movValCents = inflowCents > 0 ? inflowCents : totalCents;
  if (movValCents <= 0) return null;
  const valorStr = fromCents(movValCents).toFixed(2);
  const valorBr = valorStr.replace('.', ',');
  const clienteNome = String(pedido.clienteNome || 'Cliente').trim() || 'Cliente';
  const lojaNome = loja?.nome || `Loja #${pedido.lojaId}`;
  const formaPagamento = formatCaixaFormaFromPedido(pedidoLike);
  const isEntradaCaixa = inflowCents > 0;

  return {
    id: `cx-ped-${pedido.id}`,
    tipo: isEntradaCaixa ? 'ENTRADA_PEDIDO' : 'A_RECEBER_ENTREGADOR',
    direcao: 'ENTRADA',
    valor: valorStr,
    dataHora:
      pedido.createdAt instanceof Date
        ? pedido.createdAt.toISOString()
        : String(pedido.createdAt || new Date().toISOString()),
    quemFez: clienteNome,
    paraQuem: isEntradaCaixa
      ? `Caixa BTMFood / ${lojaNome}`
      : `A receber do entregador / ${lojaNome}`,
    motivo: isEntradaCaixa
      ? `Entrada - Pedido #${pedido.id} - Cliente ${clienteNome} - R$ ${valorBr}`
      : `A receber do entregador - Pedido #${pedido.id} - Cliente ${clienteNome} - R$ ${valorBr}`,
    formaPagamento,
    status: isEntradaCaixa ? 'RECEBIDO' : 'A_RECEBER_ENTREGADOR',
    alvoId: pedido.clienteId ?? null,
    alvoTipo: 'CLIENTE',
    pedidoId: pedido.id,
    lojaId: pedido.lojaId,
    lojaNome,
    cidade: loja?.cidade || '',
    clienteNome,
    valorClientePago: valorStr,
  };
}

async function saveCaixaMovimentacoesListDb(list: CaixaMovimentacao[]): Promise<void> {
  const serialized = JSON.stringify(
    [...list]
      .sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''))
      .slice(0, 1500)
  );
  await db
    .insert(configuracoes)
    .values({
      chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
      valor: serialized,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized },
    });
}

async function appendCaixaMovimentacaoDb(mov: CaixaMovimentacao): Promise<void> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, CAIXA_MOVIMENTACOES_CONFIG_KEY))
    .limit(1);
  const current = parseCaixaMovimentacoes(row ? [row] : []);
  await saveCaixaMovimentacoesListDb([mov, ...current]);
}

export async function ensurePedidoCaixaEntradaDb(pedidoId: number): Promise<boolean> {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, pedidoId))
    .limit(1);
  if (!pedido) return false;
  const [loja] = await db
    .select({ nome: lojas.nome, cidade: lojas.cidade })
    .from(lojas)
    .where(eq(lojas.id, pedido.lojaId))
    .limit(1);
  const mov = buildPedidoCaixaEntradaMovDb(pedido, loja ?? null);
  if (!mov) return false;
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, CAIXA_MOVIMENTACOES_CONFIG_KEY))
    .limit(1);
  const current = parseCaixaMovimentacoes(row ? [row] : []);
  if (
    current.some(
      (m) =>
        (m.tipo === 'ENTRADA_PEDIDO' || m.tipo === 'A_RECEBER_ENTREGADOR') &&
        Number(m.pedidoId) === pedido.id
    )
  ) {
    return false;
  }
  await saveCaixaMovimentacoesListDb([mov, ...current]);
  return true;
}

export async function migrarEntradasAntigasCaixa(admNome = 'ADM') {
  const [allPedidos, allLojas, cfgRows] = await Promise.all([
    db.select().from(pedidos),
    db.select({ id: lojas.id, nome: lojas.nome, cidade: lojas.cidade }).from(lojas),
    db.select().from(configuracoes),
  ]);
  const lojaMap = new Map<number, { nome: string; cidade: string | null }>();
  for (const l of allLojas) lojaMap.set(l.id, l);

  const existing = parseCaixaMovimentacoes(cfgRows);
  const resetAtMs = parseCaixaResetAtMs(cfgRows);
  const existingPedidoIds = new Set<number>();
  for (const m of existing) {
    if (
      (m.tipo === 'ENTRADA_PEDIDO' || m.tipo === 'A_RECEBER_ENTREGADOR') &&
      m.pedidoId
    ) {
      existingPedidoIds.add(Number(m.pedidoId));
    }
  }

  const added: CaixaMovimentacao[] = [];
  let totalMigradoCents = 0;
  for (const p of allPedidos) {
    if (resetAtMs > 0) {
      const pMs = new Date(p.createdAt).getTime();
      if (Number.isFinite(pMs) && pMs <= resetAtMs) continue;
    }
    if (existingPedidoIds.has(p.id)) continue;
    const mov = buildPedidoCaixaEntradaMovDb(p, lojaMap.get(p.lojaId) ?? null);
    if (!mov) continue;
    added.push(mov);
    if (mov.tipo === 'ENTRADA_PEDIDO') {
      totalMigradoCents += toCents(mov.valor);
    }
  }

  if (added.length > 0) {
    await saveCaixaMovimentacoesListDb([...added, ...existing]);
    await logRegistro(
      'CAIXA_MIGRACAO_ENTRADAS',
      `${admNome} migrou ${added.length} pedido(s) pago(s) antigo(s) para Entradas do Caixa (Total em caixa: R$ ${fromCents(totalMigradoCents).toFixed(2)}).`,
      fromCents(totalMigradoCents),
      admNome
    );
  }

  return {
    ok: true,
    migrados: added.length,
    totalMigrado: fromCents(totalMigradoCents).toFixed(2),
  };
}

export async function limparSaldosCaixa(input: {
  pin?: string;
  confirmacao?: string;
  zerarClientes?: boolean;
  admNome?: string;
}) {
  const pinOk = await verifyCaixaPinDb(input.pin);
  if (!pinOk) {
    throw new ValidationError('PIN de pagamento (4 dígitos) incorreto.');
  }
  if (String(input.confirmacao ?? '').trim().toUpperCase() !== 'ZERAR') {
    throw new ValidationError('Digite ZERAR para confirmar a limpeza dos saldos.');
  }

  const zerarClientes = Boolean(input.zerarClientes);
  const admNome = String(input.admNome || 'ADM').trim();
  const resetIso = new Date().toISOString();

  const [allLojas, allEnts, allClientes] = await Promise.all([
    db.select({ id: lojas.id }).from(lojas),
    db.select({ id: entregadores.id }).from(entregadores),
    zerarClientes ? db.select({ id: clientes.id }).from(clientes) : Promise.resolve([]),
  ]);

  await db.update(lojas).set({
    saldoReceber: '0.00',
    saldoDevedor: '0.00',
    totalPago: '0.00',
  });

  await db.update(entregadores).set({
    saldoReceber: '0.00',
    saldoDevedor: '0.00',
    totalPago: '0.00',
  });

  await db.update(pedidos).set({
    pagoLoja: true,
    pagoEntregador: true,
  });

  if (zerarClientes) {
    await db.update(clientes).set({
      saldoCreditos: '0.00',
    });
  }

  await saveCaixaMovimentacoesListDb([]);
  await db
    .insert(configuracoes)
    .values({ chave: CAIXA_RESET_AT_CONFIG_KEY, valor: resetIso })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: resetIso, updatedAt: new Date() },
    });

  await logRegistro(
    'CAIXA_LIMPAR_SALDOS',
    `${admNome} zerou todos os saldos do Caixa, ${allLojas.length} loja(s), ${allEnts.length} entregador(es)${zerarClientes ? ` e ${allClientes.length} cliente(s)` : ''} para começar do zero.`,
    0,
    admNome
  );

  return {
    ok: true,
    resetAt: resetIso,
    lojasZeradas: allLojas.length,
    entregadoresZerados: allEnts.length,
    clientesZerados: zerarClientes ? allClientes.length : 0,
  };
}

function computeConfirmedCaixaBalanceDb(
  allPedidos: Array<typeof pedidos.$inferSelect>,
  movimentacoes: CaixaMovimentacao[],
  resetAtMs = 0
): number {
  const persistedIds = new Set<number>();
  let entradas = 0;
  let saidas = 0;
  let devolucoes = 0;
  for (const m of movimentacoes) {
    const val = Math.max(0, toCents(m.valor));
    if (m.tipo === 'ENTRADA_PEDIDO') {
      if (m.pedidoId) persistedIds.add(Number(m.pedidoId));
      entradas += val;
    } else if (m.tipo === 'A_RECEBER_ENTREGADOR') {
      if (m.pedidoId) persistedIds.add(Number(m.pedidoId));
    } else if (m.direcao === 'ENTRADA') {
      entradas += val;
    } else if (m.direcao === 'SAIDA') {
      saidas += val;
    } else if (m.direcao === 'DEVOLUCAO') {
      devolucoes += val;
    }
  }
  for (const p of allPedidos) {
    if (resetAtMs > 0) {
      const pMs = new Date(p.createdAt).getTime();
      if (Number.isFinite(pMs) && pMs <= resetAtMs) continue;
    }
    if (persistedIds.has(p.id)) continue;
    const like = {
      status: p.status as 'NOVO',
      pixConfirmado: Boolean(p.pixConfirmado),
      formaPagamento: p.formaPagamento as 'PIX' | 'DINHEIRO' | 'CARTAO',
      tipoEntrega: p.tipoEntrega as 'ENTREGA' | 'RETIRADA',
      creditoUsado: String(p.creditoUsado ?? '0.00'),
      valorTotal: String(p.valorTotal ?? '0.00'),
      subtotal: String(p.subtotal ?? '0.00'),
      taxaEntrega: String(p.taxaEntrega ?? '0.00'),
      descontoCupom: String(p.descontoCupom ?? '0.00'),
      valorLoja: String(p.valorLoja ?? '0.00'),
      valorEntregador: String(p.valorEntregador ?? '0.00'),
      valorApp: String(p.valorApp ?? '0.00'),
    };
    const inflowCents = getPedidoCaixaInflowCents(like);
    if (inflowCents <= 0) continue;
    entradas += inflowCents;
  }
  return entradas - saidas - devolucoes;
}

export async function registrarPagamentoCaixa(input: {
  tipo: 'LOJA' | 'ENTREGADOR';
  id: number;
  valor?: number;
  formaPagamento: string;
  motivo?: string;
  admNome?: string;
  pin?: string;
}) {
  const pinOk = await verifyCaixaPinDb(input.pin);
  if (!pinOk) {
    throw new ValidationError('PIN de pagamento (4 dígitos) incorreto.');
  }

  const formaPagamento: CaixaFormaPagamento =
    input.formaPagamento === 'Dinheiro' || input.formaPagamento === 'Transferência'
      ? input.formaPagamento
      : 'Pix';
  const admNome = String(input.admNome || 'ADM').trim();

  const [allPedidos, cfgRows] = await Promise.all([
    db.select().from(pedidos),
    db.select().from(configuracoes),
  ]);
  const existingMovs = parseCaixaMovimentacoes(cfgRows);
  const resetAtMs = parseCaixaResetAtMs(cfgRows);
  const saldoDisponivelCents = computeConfirmedCaixaBalanceDb(
    allPedidos,
    existingMovs,
    resetAtMs
  );

  const linkedPedidos = allPedidos
    .filter((p) => (input.tipo === 'LOJA' ? p.lojaId === input.id : p.entregadorId === input.id))
    .filter((p) => p.status !== 'CANCELADO')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const confirmedLinked = linkedPedidos.filter((p) =>
    isPedidoConfirmedPaid({
      status: p.status as 'NOVO',
      pixConfirmado: Boolean(p.pixConfirmado),
      formaPagamento: p.formaPagamento as 'PIX' | 'DINHEIRO' | 'CARTAO',
      creditoUsado: String(p.creditoUsado ?? '0.00'),
      valorTotal: String(p.valorTotal ?? '0.00'),
    })
  );

  if (linkedPedidos.length > 0 && confirmedLinked.length === 0) {
    throw new ValidationError(
      'Pagamento bloqueado: o pagamento do cliente ainda não foi confirmado no Caixa.'
    );
  }

  const pedidosRef: CaixaPedidoClienteRef[] = confirmedLinked.slice(0, 10).map((p) => {
    const like = {
      valorTotal: String(p.valorTotal ?? '0.00'),
      subtotal: String(p.subtotal ?? '0.00'),
      taxaEntrega: String(p.taxaEntrega ?? '0.00'),
      descontoCupom: String(p.descontoCupom ?? '0.00'),
      valorLoja: String(p.valorLoja ?? '0.00'),
      valorEntregador: String(p.valorEntregador ?? '0.00'),
      valorApp: String(p.valorApp ?? '0.00'),
      formaPagamento: p.formaPagamento as 'PIX' | 'DINHEIRO' | 'CARTAO',
      tipoEntrega: p.tipoEntrega as 'ENTREGA' | 'RETIRADA',
      creditoUsado: String(p.creditoUsado ?? '0.00'),
    };
    return {
      pedidoId: p.id,
      clienteNome: String(p.clienteNome || 'Cliente').trim() || 'Cliente',
      valorTotal: fromCents(getPedidoEffectiveTotalCents(like)).toFixed(2),
      formaPagamento: formatCaixaFormaFromPedido(like),
      entrouNoCaixa: !isPedidoCashInDriverHand(like),
    };
  });
  const clientePrincipal = pedidosRef[0]?.clienteNome || '';
  const clienteResumo =
    pedidosRef.length > 1 ? `${clientePrincipal} (+${pedidosRef.length - 1})` : clientePrincipal;
  const totalClientePagoCents = pedidosRef.reduce((sum, ref) => sum + toCents(ref.valorTotal), 0);

  if (input.tipo === 'LOJA') {
    const txRes = await db.transaction(async (tx) => {
      const [loja] = await tx.select().from(lojas).where(eq(lojas.id, input.id)).limit(1);
      if (!loja) throw new ValidationError('Loja não encontrada.');
      const curReceberCents = Math.max(0, toCents(loja.saldoReceber));
      const curDevedorCents = Math.max(0, toCents(loja.saldoDevedor));
      const offsetDevedorCents = Math.min(curReceberCents, curDevedorCents);
      const netReceberCents = Math.max(0, curReceberCents - offsetDevedorCents);
      const nextDevedorCents = Math.max(0, curDevedorCents - offsetDevedorCents);
      const payCents =
        typeof input.valor === 'number' && Number.isFinite(input.valor) && input.valor > 0
          ? Math.min(netReceberCents, toCents(input.valor))
          : netReceberCents;
      if (payCents <= 0) {
        throw new ValidationError(
          offsetDevedorCents > 0
            ? 'O saldo desta loja foi compensado contra o saldo devedor pendente.'
            : 'Esta loja não possui saldo pendente para pagamento.'
        );
      }
      if (saldoDisponivelCents < payCents) {
        throw new ValidationError(
          `Pagamento bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(
            saldoDisponivelCents
          )
            .toFixed(2)
            .replace('.', ',')}).`
        );
      }
      const nextReceberCents = Math.max(0, netReceberCents - payCents);
      const nextTotalPagoCents = Math.max(0, toCents(loja.totalPago)) + payCents;
      await tx
        .update(lojas)
        .set({
          saldoReceber: toMoneyString(fromCents(nextReceberCents)),
          saldoDevedor: toMoneyString(fromCents(nextDevedorCents)),
          totalPago: toMoneyString(fromCents(nextTotalPagoCents)),
        })
        .where(eq(lojas.id, loja.id));
      if (nextReceberCents <= 0) {
        await tx
          .update(pedidos)
          .set({ pagoLoja: true, updatedAt: new Date() })
          .where(and(eq(pedidos.lojaId, loja.id), eq(pedidos.pagoLoja, false)));
      }
      return { loja, payCents };
    });
    const { loja, payCents } = txRes;
    const valorStr = fromCents(payCents).toFixed(2);
    const motivo =
      String(input.motivo ?? '').trim() ||
      `Saída - Repasse Lojista - R$ ${valorStr.replace('.', ',')}`;
    const mov: CaixaMovimentacao = {
      id: `cx-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`,
      tipo: 'PAGAMENTO_LOJA',
      direcao: 'SAIDA',
      valor: valorStr,
      dataHora: new Date().toISOString(),
      quemFez: admNome,
      paraQuem: loja.nome,
      motivo,
      formaPagamento,
      status: 'PAGO',
      alvoId: loja.id,
      alvoTipo: 'LOJA',
      cidade: loja.cidade || '',
      clienteNome: clienteResumo || undefined,
      valorClientePago:
        totalClientePagoCents > 0 ? fromCents(totalClientePagoCents).toFixed(2) : undefined,
      pedidosRef: pedidosRef.length > 0 ? pedidosRef : undefined,
    };
    await appendCaixaMovimentacaoDb(mov);
    await logRegistro(
      'CAIXA_PAGAMENTO_LOJA',
      `${admNome} pagou R$ ${valorStr} para a loja ${loja.nome} via ${formaPagamento}.${
        clienteResumo
          ? ` Cliente ${clienteResumo} pagou R$ ${fromCents(totalClientePagoCents).toFixed(2)}.`
          : ''
      } Motivo: ${motivo}`,
      fromCents(payCents),
      admNome
    );
    return { ok: true, movimentacao: mov };
  }

  const txEntRes = await db.transaction(async (tx) => {
    const [ent] = await tx
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, input.id))
      .limit(1);
    if (!ent) throw new ValidationError('Entregador não encontrado.');
    const curReceberCents = Math.max(0, toCents(ent.saldoReceber));
    const curDevedorCents = Math.max(0, toCents(ent.saldoDevedor));
    const offsetDevedorCents = Math.min(curReceberCents, curDevedorCents);
    const netReceberCents = Math.max(0, curReceberCents - offsetDevedorCents);
    const nextDevedorCents = Math.max(0, curDevedorCents - offsetDevedorCents);
    const payCents =
      typeof input.valor === 'number' && Number.isFinite(input.valor) && input.valor > 0
        ? Math.min(netReceberCents, toCents(input.valor))
        : netReceberCents;
    if (payCents <= 0) {
      throw new ValidationError(
        offsetDevedorCents > 0
          ? 'O saldo deste entregador foi compensado contra o saldo devedor pendente.'
          : 'Este entregador não possui saldo pendente para pagamento.'
      );
    }
    if (saldoDisponivelCents < payCents) {
      throw new ValidationError(
        `Pagamento bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(
          saldoDisponivelCents
        )
          .toFixed(2)
          .replace('.', ',')}).`
      );
    }
    const nextReceberCents = Math.max(0, netReceberCents - payCents);
    const nextTotalPagoCents = Math.max(0, toCents(ent.totalPago)) + payCents;
    await tx
      .update(entregadores)
      .set({
        saldoReceber: toMoneyString(fromCents(nextReceberCents)),
        saldoDevedor: toMoneyString(fromCents(nextDevedorCents)),
        totalPago: toMoneyString(fromCents(nextTotalPagoCents)),
      })
      .where(eq(entregadores.id, ent.id));
    if (nextReceberCents <= 0) {
      await tx
        .update(pedidos)
        .set({ pagoEntregador: true, updatedAt: new Date() })
        .where(and(eq(pedidos.entregadorId, ent.id), eq(pedidos.pagoEntregador, false)));
    }
    return { ent, payCents };
  });
  const { ent, payCents } = txEntRes;
  const valorStr = fromCents(payCents).toFixed(2);
  const motivo =
    String(input.motivo ?? '').trim() ||
    `Saída - Repasse Entregador - R$ ${valorStr.replace('.', ',')}`;
  const mov: CaixaMovimentacao = {
    id: `cx-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`,
    tipo: 'PAGAMENTO_ENTREGADOR',
    direcao: 'SAIDA',
    valor: valorStr,
    dataHora: new Date().toISOString(),
    quemFez: admNome,
    paraQuem: ent.nome,
    motivo,
    formaPagamento,
    status: 'PAGO',
    alvoId: ent.id,
    alvoTipo: 'ENTREGADOR',
    cidade: ent.cidade || '',
    clienteNome: clienteResumo || undefined,
    valorClientePago:
      totalClientePagoCents > 0 ? fromCents(totalClientePagoCents).toFixed(2) : undefined,
    pedidosRef: pedidosRef.length > 0 ? pedidosRef : undefined,
  };
  await appendCaixaMovimentacaoDb(mov);
  await logRegistro(
    'CAIXA_PAGAMENTO_ENTREGADOR',
    `${admNome} pagou R$ ${valorStr} para o entregador ${ent.nome} via ${formaPagamento}.${
      clienteResumo
        ? ` Cliente ${clienteResumo} pagou R$ ${fromCents(totalClientePagoCents).toFixed(2)}.`
        : ''
    } Motivo: ${motivo}`,
    fromCents(payCents),
    admNome
  );
  return { ok: true, movimentacao: mov };
}

export async function registrarDevolucaoClienteCaixa(input: {
  pedidoId: number;
  valor: number;
  motivo: string;
  formaDevolucao: string;
  admNome?: string;
  pin?: string;
}) {
  const pinOk = await verifyCaixaPinDb(input.pin);
  if (!pinOk) {
    throw new ValidationError('PIN de pagamento (4 dígitos) incorreto.');
  }

  const motivo = String(input.motivo ?? '').trim();
  if (!motivo || motivo.length < 3) {
    throw new ValidationError('Informe o motivo da devolução/reembolso.');
  }
  if (!Number.isFinite(input.valor) || input.valor <= 0) {
    throw new ValidationError('Informe um valor válido maior que zero.');
  }
  const formaPagamento: CaixaFormaPagamento =
    input.formaDevolucao === 'Estorno' || input.formaDevolucao === 'Crédito no App'
      ? input.formaDevolucao
      : 'Pix';
  const admNome = String(input.admNome || 'ADM').trim();

  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) throw new ValidationError('Pedido não encontrado.');

  const [cfgRow] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, CAIXA_MOVIMENTACOES_CONFIG_KEY))
    .limit(1);
  const existing = parseCaixaMovimentacoes(cfgRow ? [cfgRow] : []);
  if (
    existing.some(
      (m) => m.tipo === 'DEVOLUCAO_CLIENTE' && Number(m.pedidoId) === pedido.id
    )
  ) {
    throw new ValidationError(`O Pedido #${pedido.id} já foi devolvido/reembolsado.`);
  }

  const refundElig = getPedidoRefundEligibility(
    {
      status: pedido.status as PedidoStatus,
      devolucaoStatus: (pedido.devolucaoStatus || '') as '' | 'AGUARDANDO_DEVOLUCAO' | 'DEVOLVIDO' | 'NAO_DEVOLVIDO' | 'LOCALIZADO_ENTREGUE',
      pixConfirmado: Boolean(pedido.pixConfirmado),
      formaPagamento: (String(pedido.formaPagamento || 'PIX').toUpperCase() as 'PIX' | 'DINHEIRO' | 'CARTAO'),
      creditoUsado: String(pedido.creditoUsado ?? '0.00'),
      valorTotal: String(pedido.valorTotal ?? '0.00'),
      subtotal: String(pedido.subtotal ?? '0.00'),
      taxaEntrega: String(pedido.taxaEntrega ?? '0.00'),
      descontoCupom: String(pedido.descontoCupom ?? '0.00'),
      valorLoja: String(pedido.valorLoja ?? '0.00'),
      valorEntregador: String(pedido.valorEntregador ?? '0.00'),
      valorApp: String(pedido.valorApp ?? '0.00'),
    },
    false
  );
  if (!refundElig.canRefund || refundElig.refundableCents <= 0) {
    throw new ValidationError(
      refundElig.blockedReason ||
        'Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.'
    );
  }

  const totalPedidoCents = refundElig.refundableCents;
  const valorDevolucaoCents = Math.min(totalPedidoCents, toCents(input.valor));
  if (valorDevolucaoCents <= 0) {
    throw new ValidationError('Valor de devolução inválido.');
  }
  const valorStr = fromCents(valorDevolucaoCents).toFixed(2);

  const [loja] = await db
    .select()
    .from(lojas)
    .where(eq(lojas.id, pedido.lojaId))
    .limit(1);
  const settledDeltas = getPedidoSettledPartyDeltas({
    status: pedido.status as PedidoStatus,
    tipoEntrega: (pedido.tipoEntrega || 'ENTREGA') as 'ENTREGA' | 'RETIRADA',
    formaPagamento: (String(pedido.formaPagamento || 'PIX').toUpperCase() as 'PIX' | 'DINHEIRO' | 'CARTAO'),
    parcelasCartao: (pedido as any).parcelasCartao ?? 1,
    entregadorOrigem: (pedido as any).entregadorOrigem,
    entregadorId: pedido.entregadorId ?? null,
    valorTotal: String(pedido.valorTotal ?? '0.00'),
    subtotal: String(pedido.subtotal ?? '0.00'),
    taxaEntrega: String(pedido.taxaEntrega ?? '0.00'),
    descontoCupom: String(pedido.descontoCupom ?? '0.00'),
    creditoUsado: String(pedido.creditoUsado ?? '0.00'),
    valorLoja: String(pedido.valorLoja ?? '0.00'),
    taxaLoja: String((pedido as any).taxaLoja ?? '0.00'),
    valorEntregador: String(pedido.valorEntregador ?? '0.00'),
    valorApp: String(pedido.valorApp ?? '0.00'),
    taxaEsperaLoja: String((pedido as any).taxaEsperaLoja ?? '0.00'),
    pagoLoja: Boolean(pedido.pagoLoja),
    pagoEntregador: Boolean(pedido.pagoEntregador),
  });
  const descontoLojistaCents = pedido.pagoLoja
    ? Math.min(valorDevolucaoCents, Math.max(0, settledDeltas.storeNetDeltaCents))
    : 0;

  if (loja && descontoLojistaCents > 0) {
    const nextStore = applySignedDeltaToReceberDevedor(
      toCents(loja.saldoReceber),
      toCents(loja.saldoDevedor),
      -descontoLojistaCents
    );
    await db
      .update(lojas)
      .set({
        saldoReceber: toMoneyString(fromCents(nextStore.nextReceberCents)),
        saldoDevedor: toMoneyString(fromCents(nextStore.nextDevedorCents)),
      })
      .where(eq(lojas.id, loja.id));
  }

  // Abate do entregador apenas o valor líquido da entrega creditado neste pedido (nunca toca na gorjeta nem na taxa de 75% de devolução física)
  let descontoEntregadorCents = 0;
  const maxDriverRefundReverseCents = pedido.pagoEntregador
    ? Math.max(0, settledDeltas.driverNetDeltaCents)
    : 0;
  const remainingAfterStoreCents = Math.max(0, valorDevolucaoCents - descontoLojistaCents);
  if (
    pedido.entregadorId &&
    maxDriverRefundReverseCents > 0 &&
    remainingAfterStoreCents > 0 &&
    pedido.devolucaoStatus !== 'DEVOLVIDO'
  ) {
    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, pedido.entregadorId))
      .limit(1);
    if (ent) {
      descontoEntregadorCents = Math.min(remainingAfterStoreCents, maxDriverRefundReverseCents);
      if (descontoEntregadorCents > 0) {
        const nextEnt = applySignedDeltaToReceberDevedor(
          toCents(ent.saldoReceber),
          toCents(ent.saldoDevedor),
          -descontoEntregadorCents
        );
        await db
          .update(entregadores)
          .set({
            saldoReceber: toMoneyString(fromCents(nextEnt.nextReceberCents)),
            saldoDevedor: toMoneyString(fromCents(nextEnt.nextDevedorCents)),
          })
          .where(eq(entregadores.id, ent.id));
      }
    }
  }

  if (formaPagamento === 'Crédito no App' && pedido.clienteId) {
    const [cli] = await db
      .select()
      .from(clientes)
      .where(eq(clientes.id, pedido.clienteId))
      .limit(1);
    if (cli) {
      const nextCred = Math.max(0, toCents(cli.saldoCreditos)) + valorDevolucaoCents;
      await db
        .update(clientes)
        .set({ saldoCreditos: toMoneyString(fromCents(nextCred)) })
        .where(eq(clientes.id, cli.id));
    }
  }

  await db
    .update(pedidos)
    .set({
      status: pedido.status === 'CANCELADO' ? 'CANCELADO' : 'DEVOLVIDO',
      devolucaoStatus: 'DEVOLVIDO',
      devolucaoResolvidaEm: new Date(),
      devolucaoValorAjuste: valorStr,
      updatedAt: new Date(),
    })
    .where(eq(pedidos.id, pedido.id));

  const mov: CaixaMovimentacao = {
    id: `cx-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`,
    tipo: 'DEVOLUCAO_CLIENTE',
    direcao: 'DEVOLUCAO',
    valor: valorStr,
    dataHora: new Date().toISOString(),
    quemFez: admNome,
    paraQuem: pedido.clienteNome || `Cliente #${pedido.clienteId ?? ''}`,
    motivo,
    formaPagamento,
    status: 'DEVOLVIDO',
    alvoId: pedido.clienteId ?? null,
    alvoTipo: 'CLIENTE',
    pedidoId: pedido.id,
    lojaId: pedido.lojaId,
    lojaNome: loja?.nome || `Loja #${pedido.lojaId}`,
    cidade: loja?.cidade || '',
    clienteNome: pedido.clienteNome || `Cliente #${pedido.clienteId ?? ''}`,
    valorClientePago: fromCents(totalPedidoCents).toFixed(2),
    descontoLojista: fromCents(descontoLojistaCents).toFixed(2),
    descontoEntregador: fromCents(descontoEntregadorCents).toFixed(2),
  };
  await appendCaixaMovimentacaoDb(mov);
  await logRegistro(
    'CAIXA_DEVOLUCAO_CLIENTE',
    `${admNome} devolveu R$ ${valorStr} ao cliente ${mov.paraQuem} (Pedido #${pedido.id}) via ${formaPagamento}. Desconto lojista: R$ ${mov.descontoLojista}${
      descontoEntregadorCents > 0 ? ` · Desconto entregador: R$ ${mov.descontoEntregador}` : ''
    }. Motivo: ${motivo}`,
    fromCents(valorDevolucaoCents),
    admNome
  );
  return { ok: true, movimentacao: mov };
}

export async function estornarDevolucaoIndevidaCaixa(input: {
  movId?: string;
  pedidoId?: number;
  admNome?: string;
  pin?: string;
}) {
  const pinOk = await verifyCaixaPinDb(input.pin);
  if (!pinOk) {
    throw new ValidationError('PIN de pagamento (4 dígitos) incorreto.');
  }
  const movId = String(input.movId ?? '').trim();
  const targetPedidoId = Number(input.pedidoId ?? 0);
  const admNome = String(input.admNome || 'ADM').trim();

  const [cfgRow] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, CAIXA_MOVIMENTACOES_CONFIG_KEY))
    .limit(1);
  const existing = parseCaixaMovimentacoes(cfgRow ? [cfgRow] : []);
  const targetMov = existing.find(
    (m) =>
      m.tipo === 'DEVOLUCAO_CLIENTE' &&
      ((movId && m.id === movId) ||
        (targetPedidoId > 0 && Number(m.pedidoId) === targetPedidoId))
  );
  if (!targetMov) {
    throw new ValidationError('Lançamento de devolução não encontrado no Caixa.');
  }

  const resolvedPedidoId = Number(targetMov.pedidoId ?? targetPedidoId ?? 0);
  const valCents = Math.max(0, toCents(targetMov.valor));
  const descLojaCents = Math.max(0, toCents(targetMov.descontoLojista));
  const descEntCents = Math.max(0, toCents(targetMov.descontoEntregador));

  const [pedido] =
    resolvedPedidoId > 0
      ? await db.select().from(pedidos).where(eq(pedidos.id, resolvedPedidoId)).limit(1)
      : [];

  if (targetMov.formaPagamento === 'Crédito no App' && valCents > 0 && (pedido?.clienteId || targetMov.alvoId)) {
    const cliId = Number(pedido?.clienteId || targetMov.alvoId);
    const [cli] = await db.select().from(clientes).where(eq(clientes.id, cliId)).limit(1);
    if (cli) {
      const nextCred = Math.max(0, toCents(cli.saldoCreditos) - valCents);
      await db
        .update(clientes)
        .set({ saldoCreditos: toMoneyString(fromCents(nextCred)) })
        .where(eq(clientes.id, cli.id));
    }
  }

  if (descLojaCents > 0 && (pedido?.lojaId || targetMov.lojaId)) {
    const lId = Number(pedido?.lojaId || targetMov.lojaId);
    const [loja] = await db.select().from(lojas).where(eq(lojas.id, lId)).limit(1);
    if (loja && toCents(loja.saldoDevedor) > 0) {
      await db
        .update(lojas)
        .set({ saldoDevedor: toMoneyString(fromCents(Math.max(0, toCents(loja.saldoDevedor) - descLojaCents))) })
        .where(eq(lojas.id, loja.id));
    }
  }

  if (descEntCents > 0 && pedido?.entregadorId) {
    const [ent] = await db.select().from(entregadores).where(eq(entregadores.id, pedido.entregadorId)).limit(1);
    if (ent && toCents(ent.saldoDevedor) > 0) {
      await db
        .update(entregadores)
        .set({ saldoDevedor: toMoneyString(fromCents(Math.max(0, toCents(ent.saldoDevedor) - descEntCents))) })
        .where(eq(entregadores.id, ent.id));
    }
  }

  if (pedido) {
    await db
      .update(pedidos)
      .set({
        status: pedido.status === 'DEVOLVIDO' && !pedido.pixConfirmado ? 'CANCELADO' : pedido.status,
        devolucaoStatus: '',
        devolucaoResolvidaEm: null,
        devolucaoValorAjuste: '0.00',
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, pedido.id));
  }

  const nextList = existing.filter((m) => m.id !== targetMov.id);
  const serialized = JSON.stringify(nextList);
  if (cfgRow) {
    await db
      .update(configuracoes)
      .set({ valor: serialized, updatedAt: new Date() })
      .where(eq(configuracoes.id, cfgRow.id));
  } else {
    await db.insert(configuracoes).values({
      chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
      valor: serialized,
    });
  }

  const valorStr = fromCents(valCents).toFixed(2);
  await logRegistro(
    'CAIXA_ESTORNO_DEVOLUCAO_INDEVIDA',
    `${admNome} removeu devolução indevida de R$ ${valorStr} (${targetMov.formaPagamento}) do Pedido #${resolvedPedidoId} (${targetMov.paraQuem}) sem pagamento confirmado pelo cliente, restaurando o saldo do Caixa.`,
    fromCents(valCents),
    admNome
  );
  return { ok: true, removedMovId: targetMov.id, valorRestaurado: valorStr };
}

export async function updateEntregadorBalancesByAdm(input: {
  id: number;
  saldoReceber: number;
  liberadoReceber: number;
  admPassword: string;
  admNome?: string;
}) {
  await verifyAdmPassword(input.admPassword);

  if (
    !Number.isFinite(input.saldoReceber) ||
    input.saldoReceber < 0 ||
    input.saldoReceber > 1_000_000
  ) {
    throw new ValidationError(
      'Valor inválido para Saldo a receber. Informe um valor entre R$ 0,00 e R$ 1.000.000,00.'
    );
  }
  if (
    !Number.isFinite(input.liberadoReceber) ||
    input.liberadoReceber < 0 ||
    input.liberadoReceber > 1_000_000
  ) {
    throw new ValidationError(
      'Valor inválido para Liberado para receber. Informe um valor entre R$ 0,00 e R$ 1.000.000,00.'
    );
  }

  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, input.id))
    .limit(1);
  if (!ent) throw new ValidationError('Entregador não encontrado.');

  const prevSaldoReceber = parseMoney(ent.saldoReceber);
  const prevLiberado = parseMoney(ent.totalPago);
  const nextSaldoReceber = Math.round(input.saldoReceber * 100) / 100;
  const nextLiberado = Math.round(input.liberadoReceber * 100) / 100;

  const [updated] = await db
    .update(entregadores)
    .set({
      saldoReceber: toMoneyString(nextSaldoReceber),
      totalPago: toMoneyString(nextLiberado),
    })
    .where(eq(entregadores.id, ent.id))
    .returning();

  await logRegistro(
    'EDICAO_SALDO_ENTREGADOR',
    `Saldo editado para ${ent.nome}: Saldo a receber R$ ${prevSaldoReceber.toFixed(2)} -> R$ ${nextSaldoReceber.toFixed(2)} | Liberado para receber R$ ${prevLiberado.toFixed(2)} -> R$ ${nextLiberado.toFixed(2)}.`,
    nextLiberado,
    input.admNome || 'ADM'
  );

  const { senhaHash: _s, codigoSemCameraHash: _c, ...safe } = updated;
  return safe;
}

export async function updateEntregadorAdmin(
  id: number,
  input: {
    nome?: string;
    telefone?: string;
    cpf?: string;
    cidade?: string;
    estado?: string;
    veiculo?: string;
    tipoVeiculo?: string;
    cnh?: string;
    crlv?: string;
    pix?: string;
    status?: 'RESERVA' | 'OFFLINE' | 'ONLINE' | 'EM_ROTA';
    saldoDevedor?: number;
    admNome?: string;
  }
) {
  const [existing] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, id))
    .limit(1);
  if (!existing) return null;

  let formattedCpf = existing.cpf;
  if (input.cpf !== undefined) {
    const digits = stripDocumentDigits(input.cpf);
    if (!isValidCpf(digits)) {
      throw new ValidationError('CPF informado para o entregador é inválido.');
    }
    formattedCpf = maskCpf(digits);
  }

  const allConfigs = await db.select().from(configuracoes);
  const rules = parseGfoodPlatformRules(allConfigs);
  const nextTipo = normalizeDriverVehicleType(
    input.tipoVeiculo || existing.tipoVeiculo
  );
  const maxKm = getVehicleMaxKm(nextTipo, rules);

  if (typeof input.cidade === 'string' && !input.cidade.trim()) {
    throw new ValidationError('A cidade do entregador é obrigatória.');
  }

  const [updated] = await db
    .update(entregadores)
    .set({
      ...(typeof input.nome === 'string' && input.nome.trim()
        ? { nome: input.nome.trim() }
        : {}),
      ...(typeof input.telefone === 'string' && input.telefone.trim()
        ? { telefone: input.telefone.trim() }
        : {}),
      cpf: formattedCpf,
      ...(typeof input.cidade === 'string' ? { cidade: input.cidade.trim() } : {}),
      ...(typeof input.estado === 'string'
        ? { estado: input.estado.trim().toUpperCase() }
        : {}),
      veiculo: getDriverVehicleDisplayLabel(nextTipo, input.veiculo),
      tipoVeiculo: nextTipo,
      distanciaMaxKm: maxKm,
      ...(typeof input.cnh === 'string' ? { cnh: input.cnh.trim() } : {}),
      ...(typeof input.crlv === 'string' ? { crlv: input.crlv.trim() } : {}),
      ...(typeof input.pix === 'string' ? { pix: input.pix.trim() } : {}),
      ...(input.status ? { status: input.status } : {}),
      ...(typeof input.saldoDevedor === 'number' && Number.isFinite(input.saldoDevedor)
        ? { saldoDevedor: toMoneyString(Math.max(0, input.saldoDevedor)) }
        : {}),
    })
    .where(eq(entregadores.id, id))
    .returning();

  await logRegistro(
    'ENTREGADOR_EDITADO',
    `Cadastro do entregador ${updated.nome} editado pelo ADM.`,
    undefined,
    input.admNome || 'ADM'
  );
  const { senhaHash: _s, codigoSemCameraHash: _c, ...safe } = updated;
  return safe;
}

export async function admFinalizarPedido(pedidoId: number, admNome = 'ADM') {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, pedidoId))
    .limit(1);
  if (!pedido) return null;

  const now = new Date();
  const alreadyTerminal =
    pedido.status === 'ENTREGUE' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO' ||
    pedido.status === 'CANCELADO';

  if (pedido.entregadorId) {
    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, pedido.entregadorId))
      .limit(1);
    if (ent) {
      const driverGain = alreadyTerminal ? 0 : parseMoney(pedido.valorEntregador);
      await db
        .update(entregadores)
        .set({
          status: ent.gpsAtivo ? 'ONLINE' : 'OFFLINE',
          ultimaAtividadeEm: now,
          ...(driverGain > 0
            ? {
                saldoReceber: sql`${entregadores.saldoReceber} + ${toMoneyString(driverGain)}::numeric`,
              }
            : {}),
        })
        .where(eq(entregadores.id, ent.id));
    }
  }

  if (!alreadyTerminal) {
    const lojaGain = parseMoney(pedido.valorLoja);
    if (lojaGain > 0) {
      await db
        .update(lojas)
        .set({
          saldoReceber: sql`${lojas.saldoReceber} + ${toMoneyString(lojaGain)}::numeric`,
        })
        .where(eq(lojas.id, pedido.lojaId));
    }
  }

  const [updated] = await db
    .update(pedidos)
    .set({
      status: 'ENTREGUE',
      updatedAt: now,
    })
    .where(eq(pedidos.id, pedidoId))
    .returning();

  await logRegistro(
    'PEDIDO_FINALIZADO_ADM',
    `Pedido #${pedidoId} finalizado manualmente pelo ADM para liberar o entregador.`,
    parseMoney(pedido.valorTotal),
    admNome
  );
  return updated;
}

export async function toggleClienteBloqueado(
  id: number,
  bloqueado: boolean,
  admNome = 'ADM'
) {
  const [updated] = await db
    .update(clientes)
    .set({ bloqueado })
    .where(eq(clientes.id, id))
    .returning();
  if (!updated) return null;
  await logRegistro(
    'CLIENTE_BLOQUEIO',
    `Cliente ${updated.nome} ${bloqueado ? 'BLOQUEADO' : 'DESBLOQUEADO'} pelo ADM.`,
    undefined,
    admNome
  );
  const { senhaHash: _s, ...safe } = updated;
  return safe;
}

export async function updateColaboradorAdmin(
  id: number,
  input: {
    ativo?: boolean;
    permissoes?: string[];
    nome?: string;
    cargo?: string;
    email?: string;
    telefone?: string;
    cpf?: string;
    endereco?: string;
    username?: string;
    password?: string;
    admNome?: string;
  }
) {
  const [existing] = await db
    .select()
    .from(colaboradores)
    .where(eq(colaboradores.id, id))
    .limit(1);
  if (!existing) return null;

  const permissoes = Array.isArray(input.permissoes)
    ? input.permissoes
        .map((p) => String(p).trim())
        .filter((p) => Boolean(p) && (existing.isAdmin || p !== 'Configurações'))
    : existing.permissoes ?? [];

  const updateFields: Record<string, unknown> = {
    permissoes,
    ...(input.ativo !== undefined ? { ativo: Boolean(input.ativo) } : {}),
    ...(typeof input.nome === 'string' && input.nome.trim()
      ? { nome: input.nome.trim() }
      : {}),
    ...(typeof input.cargo === 'string' && input.cargo.trim()
      ? { cargo: input.cargo.trim() }
      : {}),
    ...(typeof input.email === 'string' && isValidEmail(input.email)
      ? { email: input.email.trim().toLowerCase() }
      : {}),
    ...(typeof input.telefone === 'string' ? { telefone: input.telefone.trim() } : {}),
    ...(typeof input.endereco === 'string' ? { endereco: input.endereco.trim() } : {}),
    ...(typeof input.username === 'string' && input.username.trim()
      ? { username: input.username.trim().toLowerCase() }
      : {}),
    ...(typeof input.cpf === 'string' && input.cpf.trim()
      ? { cpf: maskCpf(stripDocumentDigits(input.cpf)) }
      : {}),
  };

  if (typeof input.password === 'string' && input.password.trim().length >= 4) {
    updateFields.senhaHash = hashPasswordScrypt(input.password.trim());
    updateFields.senhaNumeric6Changed = false;
  }

  const [updated] = await db
    .update(colaboradores)
    .set(updateFields)
    .where(eq(colaboradores.id, id))
    .returning();

  await logRegistro(
    'COLABORADOR_EDITADO',
    `Colaborador ${updated.nome} atualizado (${
      updated.ativo ? 'Ativo' : 'Desativado'
    }).`,
    undefined,
    input.admNome || 'ADM'
  );
  const { senhaHash: _s, ...safe } = updated;
  return safe;
}

const GIFT_CARD_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const GIFT_CARD_DIGITS = '23456789';
const GIFT_CARD_ALPHANUM = `${GIFT_CARD_LETTERS}${GIFT_CARD_DIGITS}`;

function generateUnique9CharGiftCode(existingCodes: Set<string>): string {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const bytes = crypto.randomBytes(6);
    const chars: string[] = [];
    for (let i = 0; i < 6; i += 1) {
      chars.push(GIFT_CARD_ALPHANUM[bytes[i] % GIFT_CARD_ALPHANUM.length]);
    }
    // Garante mistura de letras e números nos 6 dígitos após "BTM" (total 9 caracteres)
    const hasLetter = chars.some((ch) => GIFT_CARD_LETTERS.includes(ch));
    const hasDigit = chars.some((ch) => GIFT_CARD_DIGITS.includes(ch));
    if (!hasLetter) {
      chars[0] = GIFT_CARD_LETTERS[bytes[0] % GIFT_CARD_LETTERS.length];
    }
    if (!hasDigit) {
      chars[5] = GIFT_CARD_DIGITS[bytes[5] % GIFT_CARD_DIGITS.length];
    }
    const candidate = `BTM${chars.join('')}`;
    if (!existingCodes.has(candidate)) {
      return candidate;
    }
  }
  throw new Error('Não foi possível gerar um código único de Cartão Presente.');
}

async function loadJsonConfigArray<T>(
  txOrDb: typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0],
  chave: string
): Promise<T[]> {
  const [row] = await txOrDb
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, chave))
    .limit(1);
  if (!row?.valor) return [];
  try {
    const parsed = JSON.parse(row.valor);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

async function saveJsonConfigArray<T>(
  txOrDb: typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0],
  chave: string,
  _descricao: string,
  items: T[]
): Promise<void> {
  const serialized = JSON.stringify(items);
  const [existing] = await txOrDb
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, chave))
    .limit(1);
  if (existing) {
    await txOrDb
      .update(configuracoes)
      .set({ valor: serialized, updatedAt: new Date() })
      .where(eq(configuracoes.chave, chave));
  } else {
    await txOrDb.insert(configuracoes).values({
      chave,
      valor: serialized,
    });
  }
}

export async function listGiftCardsBtm(): Promise<GiftCardBtm[]> {
  return loadJsonConfigArray<GiftCardBtm>(db, GIFT_CARDS_CONFIG_KEY);
}

export async function generateGiftCardsBtm(input: {
  valor: number;
  quantidade: number;
  criadoPor?: string;
}): Promise<{ created: GiftCardBtm[]; all: GiftCardBtm[] }> {
  const valor = Math.round(Number(input.valor) * 100) / 100;
  const quantidade = Math.floor(Number(input.quantidade) || 1);
  if (!Number.isFinite(valor) || valor < 1 || valor > 5000) {
    throw new ValidationError('Informe um valor válido entre R$ 1,00 e R$ 5.000,00.');
  }
  if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 50) {
    throw new ValidationError('Quantidade inválida (escolha entre 1 e 50 códigos).');
  }

  const criadoPor = (input.criadoPor || 'ADM').trim() || 'ADM';
  const nowIso = new Date().toISOString();

  const result = await db.transaction(async (tx) => {
    const existing = await loadJsonConfigArray<GiftCardBtm>(
      tx,
      GIFT_CARDS_CONFIG_KEY
    );
    const codeSet = new Set(existing.map((c) => c.codigo.toUpperCase()));
    const created: GiftCardBtm[] = [];

    for (let i = 0; i < quantidade; i += 1) {
      const codigo = generateUnique9CharGiftCode(codeSet);
      codeSet.add(codigo);
      created.push({
        id: `gc_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
        codigo,
        valor,
        ativo: true,
        usado: false,
        usadoPorClienteId: null,
        usadoPorNome: null,
        usadoEm: null,
        criadoEm: nowIso,
        criadoPor,
      });
    }

    const all = [...created, ...existing];
    await saveJsonConfigArray(
      tx,
      GIFT_CARDS_CONFIG_KEY,
      'Cartões Presente BTMFood (códigos de 9 dígitos)',
      all
    );
    return { created, all };
  });

  await logRegistro(
    'CARTAO_PRESENTE_GERADO',
    `${quantidade} Cartão(ões) Presente BTM de R$ ${valor.toFixed(2)} gerado(s) por ${criadoPor}: ${result.created
      .map((c) => c.codigo)
      .join(', ')}.`,
    valor * quantidade,
    criadoPor
  );

  return result;
}

export async function toggleGiftCardBtm(input: {
  id: string;
  ativo: boolean;
  admNome?: string;
}): Promise<GiftCardBtm> {
  const cardId = String(input.id || '').trim();
  if (!cardId) {
    throw new ValidationError('ID do cartão presente inválido.');
  }
  const admNome = (input.admNome || 'ADM').trim() || 'ADM';

  const updatedCard = await db.transaction(async (tx) => {
    const existing = await loadJsonConfigArray<GiftCardBtm>(
      tx,
      GIFT_CARDS_CONFIG_KEY
    );
    const idx = existing.findIndex((c) => c.id === cardId);
    if (idx === -1) {
      throw new ValidationError('Cartão presente não encontrado.');
    }
    const target = existing[idx];
    if (target.usado) {
      throw new ValidationError('Esse código já foi usado e não pode ser alterado.');
    }
    const nextCard: GiftCardBtm = { ...target, ativo: Boolean(input.ativo) };
    const nextList = [...existing];
    nextList[idx] = nextCard;
    await saveJsonConfigArray(
      tx,
      GIFT_CARDS_CONFIG_KEY,
      'Cartões Presente BTMFood (códigos de 9 dígitos)',
      nextList
    );
    return nextCard;
  });

  await logRegistro(
    'CARTAO_PRESENTE_STATUS',
    `Cartão Presente ${updatedCard.codigo} (R$ ${updatedCard.valor.toFixed(2)}) ${
      updatedCard.ativo ? 'ATIVADO' : 'DESATIVADO'
    } pelo ADM.`,
    undefined,
    admNome
  );
  return updatedCard;
}

export async function redeemGiftCardBtm(input: {
  codigo: string;
  clienteId: number;
}): Promise<{
  codigo: string;
  valor: number;
  novoSaldo: string;
}> {
  const normalizedCode = String(input.codigo || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (normalizedCode.length !== 9) {
    throw new ValidationError('Código inválido');
  }
  if (!Number.isInteger(input.clienteId) || input.clienteId <= 0) {
    throw new ValidationError('Cliente inválido para resgatar código.');
  }

  const nowIso = new Date().toISOString();

  const res = await db.transaction(async (tx) => {
    const [cli] = await tx
      .select()
      .from(clientes)
      .where(eq(clientes.id, input.clienteId))
      .limit(1);
    if (!cli) {
      throw new ValidationError('Cliente não encontrado.');
    }

    const cards = await loadJsonConfigArray<GiftCardBtm>(
      tx,
      GIFT_CARDS_CONFIG_KEY
    );
    const idx = cards.findIndex(
      (c) => c.codigo.trim().toUpperCase() === normalizedCode
    );
    if (idx === -1) {
      throw new ValidationError('Código inválido');
    }

    const card = cards[idx];
    if (card.usado) {
      throw new ValidationError('Esse código já foi usado');
    }
    if (!card.ativo) {
      throw new ValidationError('Código inválido');
    }

    const valorCents = toCents(card.valor);
    if (valorCents <= 0) {
      throw new ValidationError('Código inválido');
    }

    const nextCards = [...cards];
    nextCards[idx] = {
      ...card,
      usado: true,
      usadoPorClienteId: cli.id,
      usadoPorNome: cli.nome,
      usadoEm: nowIso,
    };

    await saveJsonConfigArray(
      tx,
      GIFT_CARDS_CONFIG_KEY,
      'Cartões Presente BTMFood (códigos de 9 dígitos)',
      nextCards
    );

    const saldoAtualCents = Math.max(0, toCents(cli.saldoCreditos));
    const novoSaldoStr = toMoneyString(fromCents(saldoAtualCents + valorCents));

    await tx
      .update(clientes)
      .set({ saldoCreditos: novoSaldoStr })
      .where(eq(clientes.id, cli.id));

    return {
      codigo: card.codigo,
      valor: fromCents(valorCents),
      novoSaldo: novoSaldoStr,
      clienteNome: cli.nome,
    };
  });

  await logRegistro(
    'CARTAO_PRESENTE_RESGATE',
    `Cliente ${res.clienteNome} resgatou Cartão Presente ${res.codigo} (+R$ ${res.valor.toFixed(2)}). Novo saldo: R$ ${res.novoSaldo}.`,
    res.valor,
    res.clienteNome
  );

  return {
    codigo: res.codigo,
    valor: res.valor,
    novoSaldo: res.novoSaldo,
  };
}

const MP_MODE_CONFIG_KEY = 'mp_mode';
const MP_TEST_TOKEN_CONFIG_KEY = 'mp_access_token_test_enc';
const MP_PROD_TOKEN_CONFIG_KEY = 'mp_access_token_prod_enc';
const MP_TEST_PUBLIC_KEY_CONFIG_KEY = 'mp_public_key_test';
const MP_PROD_PUBLIC_KEY_CONFIG_KEY = 'mp_public_key_prod';

async function getConfigScalar(chave: string): Promise<string | null> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, chave))
    .limit(1);
  return row?.valor ?? null;
}

async function upsertConfigScalar(chave: string, valor: string): Promise<void> {
  const [existing] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, chave))
    .limit(1);
  if (existing) {
    await db
      .update(configuracoes)
      .set({ valor, updatedAt: new Date() })
      .where(eq(configuracoes.chave, chave));
  } else {
    await db.insert(configuracoes).values({ chave, valor });
  }
}

export async function getMercadoPagoRuntimeConfig(): Promise<{
  mode: MercadoPagoMode;
  rawTestToken: string;
  rawProdToken: string;
  testToken: string;
  prodToken: string;
  testTokenValid: boolean;
  prodTokenValid: boolean;
  testTokenError: string;
  prodTokenError: string;
  tokensDuplicated: boolean;
  rawTestPublicKey: string;
  rawProdPublicKey: string;
  testPublicKey: string;
  prodPublicKey: string;
  testPublicKeyValid: boolean;
  prodPublicKeyValid: boolean;
  testPublicKeyError: string;
  prodPublicKeyError: string;
  publicKeysDuplicated: boolean;
  activeToken: string;
  activePublicKey: string;
}> {
  const [rawMode, encTest, encProd, dbPubTest, dbPubProd] = await Promise.all([
    getConfigScalar(MP_MODE_CONFIG_KEY),
    getConfigScalar(MP_TEST_TOKEN_CONFIG_KEY),
    getConfigScalar(MP_PROD_TOKEN_CONFIG_KEY),
    getConfigScalar(MP_TEST_PUBLIC_KEY_CONFIG_KEY),
    getConfigScalar(MP_PROD_PUBLIC_KEY_CONFIG_KEY),
  ]);

  const envMode = String(process.env.MERCADOPAGO_MODE ?? '').trim().toUpperCase();
  const modeNorm = String(rawMode || envMode || 'TESTE').trim().toUpperCase();
  const mode: MercadoPagoMode = modeNorm === 'REAL' ? 'REAL' : 'TESTE';

  const dbTest = encTest ? (decryptAdmSecret(encTest) ?? '').trim() : '';
  const dbProd = encProd ? (decryptAdmSecret(encProd) ?? '').trim() : '';

  const envTestToken = String(process.env.MERCADOPAGO_ACCESS_TOKEN_TEST ?? '').trim();
  const envProdToken = String(process.env.MERCADOPAGO_ACCESS_TOKEN_PROD ?? '').trim();
  const envTestPubKey = String(process.env.MERCADOPAGO_PUBLIC_KEY_TEST ?? '').trim();
  const envProdPubKey = String(process.env.MERCADOPAGO_PUBLIC_KEY_PROD ?? '').trim();

  // Se o registro já existe no banco (inclusive '' após clicar em Limpar), respeita o banco e não ressuscita variável de ambiente.
  // Só usa variável de ambiente se nunca foi salvo no banco E tiver o prefixo correto do respectivo ambiente.
  const rawTestToken =
    encTest !== null ? dbTest : isMercadoPagoTestToken(envTestToken) ? envTestToken : '';
  const rawProdToken =
    encProd !== null ? dbProd : isMercadoPagoProdToken(envProdToken) ? envProdToken : '';

  const rawTestPublicKey =
    dbPubTest !== null
      ? dbPubTest.trim()
      : isMercadoPagoTestToken(envTestPubKey)
      ? envTestPubKey
      : '';
  const rawProdPublicKey =
    dbPubProd !== null
      ? dbPubProd.trim()
      : isMercadoPagoProdToken(envProdPubKey)
      ? envProdPubKey
      : '';

  const tokensDuplicated = Boolean(rawTestToken && rawProdToken && rawTestToken === rawProdToken);
  const publicKeysDuplicated = Boolean(
    rawTestPublicKey && rawProdPublicKey && rawTestPublicKey === rawProdPublicKey
  );

  const testPrefixErr = rawTestToken ? validateMercadoPagoTokenInput('TESTE', rawTestToken) : null;
  const prodPrefixErr = rawProdToken ? validateMercadoPagoTokenInput('REAL', rawProdToken) : null;
  const testPubErr = rawTestPublicKey
    ? validateMercadoPagoPublicKeyInput('TESTE', rawTestPublicKey)
    : null;
  const prodPubErr = rawProdPublicKey
    ? validateMercadoPagoPublicKeyInput('REAL', rawProdPublicKey)
    : null;

  const testTokenValid =
    Boolean(rawTestToken) &&
    isMercadoPagoTestToken(rawTestToken) &&
    !testPrefixErr &&
    !tokensDuplicated;
  const prodTokenValid =
    Boolean(rawProdToken) &&
    isMercadoPagoProdToken(rawProdToken) &&
    !prodPrefixErr &&
    !tokensDuplicated;
  const testPublicKeyValid =
    Boolean(rawTestPublicKey) &&
    isMercadoPagoTestToken(rawTestPublicKey) &&
    !testPubErr &&
    !publicKeysDuplicated;
  const prodPublicKeyValid =
    Boolean(rawProdPublicKey) &&
    isMercadoPagoProdToken(rawProdPublicKey) &&
    !prodPubErr &&
    !publicKeysDuplicated;

  const testTokenError = tokensDuplicated
    ? testPrefixErr || 'O mesmo token está salvo nos dois campos. Limpe ou cole um Access Token distinto para TESTE.'
    : testPrefixErr || '';
  const prodTokenError = tokensDuplicated
    ? prodPrefixErr || 'O mesmo token está salvo nos dois campos. Limpe ou cole um Access Token distinto para PRODUÇÃO.'
    : prodPrefixErr || '';
  const testPublicKeyError = publicKeysDuplicated
    ? testPubErr || 'A mesma Public Key está salva nos dois campos. Use credenciais distintas para TESTE e PRODUÇÃO.'
    : testPubErr || '';
  const prodPublicKeyError = publicKeysDuplicated
    ? prodPubErr || 'A mesma Public Key está salva nos dois campos. Use credenciais distintas para TESTE e PRODUÇÃO.'
    : prodPubErr || '';

  // Isolamento estrito: quem decide qual credencial usar é o modo selecionado (TESTE ou REAL)
  const testToken = testTokenValid ? rawTestToken : '';
  const prodToken = prodTokenValid ? rawProdToken : '';
  const testPublicKey = testPublicKeyValid ? rawTestPublicKey : '';
  const prodPublicKey = prodPublicKeyValid ? rawProdPublicKey : '';
  const activeToken = mode === 'REAL' ? prodToken : testToken;
  const activePublicKey = mode === 'REAL' ? prodPublicKey : testPublicKey;

  return {
    mode,
    rawTestToken,
    rawProdToken,
    testToken,
    prodToken,
    testTokenValid,
    prodTokenValid,
    testTokenError,
    prodTokenError,
    tokensDuplicated,
    rawTestPublicKey,
    rawProdPublicKey,
    testPublicKey,
    prodPublicKey,
    testPublicKeyValid,
    prodPublicKeyValid,
    testPublicKeyError,
    prodPublicKeyError,
    publicKeysDuplicated,
    activeToken,
    activePublicKey,
  };
}

let lastCardPaymentDiagnostic: MercadoPagoCardPaymentDiagnostic | null = null;

export async function getMercadoPagoPublicConfig(): Promise<MercadoPagoPublicConfig> {
  const cfg = await getMercadoPagoRuntimeConfig();
  const slot: 'TESTE' | 'PRODUÇÃO' = cfg.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE';
  return {
    mode: cfg.mode,
    publicKey: cfg.activePublicKey,
    publicKeySlot: slot,
    publicKeyMasked: maskMercadoPagoToken(cfg.activePublicKey),
    pixReady: Boolean(cfg.activeToken),
    cardReady: Boolean(cfg.activeToken && cfg.activePublicKey),
  };
}

export async function getMercadoPagoConfigSummary(
  webhookUrl = ''
): Promise<MercadoPagoConfigSummary> {
  const cfg = await getMercadoPagoRuntimeConfig();
  const isProdMode = cfg.mode === 'REAL';
  const activeTokenSlot: 'TESTE' | 'PRODUÇÃO' = isProdMode ? 'PRODUÇÃO' : 'TESTE';
  const activeTokenDbKey: 'mp_access_token_test_enc' | 'mp_access_token_prod_enc' = isProdMode
    ? MP_PROD_TOKEN_CONFIG_KEY
    : MP_TEST_TOKEN_CONFIG_KEY;
  const activePublicKeySlot: 'TESTE' | 'PRODUÇÃO' = isProdMode ? 'PRODUÇÃO' : 'TESTE';
  const activePublicKeyDbKey: 'mp_public_key_test' | 'mp_public_key_prod' = isProdMode
    ? MP_PROD_PUBLIC_KEY_CONFIG_KEY
    : MP_TEST_PUBLIC_KEY_CONFIG_KEY;

  let activeTokenAccountType: 'CONTA_TESTE' | 'CONTA_REAL' | 'DESCONHECIDO' = 'DESCONHECIDO';
  let activeTokenUserIdMasked: string | undefined;
  if (cfg.activeToken) {
    const profile = await getMercadoPagoCollectorProfile(cfg.activeToken).catch(() => null);
    if (profile) {
      activeTokenAccountType = profile.isTestUser ? 'CONTA_TESTE' : 'CONTA_REAL';
      if (profile.userId && profile.userId.length >= 4) {
        activeTokenUserIdMasked = `••••${profile.userId.slice(-4)}`;
      }
    }
  }

  return {
    mode: cfg.mode,
    hasTestToken: Boolean(cfg.rawTestToken),
    testTokenMasked: maskMercadoPagoToken(cfg.rawTestToken),
    testTokenValid: cfg.testTokenValid,
    testTokenError: cfg.testTokenError || undefined,
    hasProdToken: Boolean(cfg.rawProdToken),
    prodTokenMasked: maskMercadoPagoToken(cfg.rawProdToken),
    prodTokenValid: cfg.prodTokenValid,
    prodTokenError: cfg.prodTokenError || undefined,
    tokensDuplicated: cfg.tokensDuplicated,
    hasTestPublicKey: Boolean(cfg.rawTestPublicKey),
    testPublicKeyMasked: maskMercadoPagoToken(cfg.rawTestPublicKey),
    testPublicKeyValid: cfg.testPublicKeyValid,
    testPublicKeyError: cfg.testPublicKeyError || undefined,
    hasProdPublicKey: Boolean(cfg.rawProdPublicKey),
    prodPublicKeyMasked: maskMercadoPagoToken(cfg.rawProdPublicKey),
    prodPublicKeyValid: cfg.prodPublicKeyValid,
    prodPublicKeyError: cfg.prodPublicKeyError || undefined,
    publicKeysDuplicated: cfg.publicKeysDuplicated,
    activeTokenReady: Boolean(cfg.activeToken),
    activeTokenMasked: maskMercadoPagoToken(cfg.activeToken),
    activeTokenSlot,
    activeTokenDbKey,
    activeTokenAccountType,
    activeTokenUserIdMasked,
    activePublicKeyReady: Boolean(cfg.activePublicKey),
    activePublicKeyMasked: maskMercadoPagoToken(cfg.activePublicKey),
    activePublicKeySlot,
    activePublicKeyDbKey,
    activeEnvironmentLabel: isProdMode ? 'PRODUÇÃO' : 'TESTE',
    webhookUrl,
    lastCardPaymentDiagnostic,
  };
}

export async function saveMercadoPagoConfig(input: {
  mode?: MercadoPagoMode;
  testToken?: string;
  prodToken?: string;
  clearTestToken?: boolean;
  clearProdToken?: boolean;
  testPublicKey?: string;
  prodPublicKey?: string;
  clearTestPublicKey?: boolean;
  clearProdPublicKey?: boolean;
  admNome?: string;
  webhookUrl?: string;
}): Promise<MercadoPagoConfigSummary> {
  const admNome = (input.admNome || 'ADM').trim() || 'ADM';

  const currentCfg = await getMercadoPagoRuntimeConfig();
  const incomingTest = typeof input.testToken === 'string' ? input.testToken.trim() : '';
  const incomingProd = typeof input.prodToken === 'string' ? input.prodToken.trim() : '';
  const incomingPubTest = typeof input.testPublicKey === 'string' ? input.testPublicKey.trim() : '';
  const incomingPubProd = typeof input.prodPublicKey === 'string' ? input.prodPublicKey.trim() : '';

  if (!input.clearTestToken && incomingTest) {
    const err = validateMercadoPagoTokenInput('TESTE', incomingTest);
    if (err) throw new ValidationError(err);
  }
  if (!input.clearProdToken && incomingProd) {
    const err = validateMercadoPagoTokenInput('REAL', incomingProd);
    if (err) throw new ValidationError(err);
  }
  if (!input.clearTestPublicKey && incomingPubTest) {
    const err = validateMercadoPagoPublicKeyInput('TESTE', incomingPubTest);
    if (err) throw new ValidationError(err);
  }
  if (!input.clearProdPublicKey && incomingPubProd) {
    const err = validateMercadoPagoPublicKeyInput('REAL', incomingPubProd);
    if (err) throw new ValidationError(err);
  }

  const nextTestToken = input.clearTestToken ? '' : incomingTest || currentCfg.rawTestToken;
  const nextProdToken = input.clearProdToken ? '' : incomingProd || currentCfg.rawProdToken;
  const nextPubTest = input.clearTestPublicKey ? '' : incomingPubTest || currentCfg.rawTestPublicKey;
  const nextPubProd = input.clearProdPublicKey ? '' : incomingPubProd || currentCfg.rawProdPublicKey;

  const isUpdatingTokens =
    Boolean(incomingTest) ||
    Boolean(incomingProd) ||
    Boolean(input.clearTestToken) ||
    Boolean(input.clearProdToken);
  const isUpdatingPubKeys =
    Boolean(incomingPubTest) ||
    Boolean(incomingPubProd) ||
    Boolean(input.clearTestPublicKey) ||
    Boolean(input.clearProdPublicKey);

  if (incomingTest && incomingProd && incomingTest === incomingProd) {
    throw new ValidationError(
      'Não é permitido salvar o mesmo Access Token nos campos de TESTE e PRODUÇÃO.'
    );
  }
  if (isUpdatingTokens && nextTestToken && nextProdToken && nextTestToken === nextProdToken) {
    throw new ValidationError(
      'Não é permitido salvar o mesmo Access Token nos campos de TESTE e PRODUÇÃO. Limpe ou substitua o campo duplicado.'
    );
  }
  if (incomingPubTest && incomingPubProd && incomingPubTest === incomingPubProd) {
    throw new ValidationError(
      'Não é permitido salvar a mesma Public Key nos campos de TESTE e PRODUÇÃO.'
    );
  }
  if (isUpdatingPubKeys && nextPubTest && nextPubProd && nextPubTest === nextPubProd) {
    throw new ValidationError(
      'Não é permitido salvar a mesma Public Key nos campos de TESTE e PRODUÇÃO. Limpe ou substitua o campo duplicado.'
    );
  }

  if (input.mode === 'TESTE' || input.mode === 'REAL') {
    await upsertConfigScalar(MP_MODE_CONFIG_KEY, input.mode);
  }
  if (input.clearTestToken) {
    await upsertConfigScalar(MP_TEST_TOKEN_CONFIG_KEY, '');
  } else if (incomingTest) {
    await upsertConfigScalar(MP_TEST_TOKEN_CONFIG_KEY, encryptAdmSecret(incomingTest));
  }
  if (input.clearProdToken) {
    await upsertConfigScalar(MP_PROD_TOKEN_CONFIG_KEY, '');
  } else if (incomingProd) {
    await upsertConfigScalar(MP_PROD_TOKEN_CONFIG_KEY, encryptAdmSecret(incomingProd));
  }
  if (input.clearTestPublicKey) {
    await upsertConfigScalar(MP_TEST_PUBLIC_KEY_CONFIG_KEY, '');
  } else if (incomingPubTest) {
    await upsertConfigScalar(MP_TEST_PUBLIC_KEY_CONFIG_KEY, incomingPubTest);
  }
  if (input.clearProdPublicKey) {
    await upsertConfigScalar(MP_PROD_PUBLIC_KEY_CONFIG_KEY, '');
  } else if (incomingPubProd) {
    await upsertConfigScalar(MP_PROD_PUBLIC_KEY_CONFIG_KEY, incomingPubProd);
  }

  const summary = await getMercadoPagoConfigSummary(input.webhookUrl || '');

  await logRegistro(
    'MERCADO_PAGO_CONFIG',
    `Configuração Mercado Pago atualizada por ${admNome}: Modo=${summary.mode} (Ativo agora: ${
      summary.activeEnvironmentLabel
    }), Token Teste=${
      summary.testTokenValid ? 'VALIDO' : summary.hasTestToken ? 'INVALIDO' : 'VAZIO'
    }, Token Produção=${
      summary.prodTokenValid ? 'VALIDO' : summary.hasProdToken ? 'INVALIDO' : 'VAZIO'
    }, PublicKey Teste=${summary.testPublicKeyValid ? 'VALIDA' : 'PENDENTE'}, PublicKey Produção=${
      summary.prodPublicKeyValid ? 'VALIDA' : 'PENDENTE'
    }.`,
    undefined,
    admNome
  );

  return summary;
}

async function resolveActiveMercadoPagoCredentials(): Promise<{
  mode: MercadoPagoMode;
  activeToken: string;
  activePublicKey: string;
}> {
  const cfg = await getMercadoPagoRuntimeConfig();
  const isProdMode = cfg.mode === 'REAL';
  if (!cfg.activeToken) {
    const specificError = isProdMode ? cfg.prodTokenError : cfg.testTokenError;
    if (specificError) {
      throw new ValidationError(specificError);
    }
    throw new ValidationError(
      isProdMode
        ? 'Configure um Access Token de PRODUÇÃO válido em ADM > Configurações > Mercado Pago.'
        : 'Configure um Access Token de TESTE válido em ADM > Configurações > Mercado Pago.'
    );
  }
  return {
    mode: cfg.mode,
    activeToken: cfg.activeToken,
    activePublicKey: cfg.activePublicKey,
  };
}

export async function createAdmMercadoPagoTestPix(input: {
  valor?: number;
  admNome?: string;
  notificationUrl?: string;
}): Promise<MercadoPagoTestPixResult> {
  const mpCreds = await resolveActiveMercadoPagoCredentials();
  const isProdMode = mpCreds.mode === 'REAL';
  const activeToken = mpCreds.activeToken;

  const rawValor = input.valor === undefined ? 1 : Number(input.valor);
  const amount = Math.round(rawValor * 100) / 100;
  if (!Number.isFinite(amount) || amount < 1 || amount > 500) {
    throw new ValidationError('Informe um valor de teste entre R$ 1,00 e R$ 500,00.');
  }

  const externalRef = `adm_test_pix_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`;

  let mpResult;
  try {
    // Usa estritamente o token salvo no slot do modo ativo agora (REAL ou TESTE)
    mpResult = await createMercadoPagoPixPayment({
      accessToken: activeToken,
      amount,
      description: isProdMode
        ? 'Teste PIX BTMFood (Modo Real Produção)'
        : 'Teste PIX BTMFood (Modo Teste Sandbox)',
      externalReference: externalRef,
      payerEmail: isProdMode
        ? 'pagador.teste@btmfood.com.br'
        : 'test_user_btmfood@testuser.com',
      payerFirstName: 'Teste',
      payerLastName: 'BTMFood',
      notificationUrl: input.notificationUrl,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Erro ao gerar PIX no Mercado Pago.'
    );
  }

  await logRegistro(
    'MERCADO_PAGO_TEST_PIX',
    `PIX de teste gerado em ${isProdMode ? 'MODO REAL (PRODUÇÃO)' : 'MODO TESTE'} por ${(input.admNome || 'ADM').trim()} — Valor R$ ${amount.toFixed(
      2
    )} (MP #${mpResult.mpPaymentId}, status=${mpResult.status}).`,
    amount,
    input.admNome || 'ADM'
  );

  return {
    mpPaymentId: mpResult.mpPaymentId,
    status: mpResult.status,
    statusDetail: mpResult.statusDetail,
    approved: mpResult.status === 'approved',
    dateApproved: null,
    amount,
    qrCode: mpResult.qrCode,
    qrCodeBase64: mpResult.qrCodeBase64,
    ticketUrl: mpResult.ticketUrl,
    receiverName: mpResult.receiverName,
    dateOfExpiration: mpResult.dateOfExpiration,
    mode: mpCreds.mode,
    tokenMasked: maskMercadoPagoToken(activeToken),
  };
}

export async function checkAdmMercadoPagoTestPixStatus(
  mpPaymentId: string
): Promise<{
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  approved: boolean;
  amount: number;
  dateApproved: string | null;
  mode: MercadoPagoMode;
}> {
  const cleanId = String(mpPaymentId ?? '').trim();
  if (!isValidMercadoPagoPaymentId(cleanId)) {
    throw new ValidationError('ID de pagamento do Mercado Pago inválido.');
  }
  const mpCreds = await resolveActiveMercadoPagoCredentials();
  const statusRes = await getMercadoPagoPayment({
    accessToken: mpCreds.activeToken,
    mpPaymentId: cleanId,
  });
  return {
    mpPaymentId: statusRes.mpPaymentId,
    status: statusRes.status,
    statusDetail: statusRes.statusDetail,
    approved: statusRes.status === 'approved',
    amount: statusRes.transactionAmount,
    dateApproved: statusRes.dateApproved,
    mode: mpCreds.mode,
  };
}

export async function createDirectMercadoPagoPixForClient(input: {
  amount: number;
  description: string;
  externalReference: string;
  payerEmail: string;
  payerFirstName?: string;
  payerLastName?: string;
  payerCpf?: string;
  notificationUrl?: string;
}): Promise<{
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  qrCode: string;
  qrCodeBase64: string;
  ticketUrl: string;
  receiverName: string;
  dateOfExpiration: string | null;
  mode: MercadoPagoMode;
}> {
  const mpCreds = await resolveActiveMercadoPagoCredentials();
  const amount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(amount) || amount < 0.01 || amount > 50000) {
    throw new ValidationError('Valor inválido para pagamento PIX no Mercado Pago.');
  }
  const externalRef = String(input.externalReference ?? '').trim().slice(0, 120);
  if (!externalRef) {
    throw new ValidationError('Referência externa do pagamento PIX ausente.');
  }
  const rawEmail = String(input.payerEmail ?? '').trim().toLowerCase();
  const safeEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)
      ? rawEmail
      : mpCreds.mode === 'REAL'
      ? 'cliente.pix@btmfood.com.br'
      : 'test_user_btmfood@testuser.com';

  let mpResult;
  try {
    mpResult = await createMercadoPagoPixPayment({
      accessToken: mpCreds.activeToken,
      amount,
      description: String(input.description ?? 'Pagamento PIX BTMFood').trim().slice(0, 120),
      externalReference: externalRef,
      payerEmail: safeEmail,
      payerFirstName: input.payerFirstName,
      payerLastName: input.payerLastName,
      payerCpf: input.payerCpf,
      notificationUrl: input.notificationUrl,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Erro ao gerar PIX no Mercado Pago.'
    );
  }

  return {
    mpPaymentId: mpResult.mpPaymentId,
    status: mpResult.status,
    statusDetail: mpResult.statusDetail,
    qrCode: mpResult.qrCode,
    qrCodeBase64: mpResult.qrCodeBase64,
    ticketUrl: mpResult.ticketUrl,
    receiverName: mpResult.receiverName,
    dateOfExpiration: mpResult.dateOfExpiration,
    mode: mpCreds.mode,
  };
}

const MP_CUSTOMER_CARDS_CONFIG_KEY = 'mp_customer_cards_v1';

interface CustomerMpCardsRecord {
  email: string;
  mode: MercadoPagoMode;
  mpCustomerId: string;
  cards: SavedMercadoPagoCard[];
  updatedAt: string;
}

async function loadAllCustomerMpCardRecords(): Promise<CustomerMpCardsRecord[]> {
  return await loadJsonConfigArray<CustomerMpCardsRecord>(db, MP_CUSTOMER_CARDS_CONFIG_KEY);
}

async function saveAllCustomerMpCardRecords(records: CustomerMpCardsRecord[]): Promise<void> {
  await saveJsonConfigArray(
    db,
    MP_CUSTOMER_CARDS_CONFIG_KEY,
    'Cartões salvos vinculados ao customer no Mercado Pago (somente ID, bandeira e últimos 4 dígitos)',
    records.slice(0, 1000)
  );
}

async function resolveVerifiedCustomerCardForCaller(input: {
  callerEmail: string;
  mode: MercadoPagoMode;
  savedCardId: string;
}): Promise<{ mpCustomerId: string; card: SavedMercadoPagoCard } | null> {
  const emailNorm = String(input.callerEmail ?? '').trim().toLowerCase();
  const cardIdClean = String(input.savedCardId ?? '').trim();
  if (!emailNorm || !cardIdClean) return null;
  const all = await loadAllCustomerMpCardRecords();
  const rec = all.find((r) => r.email === emailNorm && r.mode === input.mode);
  if (!rec || !rec.mpCustomerId) return null;
  const card = rec.cards.find((c) => c.id === cardIdClean);
  if (!card) return null;
  return { mpCustomerId: rec.mpCustomerId, card };
}

export async function listSavedMercadoPagoCardsForClient(input: {
  email: string;
}): Promise<{ mode: MercadoPagoMode; cards: SavedMercadoPagoCard[] }> {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
    return { mode: 'TESTE', cards: [] };
  }
  const mpCreds = await resolveActiveMercadoPagoCredentials().catch(() => null);
  if (!mpCreds) {
    return { mode: 'TESTE', cards: [] };
  }

  const all = await loadAllCustomerMpCardRecords();
  const existingIdx = all.findIndex((r) => r.email === emailNorm && r.mode === mpCreds.mode);
  const existing = existingIdx >= 0 ? all[existingIdx] : null;
  if (!existing || !existing.mpCustomerId) {
    return { mode: mpCreds.mode, cards: [] };
  }

  // Sincroniza com a lista oficial do customer no Mercado Pago mantendo apelidos locais
  const remoteCards = await listMercadoPagoCustomerCards({
    accessToken: mpCreds.activeToken,
    customerId: existing.mpCustomerId,
  }).catch(() => null);

  if (remoteCards !== null) {
    const prevById = new Map(existing.cards.map((c) => [c.id, c]));
    const synced: SavedMercadoPagoCard[] = remoteCards.map((rc) => {
      const prev = prevById.get(rc.cardId);
      return {
        id: rc.cardId,
        mpCustomerId: existing.mpCustomerId,
        mode: mpCreds.mode,
        brand: rc.brand,
        paymentMethodId: rc.paymentMethodId,
        paymentTypeId: rc.paymentTypeId,
        issuerId: rc.issuerId,
        last4: rc.last4,
        expiry: rc.expiry || prev?.expiry || '',
        holderName: rc.holderName || prev?.holderName || '',
        apelido: prev?.apelido || '',
        createdAt: prev?.createdAt || new Date().toISOString(),
      };
    });
    const nextRecord: CustomerMpCardsRecord = {
      ...existing,
      cards: synced,
      updatedAt: new Date().toISOString(),
    };
    const nextAll = [
      nextRecord,
      ...all.filter((r) => !(r.email === emailNorm && r.mode === mpCreds.mode)),
    ];
    await saveAllCustomerMpCardRecords(nextAll);
    return { mode: mpCreds.mode, cards: synced };
  }

  return { mode: mpCreds.mode, cards: existing.cards };
}

export async function saveMercadoPagoCardForClient(input: {
  email: string;
  firstName?: string;
  lastName?: string;
  cpf?: string;
  phone?: string;
  cardToken: string;
  paymentMethodId?: string;
  issuerId?: string;
  holderName?: string;
  apelido?: string;
}): Promise<{
  mode: MercadoPagoMode;
  card: SavedMercadoPagoCard;
  cards: SavedMercadoPagoCard[];
}> {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
    throw new ValidationError('E-mail válido do cliente obrigatório para salvar o cartão.');
  }
  const cardToken = String(input.cardToken ?? '').trim();
  if (!/^[a-zA-Z0-9_-]{16,128}$/.test(cardToken)) {
    throw new ValidationError('Token do cartão inválido. Preencha os dados do cartão novamente.');
  }

  const mpCreds = await resolveActiveMercadoPagoCredentials();
  const all = await loadAllCustomerMpCardRecords();
  const existing = all.find((r) => r.email === emailNorm && r.mode === mpCreds.mode);

  let mpCustomerId = existing?.mpCustomerId || '';
  if (!mpCustomerId) {
    try {
      const cust = await findOrCreateMercadoPagoCustomer({
        accessToken: mpCreds.activeToken,
        email: emailNorm,
        firstName: input.firstName,
        lastName: input.lastName,
        cpf: input.cpf,
        phone: input.phone,
      });
      mpCustomerId = cust.customerId;
    } catch (err: unknown) {
      throw new ValidationError(
        err instanceof Error ? err.message : 'Não foi possível criar o cadastro do cliente no Mercado Pago.'
      );
    }
  }

  let savedRemote;
  try {
    savedRemote = await saveMercadoPagoCustomerCard({
      accessToken: mpCreds.activeToken,
      customerId: mpCustomerId,
      cardToken,
      paymentMethodId: input.paymentMethodId,
      issuerId: input.issuerId,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Não foi possível salvar este cartão no Mercado Pago.'
    );
  }

  const nowTs = new Date().toISOString();
  const newCard: SavedMercadoPagoCard = {
    id: savedRemote.cardId,
    mpCustomerId,
    mode: mpCreds.mode,
    brand: savedRemote.brand,
    paymentMethodId: savedRemote.paymentMethodId,
    paymentTypeId: savedRemote.paymentTypeId,
    issuerId: savedRemote.issuerId,
    last4: savedRemote.last4,
    expiry: savedRemote.expiry,
    holderName: (savedRemote.holderName || String(input.holderName ?? '').trim()).slice(0, 80),
    apelido: String(input.apelido ?? '').trim().slice(0, 40),
    createdAt: nowTs,
  };

  const prevCards = existing?.cards ?? [];
  const nextCards = [newCard, ...prevCards.filter((c) => c.id !== newCard.id)].slice(0, 20);
  const nextRecord: CustomerMpCardsRecord = {
    email: emailNorm,
    mode: mpCreds.mode,
    mpCustomerId,
    cards: nextCards,
    updatedAt: nowTs,
  };
  await saveAllCustomerMpCardRecords([
    nextRecord,
    ...all.filter((r) => !(r.email === emailNorm && r.mode === mpCreds.mode)),
  ]);

  return {
    mode: mpCreds.mode,
    card: newCard,
    cards: nextCards,
  };
}

export async function deleteSavedMercadoPagoCardForClient(input: {
  email: string;
  cardId: string;
}): Promise<{ ok: true; mode: MercadoPagoMode; cards: SavedMercadoPagoCard[] }> {
  const emailNorm = String(input.email ?? '').trim().toLowerCase();
  const cardIdClean = String(input.cardId ?? '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
    throw new ValidationError('Conta inválida para excluir cartão salvo.');
  }
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(cardIdClean)) {
    throw new ValidationError('Identificador do cartão inválido.');
  }

  const mpCreds = await resolveActiveMercadoPagoCredentials();
  const all = await loadAllCustomerMpCardRecords();
  const existing = all.find((r) => r.email === emailNorm && r.mode === mpCreds.mode);
  if (!existing || !existing.mpCustomerId) {
    return { ok: true, mode: mpCreds.mode, cards: [] };
  }

  const belongsToCaller = existing.cards.some((c) => c.id === cardIdClean);
  if (!belongsToCaller) {
    throw new ValidationError('Cartão não encontrado na sua carteira.');
  }

  try {
    await deleteMercadoPagoCustomerCard({
      accessToken: mpCreds.activeToken,
      customerId: existing.mpCustomerId,
      cardId: cardIdClean,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Não foi possível excluir o cartão no Mercado Pago.'
    );
  }

  const nextCards = existing.cards.filter((c) => c.id !== cardIdClean);
  const nextRecord: CustomerMpCardsRecord = {
    ...existing,
    cards: nextCards,
    updatedAt: new Date().toISOString(),
  };
  await saveAllCustomerMpCardRecords([
    nextRecord,
    ...all.filter((r) => !(r.email === emailNorm && r.mode === mpCreds.mode)),
  ]);

  return { ok: true, mode: mpCreds.mode, cards: nextCards };
}

async function resolveSafeMercadoPagoCardPayerEmail(input: {
  rawEmail?: string | null;
  mode: MercadoPagoMode;
  accessToken: string;
}): Promise<string> {
  const clean = String(input.rawEmail ?? '').trim().toLowerCase();
  const isSyntaxValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  const isSyntheticPortalEmail = clean.endsWith('@portal.btmfood.app');

  if (input.mode === 'TESTE') {
    const collector = await getMercadoPagoCollectorProfile(input.accessToken).catch(() => null);
    const collectorEmail = String(collector?.email ?? '').trim().toLowerCase();
    const isSameAsCollector = Boolean(collectorEmail && clean && clean === collectorEmail);
    const isTestUserDomain = clean.endsWith('@testuser.com');
    if (!isSyntaxValid || isSyntheticPortalEmail || isSameAsCollector || isTestUserDomain) {
      return 'comprador.teste.btmfood@gmail.com';
    }
    return clean;
  }

  if (!isSyntaxValid || isSyntheticPortalEmail) {
    return 'cliente.cartao@btmfood.com.br';
  }
  return clean;
}

export async function createDirectMercadoPagoCardForClient(input: {
  amount: number;
  description: string;
  externalReference: string;
  cardToken: string;
  paymentMethodId: string;
  issuerId?: string;
  installments?: number;
  callerEmail?: string;
  savedCardId?: string;
  payerEmail: string;
  payerFirstName?: string;
  payerLastName?: string;
  payerCpf?: string;
  payerPhone?: string;
  payerAddress?: MercadoPagoAddressInput;
  shippingAddress?: MercadoPagoAddressInput;
  items?: MercadoPagoPaymentItemInput[];
  deviceSessionId?: string;
  notificationUrl?: string;
}): Promise<{
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  paymentTypeId: string;
  paymentMethodId: string;
  resolvedFormaPagamento: 'PIX' | 'CARTAO';
  cardLast4: string;
  installments: number;
  approved: boolean;
  rejected: boolean;
  rejectionMessage: string;
  mode: MercadoPagoMode;
}> {
  const mpCreds = await resolveActiveMercadoPagoCredentials();
  const amount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(amount) || amount < 0.5 || amount > 50000) {
    throw new ValidationError('Valor inválido para pagamento com cartão no Mercado Pago.');
  }
  const externalRef = String(input.externalReference ?? '').trim().slice(0, 120);
  if (!externalRef) {
    throw new ValidationError('Referência externa do pagamento com cartão ausente.');
  }
  const cardToken = String(input.cardToken ?? '').trim();
  if (!/^[a-zA-Z0-9_-]{16,128}$/.test(cardToken)) {
    throw new ValidationError('Token do cartão inválido. Preencha os dados do cartão novamente.');
  }
  let paymentMethodId = String(input.paymentMethodId ?? '').trim().toLowerCase();
  let issuerId = input.issuerId;
  let verifiedCustomerId: string | undefined;

  const savedCardIdClean = String(input.savedCardId ?? '').trim();
  if (savedCardIdClean) {
    const ownerEmail = String(input.callerEmail || input.payerEmail || '').trim().toLowerCase();
    const verified = await resolveVerifiedCustomerCardForCaller({
      callerEmail: ownerEmail,
      mode: mpCreds.mode,
      savedCardId: savedCardIdClean,
    });
    if (!verified) {
      throw new ValidationError(
        'Cartão salvo não encontrado na sua conta para o ambiente atual. Escolha outro cartão ou cadastre novamente.'
      );
    }
    verifiedCustomerId = verified.mpCustomerId;
    if (!paymentMethodId && verified.card.paymentMethodId) {
      paymentMethodId = verified.card.paymentMethodId;
    }
    if (!issuerId && verified.card.issuerId) {
      issuerId = verified.card.issuerId;
    }
  }

  if (!/^[a-z0-9_]{2,32}$/.test(paymentMethodId)) {
    throw new ValidationError('Bandeira do cartão inválida.');
  }
  const safeEmail = await resolveSafeMercadoPagoCardPayerEmail({
    rawEmail: input.payerEmail,
    mode: mpCreds.mode,
    accessToken: mpCreds.activeToken,
  });

  const tokenSlot: 'TESTE' | 'PRODUÇÃO' = mpCreds.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE';
  const tokenDbKey: 'mp_access_token_test_enc' | 'mp_access_token_prod_enc' =
    mpCreds.mode === 'REAL' ? MP_PROD_TOKEN_CONFIG_KEY : MP_TEST_TOKEN_CONFIG_KEY;
  const tokenMasked = maskMercadoPagoToken(mpCreds.activeToken);
  const publicKeyMasked = maskMercadoPagoToken(mpCreds.activePublicKey);

  let mpCard;
  try {
    mpCard = await createMercadoPagoCardPayment({
      accessToken: mpCreds.activeToken,
      amount,
      description: String(input.description ?? 'Pagamento Cartão BTMFood').trim().slice(0, 120),
      externalReference: externalRef,
      cardToken,
      paymentMethodId,
      issuerId,
      installments: input.installments,
      payerEmail: safeEmail,
      payerFirstName: input.payerFirstName,
      payerLastName: input.payerLastName,
      payerCpf: input.payerCpf,
      payerPhone: input.payerPhone,
      payerCustomerId: verifiedCustomerId,
      payerAddress: input.payerAddress,
      shippingAddress: input.shippingAddress,
      items: input.items,
      deviceSessionId: input.deviceSessionId,
      notificationUrl: input.notificationUrl,
      mode: mpCreds.mode,
      tokenSlot,
    });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : 'Pagamento recusado no Mercado Pago.';
    lastCardPaymentDiagnostic = {
      timestamp: new Date().toISOString(),
      mode: mpCreds.mode,
      tokenSlot,
      tokenDbKey,
      tokenMasked,
      publicKeySlot: tokenSlot,
      publicKeyMasked,
      outcome: 'ERRO_API',
      mpErrorSummary: errMsg.slice(0, 240),
    };
    throw new ValidationError(errMsg);
  }

  lastCardPaymentDiagnostic = {
    timestamp: new Date().toISOString(),
    mode: mpCreds.mode,
    tokenSlot,
    tokenDbKey,
    tokenMasked,
    publicKeySlot: tokenSlot,
    publicKeyMasked,
    outcome: mpCard.approved ? 'APROVADO' : mpCard.rejected ? 'RECUSADO' : 'PENDENTE',
    mpStatus: mpCard.status,
    mpStatusDetail: mpCard.statusDetail || undefined,
    mpErrorSummary: mpCard.rejected ? mpCard.rejectionMessage.slice(0, 240) : undefined,
  };

  const resolvedFormaPagamento: 'PIX' | 'CARTAO' =
    resolveFormaPagamentoFromMercadoPago(mpCard.paymentTypeId, mpCard.paymentMethodId) ?? 'CARTAO';

  return {
    mpPaymentId: mpCard.mpPaymentId,
    status: mpCard.status,
    statusDetail: mpCard.statusDetail,
    paymentTypeId: mpCard.paymentTypeId,
    paymentMethodId: mpCard.paymentMethodId,
    resolvedFormaPagamento,
    cardLast4: mpCard.cardLast4,
    installments: mpCard.installments,
    approved: mpCard.approved,
    rejected: mpCard.rejected,
    rejectionMessage: mpCard.rejectionMessage,
    mode: mpCreds.mode,
  };
}

const MP_CONFIRMED_REFUNDS_CONFIG_KEY = 'mp_confirmed_refunds_json';

export interface ConfirmedMpRefundRecord {
  mpPaymentId: string;
  pedidoId: number | null;
  refundId: string;
  amount: number;
  mpStatus: string;
  refundedAt: string;
  source: string;
}

async function listConfirmedMpRefunds(): Promise<ConfirmedMpRefundRecord[]> {
  try {
    return await loadJsonConfigArray<ConfirmedMpRefundRecord>(
      db,
      MP_CONFIRMED_REFUNDS_CONFIG_KEY
    );
  } catch {
    return [];
  }
}

async function recordConfirmedMpRefund(
  entry: ConfirmedMpRefundRecord
): Promise<void> {
  try {
    const existing = await loadJsonConfigArray<ConfirmedMpRefundRecord>(
      db,
      MP_CONFIRMED_REFUNDS_CONFIG_KEY
    );
    const filtered = existing.filter(
      (item) =>
        item.mpPaymentId !== entry.mpPaymentId &&
        !(entry.pedidoId && item.pedidoId === entry.pedidoId)
    );
    await saveJsonConfigArray(
      db,
      MP_CONFIRMED_REFUNDS_CONFIG_KEY,
      'Reembolsos confirmados pelo Mercado Pago',
      [entry, ...filtered].slice(0, 500)
    );
  } catch {
    // Melhor esforço — nunca impede o retorno do reembolso
  }
}

let cachedFirestoreDatabaseId: string | null = null;
async function getConfiguredFirestoreDatabaseId(): Promise<string> {
  if (cachedFirestoreDatabaseId !== null) return cachedFirestoreDatabaseId;
  try {
    const fs = await import('node:fs');
    const raw = JSON.parse(
      fs.readFileSync(new URL('../../firebase-applet-config.json', import.meta.url), 'utf8')
    ) as { firestoreDatabaseId?: string };
    cachedFirestoreDatabaseId = String(raw?.firestoreDatabaseId || '(default)').trim() || '(default)';
  } catch {
    cachedFirestoreDatabaseId = '(default)';
  }
  return cachedFirestoreDatabaseId;
}

/**
 * Sincronização best-effort no Firestore via Firebase Admin SDK para manter o app
 * atualizado mesmo quando o reembolso chega pelo webhook do Mercado Pago sem nenhum navegador aberto.
 * Se o ambiente não tiver IAM de Admin SDK configurado, retorna `{ updated: false }` sem lançar erro.
 */
async function syncFirestorePedidoRefundedServer(input: {
  mpPaymentId: string;
  pedidoId?: number | null;
  refundId: string;
  amount: number;
  refundedAt: string;
  actorLabel: string;
  motivo?: string;
}): Promise<{ updated: boolean; pedidoId: number | null }> {
  try {
    const { getApps } = await import('firebase-admin/app');
    const { getFirestore } = await import('firebase-admin/firestore');
    const app = getApps()[0];
    if (!app) return { updated: false, pedidoId: input.pedidoId ?? null };
    const dbId = await getConfiguredFirestoreDatabaseId();
    const fsDb = dbId && dbId !== '(default)' ? getFirestore(app, dbId) : getFirestore(app);

    let targetRef: FirebaseFirestore.DocumentReference | null = null;
    let targetData: Record<string, unknown> | null = null;

    if (input.pedidoId && Number.isInteger(input.pedidoId) && input.pedidoId > 0) {
      const directRef = fsDb.collection('pedidos').doc(String(input.pedidoId));
      const directSnap = await directRef.get();
      if (directSnap.exists) {
        targetRef = directRef;
        targetData = (directSnap.data() ?? {}) as Record<string, unknown>;
      } else {
        const byIdSnap = await fsDb
          .collection('pedidos')
          .where('id', '==', input.pedidoId)
          .limit(1)
          .get();
        if (!byIdSnap.empty) {
          targetRef = byIdSnap.docs[0].ref;
          targetData = (byIdSnap.docs[0].data() ?? {}) as Record<string, unknown>;
        }
      }
    }

    if (!targetRef && input.mpPaymentId) {
      const byMpSnap = await fsDb
        .collection('pedidos')
        .where('mpPaymentId', '==', input.mpPaymentId)
        .limit(1)
        .get();
      if (!byMpSnap.empty) {
        targetRef = byMpSnap.docs[0].ref;
        targetData = (byMpSnap.docs[0].data() ?? {}) as Record<string, unknown>;
      }
    }

    if (!targetRef || !targetData) {
      return { updated: false, pedidoId: input.pedidoId ?? null };
    }

    const resolvedPedidoId =
      typeof targetData.id === 'number' && Number.isFinite(targetData.id)
        ? targetData.id
        : input.pedidoId ?? null;

    if (targetData.status === 'REEMBOLSADO' && targetData.reembolsoId) {
      return { updated: false, pedidoId: resolvedPedidoId };
    }

    const nowIso = new Date().toISOString();
    const refundedVal =
      Number.isFinite(input.amount) && input.amount > 0
        ? input.amount.toFixed(2)
        : String(targetData.valorTotal ?? '0.00');

    await targetRef.set(
      {
        status: 'REEMBOLSADO',
        mpPaymentId: input.mpPaymentId || String(targetData.mpPaymentId ?? '') || null,
        pedidoTravado: false,
        pedidoTravadoResolvidoEm: nowIso,
        pedidoTravadoResolucao: 'REEMBOLSADO_MP',
        disponivelEntregadorApp: false,
        chamadaEntregadorId: null,
        chamadaIniciadaEm: null,
        reembolsoId: input.refundId || `MP_REFUNDED_${input.mpPaymentId}`,
        reembolsoValor: refundedVal,
        reembolsadoEm: input.refundedAt || nowIso,
        reembolsadoPor: input.actorLabel.slice(0, 140),
        canceladoPor: String(targetData.canceladoPor ?? 'ADM') || 'ADM',
        canceladoEm: String(targetData.canceladoEm ?? '') || input.refundedAt || nowIso,
        motivoCancelamento:
          String(targetData.motivoCancelamento ?? '').trim() ||
          input.motivo ||
          'Reembolso confirmado pelo Mercado Pago',
        updatedAt: nowIso,
      },
      { merge: true }
    );

    const clienteId =
      typeof targetData.clienteId === 'number' && targetData.clienteId > 0
        ? targetData.clienteId
        : null;
    if (clienteId && resolvedPedidoId) {
      const notifId = Date.now() * 100 + Math.floor(Math.random() * 90 + 10);
      await fsDb
        .collection('notificacoes')
        .doc(String(notifId))
        .set({
          id: notifId,
          portal: 'CLIENTE',
          targetId: clienteId,
          titulo: `Pedido #${resolvedPedidoId} cancelado e reembolsado`,
          mensagem: `Pedido cancelado e valor reembolsado para a mesma forma de pagamento (R$ ${refundedVal.replace(
            '.',
            ','
          )}).`,
          lida: false,
          createdAt: nowIso,
        })
        .catch(() => {});
    }

    return { updated: true, pedidoId: resolvedPedidoId };
  } catch {
    return { updated: false, pedidoId: input.pedidoId ?? null };
  }
}

export async function checkDirectMercadoPagoPixStatus(
  mpPaymentId: string,
  preferredMode?: MercadoPagoMode
): Promise<{
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  approved: boolean;
  isRefunded: boolean;
  transactionAmountRefunded: number;
  refundId: string;
  refundDate: string | null;
  externalReference: string;
  transactionAmount: number;
  dateApproved: string | null;
  paymentTypeId: string;
  paymentMethodId: string;
  resolvedFormaPagamento: 'PIX' | 'CARTAO' | null;
  mode: MercadoPagoMode;
}> {
  const cleanId = String(mpPaymentId ?? '').trim();
  if (!isValidMercadoPagoPaymentId(cleanId)) {
    throw new ValidationError('ID de pagamento do Mercado Pago inválido.');
  }
  const cfg = await getMercadoPagoRuntimeConfig();
  const orderedCandidates: Array<{ mode: MercadoPagoMode; token: string }> = [];
  if (preferredMode === 'REAL' && cfg.prodToken) {
    orderedCandidates.push({ mode: 'REAL', token: cfg.prodToken });
  } else if (preferredMode === 'TESTE' && cfg.testToken) {
    orderedCandidates.push({ mode: 'TESTE', token: cfg.testToken });
  }
  if (cfg.activeToken && !orderedCandidates.some((c) => c.token === cfg.activeToken)) {
    orderedCandidates.push({ mode: cfg.mode, token: cfg.activeToken });
  }
  if (cfg.prodToken && !orderedCandidates.some((c) => c.token === cfg.prodToken)) {
    orderedCandidates.push({ mode: 'REAL', token: cfg.prodToken });
  }
  if (cfg.testToken && !orderedCandidates.some((c) => c.token === cfg.testToken)) {
    orderedCandidates.push({ mode: 'TESTE', token: cfg.testToken });
  }

  if (orderedCandidates.length === 0) {
    throw new ValidationError('Access Token do Mercado Pago não configurado.');
  }

  let statusRes = null;
  let usedMode: MercadoPagoMode = orderedCandidates[0].mode;
  let lastError: unknown = null;
  for (const candidate of orderedCandidates) {
    try {
      statusRes = await getMercadoPagoPayment({
        accessToken: candidate.token,
        mpPaymentId: cleanId,
      });
      usedMode = candidate.mode;
      break;
    } catch (err) {
      lastError = err;
    }
  }

  if (!statusRes) {
    throw lastError instanceof Error
      ? lastError
      : new ValidationError('Falha ao consultar pagamento no Mercado Pago.');
  }

  return {
    mpPaymentId: statusRes.mpPaymentId,
    status: statusRes.status,
    statusDetail: statusRes.statusDetail,
    approved: statusRes.status === 'approved',
    isRefunded: statusRes.isRefunded,
    transactionAmountRefunded: statusRes.transactionAmountRefunded,
    refundId: statusRes.refundId,
    refundDate: statusRes.refundDate,
    externalReference: statusRes.externalReference,
    transactionAmount: statusRes.transactionAmount,
    dateApproved: statusRes.dateApproved,
    paymentTypeId: statusRes.paymentTypeId,
    paymentMethodId: statusRes.paymentMethodId,
    resolvedFormaPagamento: resolveFormaPagamentoFromMercadoPago(
      statusRes.paymentTypeId,
      statusRes.paymentMethodId
    ),
    mode: usedMode,
  };
}

export async function refundDirectMercadoPagoPaymentForAdm(input: {
  mpPaymentId: string;
  idempotencyKey: string;
  amount?: number;
  modo?: MercadoPagoMode;
  pedidoId?: number;
  admNome?: string;
}): Promise<{
  refundId: string;
  mpPaymentId: string;
  status: string;
  amount: number;
  dateCreated: string | null;
  mode: MercadoPagoMode;
  alreadyRefunded: boolean;
}> {
  const cleanId = String(input.mpPaymentId ?? '').trim();
  if (!isValidMercadoPagoPaymentId(cleanId)) {
    throw new ValidationError(
      'ID de pagamento do Mercado Pago inválido para reembolso.'
    );
  }
  const cleanIdem = String(input.idempotencyKey ?? '').trim().slice(0, 128);
  if (cleanIdem.length < 8) {
    throw new ValidationError(
      'Chave de idempotência obrigatória para garantir reembolso único.'
    );
  }

  let token = '';
  let resolvedMode: MercadoPagoMode = 'TESTE';
  if (input.modo === 'REAL' || input.modo === 'TESTE') {
    const cfg = await getMercadoPagoRuntimeConfig();
    resolvedMode = input.modo;
    token = input.modo === 'REAL' ? cfg.prodToken : cfg.testToken;
    if (!token) {
      throw new ValidationError(
        input.modo === 'REAL'
          ? 'Access Token PRODUÇÃO do Mercado Pago não configurado para processar este reembolso.'
          : 'Access Token TESTE do Mercado Pago não configurado para processar este reembolso.'
      );
    }
  } else {
    const mpCreds = await resolveActiveMercadoPagoCredentials();
    resolvedMode = mpCreds.mode;
    token = mpCreds.activeToken;
  }

  const refund = await refundMercadoPagoPayment({
    accessToken: token,
    mpPaymentId: cleanId,
    idempotencyKey: cleanIdem,
    amount: input.amount,
  });

  const nowIso = new Date().toISOString();
  const refundedAt = refund.dateCreated || nowIso;

  await recordConfirmedMpRefund({
    mpPaymentId: refund.mpPaymentId,
    pedidoId: input.pedidoId ?? null,
    refundId: refund.refundId,
    amount: refund.amount,
    mpStatus: 'refunded',
    refundedAt,
    source: refund.alreadyRefunded ? 'ALREADY_REFUNDED_SYNC' : 'ADM_REFUND_API',
  });

  // Se o pedido existir no PostgreSQL, sincroniza para REEMBOLSADO imediatamente
  if (input.pedidoId && Number.isInteger(input.pedidoId) && input.pedidoId > 0) {
    await db
      .update(pedidos)
      .set({
        status: 'REEMBOLSADO',
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, input.pedidoId))
      .catch(() => {});
  }

  // Sincronização best-effort no Firestore pelo servidor (garante consistência mesmo se a aba fechar)
  await syncFirestorePedidoRefundedServer({
    mpPaymentId: refund.mpPaymentId,
    pedidoId: input.pedidoId ?? null,
    refundId: refund.refundId,
    amount: refund.amount,
    refundedAt,
    actorLabel: input.admNome || 'ADM',
  });

  return {
    refundId: refund.refundId,
    mpPaymentId: refund.mpPaymentId,
    status: refund.status,
    amount: refund.amount,
    dateCreated: refund.dateCreated,
    mode: resolvedMode,
    alreadyRefunded: Boolean(refund.alreadyRefunded),
  };
}

export async function syncMercadoPagoPaymentsStatusForAdm(
  items: Array<{ pedidoId: number; mpPaymentId: string; modo?: MercadoPagoMode }>
): Promise<{
  results: Array<{
    pedidoId: number;
    mpPaymentId: string;
    status: string;
    statusDetail: string;
    approved: boolean;
    isRefunded: boolean;
    refundId: string;
    amountRefunded: number;
    refundDate: string | null;
    resolvedFormaPagamento: 'PIX' | 'CARTAO' | null;
    error?: string;
  }>;
}> {
  const unique: Array<{ pedidoId: number; mpPaymentId: string; modo?: MercadoPagoMode }> = [];
  const seen = new Set<string>();
  for (const item of items) {
    const pedidoId = Number(item?.pedidoId);
    const mpPaymentId = String(item?.mpPaymentId ?? '').trim();
    if (!Number.isInteger(pedidoId) || pedidoId <= 0) continue;
    if (!isValidMercadoPagoPaymentId(mpPaymentId)) continue;
    const key = `${pedidoId}:${mpPaymentId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({
      pedidoId,
      mpPaymentId,
      modo: item.modo === 'REAL' || item.modo === 'TESTE' ? item.modo : undefined,
    });
    if (unique.length >= 30) break;
  }

  const cachedRefunds = await listConfirmedMpRefunds();
  const results: Array<{
    pedidoId: number;
    mpPaymentId: string;
    status: string;
    statusDetail: string;
    approved: boolean;
    isRefunded: boolean;
    refundId: string;
    amountRefunded: number;
    refundDate: string | null;
    resolvedFormaPagamento: 'PIX' | 'CARTAO' | null;
    error?: string;
  }> = [];

  for (const item of unique) {
    const cached = cachedRefunds.find(
      (r) => r.mpPaymentId === item.mpPaymentId || (r.pedidoId && r.pedidoId === item.pedidoId)
    );
    if (cached) {
      results.push({
        pedidoId: item.pedidoId,
        mpPaymentId: item.mpPaymentId,
        status: cached.mpStatus || 'refunded',
        statusDetail: 'refunded',
        approved: false,
        isRefunded: true,
        refundId: cached.refundId || `MP_REFUNDED_${item.mpPaymentId}`,
        amountRefunded: cached.amount,
        refundDate: cached.refundedAt,
        resolvedFormaPagamento: null,
      });
      continue;
    }

    try {
      const check = await checkDirectMercadoPagoPixStatus(item.mpPaymentId, item.modo);
      if (check.isRefunded) {
        const nowIso = new Date().toISOString();
        const amountRefunded =
          check.transactionAmountRefunded > 0
            ? check.transactionAmountRefunded
            : check.transactionAmount;
        const refundId = check.refundId || `MP_REFUNDED_${check.mpPaymentId}`;
        const refundDate = check.refundDate || nowIso;

        await recordConfirmedMpRefund({
          mpPaymentId: check.mpPaymentId,
          pedidoId: item.pedidoId,
          refundId,
          amount: amountRefunded,
          mpStatus: check.status,
          refundedAt: refundDate,
          source: 'ADM_STATUS_SYNC',
        });

        await db
          .update(pedidos)
          .set({ status: 'REEMBOLSADO', updatedAt: new Date() })
          .where(eq(pedidos.id, item.pedidoId))
          .catch(() => {});

        await syncFirestorePedidoRefundedServer({
          mpPaymentId: check.mpPaymentId,
          pedidoId: item.pedidoId,
          refundId,
          amount: amountRefunded,
          refundedAt: refundDate,
          actorLabel: 'Mercado Pago (Sincronização automática)',
        });

        results.push({
          pedidoId: item.pedidoId,
          mpPaymentId: check.mpPaymentId,
          status: check.status,
          statusDetail: check.statusDetail,
          approved: false,
          isRefunded: true,
          refundId,
          amountRefunded,
          refundDate,
          resolvedFormaPagamento: check.resolvedFormaPagamento,
        });
      } else {
        results.push({
          pedidoId: item.pedidoId,
          mpPaymentId: check.mpPaymentId,
          status: check.status,
          statusDetail: check.statusDetail,
          approved: check.approved,
          isRefunded: false,
          refundId: '',
          amountRefunded: 0,
          refundDate: null,
          resolvedFormaPagamento: check.resolvedFormaPagamento,
        });
      }
    } catch (err: unknown) {
      results.push({
        pedidoId: item.pedidoId,
        mpPaymentId: item.mpPaymentId,
        status: 'unknown',
        statusDetail: '',
        approved: false,
        isRefunded: false,
        refundId: '',
        amountRefunded: 0,
        refundDate: null,
        resolvedFormaPagamento: null,
        error: err instanceof Error ? err.message : 'Erro ao consultar Mercado Pago.',
      });
    }
  }

  return { results };
}

export async function createWalletTopUp(input: {
  clienteId: number;
  valor: number;
  metodo: 'PIX' | 'CREDITO' | 'DEBITO';
  notificationUrl?: string;
  cardToken?: string;
  paymentMethodId?: string;
  issuerId?: string;
  installments?: number;
  payerCpf?: string;
  deviceSessionId?: string;
}): Promise<{
  payment: WalletTopUpPayment;
  novoSaldo?: string;
}> {
  const valor = Math.round(Number(input.valor) * 100) / 100;
  if (!Number.isFinite(valor) || valor < 1 || valor > 5000) {
    throw new ValidationError('Informe um valor válido entre R$ 1,00 e R$ 5.000,00.');
  }
  if (
    input.metodo !== 'PIX' &&
    input.metodo !== 'CREDITO' &&
    input.metodo !== 'DEBITO'
  ) {
    throw new ValidationError('Forma de pagamento inválida.');
  }
  if (!Number.isInteger(input.clienteId) || input.clienteId <= 0) {
    throw new ValidationError('Cliente inválido.');
  }

  const nowIso = new Date().toISOString();
  const mpConfig = await resolveActiveMercadoPagoCredentials();

  const [cli] = await db
    .select()
    .from(clientes)
    .where(eq(clientes.id, input.clienteId))
    .limit(1);
  if (!cli) {
    throw new ValidationError('Cliente não encontrado.');
  }

  const paymentId = `topup_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  const nomeParts = String(cli.nome || 'Cliente BTMFood').trim().split(/\s+/);
  const firstName = nomeParts[0] || 'Cliente';
  const lastName = nomeParts.slice(1).join(' ') || 'BTMFood';
  const rawEmail = String(cli.email || '').trim().toLowerCase();
  const payerEmail = isValidEmail(rawEmail)
    ? rawEmail
    : `cliente${cli.id}@btmfood.com.br`;

  // Pagamento REAL com Cartão via Mercado Pago (tokenizado no navegador pela Public Key)
  if (input.metodo === 'CREDITO' || input.metodo === 'DEBITO') {
    const cardToken = String(input.cardToken ?? '').trim();
    const paymentMethodId = String(input.paymentMethodId ?? '').trim().toLowerCase();
    if (!cardToken || !paymentMethodId) {
      throw new ValidationError(
        'Dados do cartão não tokenizados pelo Mercado Pago. Preencha o cartão novamente.'
      );
    }

    let mpCard;
    try {
      mpCard = await createMercadoPagoCardPayment({
        accessToken: mpConfig.activeToken,
        amount: valor,
        description: `Recarga Saldo BTMFood - ${cli.nome}`,
        externalReference: paymentId,
        cardToken,
        paymentMethodId,
        issuerId: input.issuerId,
        installments: input.metodo === 'DEBITO' ? 1 : Number(input.installments) || 1,
        payerEmail,
        payerFirstName: firstName,
        payerLastName: lastName,
        payerCpf: input.payerCpf || cli.cpf || undefined,
        payerPhone: cli.telefone || undefined,
        payerAddress: cli.enderecoPadrao
          ? {
              fullAddress: cli.enderecoPadrao,
              cityName: cli.cidade || undefined,
              stateName: cli.estado || undefined,
            }
          : undefined,
        items: [
          {
            id: paymentId,
            title: 'Recarga Saldo BTMFood',
            description: 'Crédito na carteira BTMFood',
            categoryId: 'services',
            quantity: 1,
            unitPrice: valor,
          },
        ],
        deviceSessionId: input.deviceSessionId,
        notificationUrl: input.notificationUrl,
        mode: mpConfig.mode,
      });
    } catch (err: unknown) {
      throw new ValidationError(
        err instanceof Error ? err.message : 'Pagamento recusado no Mercado Pago.'
      );
    }

    if (mpCard.rejected) {
      throw new ValidationError(
        mpCard.rejectionMessage || 'Pagamento recusado pela operadora do cartão.'
      );
    }

    const createdCardPayment = await db.transaction(async (tx) => {
      const payment: WalletTopUpPayment = {
        id: paymentId,
        clienteId: cli.id,
        clienteNome: cli.nome,
        valor,
        metodo: input.metodo,
        status: 'PENDENTE',
        provider: 'MERCADO_PAGO',
        modo: mpConfig.mode,
        mpPaymentId: mpCard.mpPaymentId,
        mpStatus: mpCard.status,
        cartaoFinal: mpCard.cardLast4,
        cartaoBandeira: mpCard.paymentMethodId.toUpperCase(),
        criadoEm: nowIso,
        aprovadoEm: null,
      };
      const existing = await loadJsonConfigArray<WalletTopUpPayment>(
        tx,
        WALLET_TOPUPS_CONFIG_KEY
      );
      await saveJsonConfigArray(
        tx,
        WALLET_TOPUPS_CONFIG_KEY,
        'Recargas pagas do Saldo BTM',
        [payment, ...existing].slice(0, 300)
      );
      return payment;
    });

    if (mpCard.approved) {
      const credited = await approveAndCreditWalletTopUp({
        paymentId: createdCardPayment.id,
        mpStatus: 'approved',
        reasonLabel:
          mpConfig.mode === 'TESTE'
            ? 'Cartão Mercado Pago (Modo Teste)'
            : 'Cartão Mercado Pago',
      });
      return { payment: credited.payment, novoSaldo: credited.novoSaldo };
    }

    return { payment: createdCardPayment };
  }

  // Pagamento via PIX (Mercado Pago oficial — MODO TESTE ou MODO REAL)

  let mpResult;
  try {
    mpResult = await createMercadoPagoPixPayment({
      accessToken: mpConfig.activeToken,
      amount: valor,
      description: `Recarga Saldo BTMFood - ${cli.nome}`,
      externalReference: paymentId,
      payerEmail,
      payerFirstName: firstName,
      payerLastName: lastName,
      payerCpf: cli.cpf || undefined,
      notificationUrl: input.notificationUrl,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Não foi possível gerar o PIX no Mercado Pago.'
    );
  }

  const created = await db.transaction(async (tx) => {
    const payment: WalletTopUpPayment = {
      id: paymentId,
      clienteId: cli.id,
      clienteNome: cli.nome,
      valor,
      metodo: 'PIX',
      status: 'PENDENTE',
      provider: 'MERCADO_PAGO',
      modo: mpConfig.mode,
      mpPaymentId: mpResult.mpPaymentId,
      mpStatus: mpResult.status,
      qrCode: mpResult.qrCode,
      qrCodeBase64: mpResult.qrCodeBase64,
      ticketUrl: mpResult.ticketUrl,
      expiraEm: mpResult.dateOfExpiration,
      criadoEm: nowIso,
      aprovadoEm: null,
    };

    const existing = await loadJsonConfigArray<WalletTopUpPayment>(
      tx,
      WALLET_TOPUPS_CONFIG_KEY
    );
    await saveJsonConfigArray(
      tx,
      WALLET_TOPUPS_CONFIG_KEY,
      'Recargas pagas do Saldo BTM',
      [payment, ...existing].slice(0, 300)
    );

    return payment;
  });

  // Se o Mercado Pago já devolveu aprovado de imediato, credita atomicamente
  if (mpResult.status.toLowerCase() === 'approved') {
    const credited = await approveAndCreditWalletTopUp({
      paymentId: created.id,
      mpStatus: 'approved',
      reasonLabel:
        mpConfig.mode === 'TESTE'
          ? 'PIX Mercado Pago (Modo Teste)'
          : 'PIX Mercado Pago',
    });
    return { payment: credited.payment, novoSaldo: credited.novoSaldo };
  }

  return { payment: created };
}

async function approveAndCreditWalletTopUp(input: {
  paymentId: string;
  mpStatus: string;
  reasonLabel: string;
}): Promise<{
  payment: WalletTopUpPayment;
  novoSaldo?: string;
  creditedNow: boolean;
}> {
  const nowIso = new Date().toISOString();

  const txResult = await db.transaction(async (tx) => {
    const list = await loadJsonConfigArray<WalletTopUpPayment>(
      tx,
      WALLET_TOPUPS_CONFIG_KEY
    );
    const idx = list.findIndex((p) => p.id === input.paymentId);
    if (idx === -1) {
      throw new ValidationError('Pagamento PIX não encontrado.');
    }
    const target = list[idx];
    if (target.status === 'APROVADO') {
      return { payment: target, creditedNow: false as const };
    }
    if (target.status !== 'PENDENTE') {
      throw new ValidationError('Pagamento PIX cancelado ou recusado.');
    }

    const [cli] = await tx
      .select()
      .from(clientes)
      .where(eq(clientes.id, target.clienteId))
      .limit(1);
    if (!cli) throw new ValidationError('Cliente não encontrado.');

    const nextPayment: WalletTopUpPayment = {
      ...target,
      status: 'APROVADO',
      mpStatus: input.mpStatus,
      aprovadoEm: nowIso,
    };
    const nextList = [...list];
    nextList[idx] = nextPayment;

    await saveJsonConfigArray(
      tx,
      WALLET_TOPUPS_CONFIG_KEY,
      'Recargas pagas do Saldo BTM',
      nextList
    );

    const saldoAtualCents = Math.max(0, toCents(cli.saldoCreditos));
    const novoSaldoStr = toMoneyString(
      fromCents(saldoAtualCents + toCents(target.valor))
    );
    await tx
      .update(clientes)
      .set({ saldoCreditos: novoSaldoStr })
      .where(eq(clientes.id, cli.id));

    return {
      payment: nextPayment,
      novoSaldo: novoSaldoStr,
      creditedNow: true as const,
    };
  });

  if (txResult.creditedNow) {
    await logRegistro(
      'RECARGA_SALDO_APROVADA',
      `Recarga de R$ ${txResult.payment.valor.toFixed(2)} APROVADA via ${
        input.reasonLabel
      } (MP #${txResult.payment.mpPaymentId || '-'}) para ${
        txResult.payment.clienteNome
      }. Novo saldo: R$ ${txResult.novoSaldo}.`,
      txResult.payment.valor,
      txResult.payment.clienteNome
    );
  }

  return txResult;
}

export async function syncWalletTopUpStatus(input: {
  paymentId: string;
  clienteId?: number | null;
  isAdm?: boolean;
}): Promise<{
  payment: WalletTopUpPayment;
  novoSaldo?: string;
  creditedNow: boolean;
}> {
  const paymentId = String(input.paymentId || '').trim();
  if (!paymentId) {
    throw new ValidationError('Cobrança PIX inválida.');
  }

  const list = await loadJsonConfigArray<WalletTopUpPayment>(
    db,
    WALLET_TOPUPS_CONFIG_KEY
  );
  const target = list.find((p) => p.id === paymentId);
  if (!target) {
    throw new ValidationError('Pagamento PIX não encontrado.');
  }
  if (!input.isAdm && input.clienteId && target.clienteId !== input.clienteId) {
    throw new ValidationError('Este pagamento pertence a outro cliente.');
  }
  if (target.status === 'APROVADO') {
    return { payment: target, creditedNow: false };
  }
  if (target.status !== 'PENDENTE') {
    return { payment: target, creditedNow: false };
  }
  if (!target.mpPaymentId || !isValidMercadoPagoPaymentId(target.mpPaymentId)) {
    return { payment: target, creditedNow: false };
  }

  const cfg = await getMercadoPagoRuntimeConfig();
  const token = target.modo === 'REAL' ? cfg.prodToken : cfg.testToken;
  if (!token) {
    return { payment: target, creditedNow: false };
  }

  let mp;
  try {
    mp = await getMercadoPagoPayment({
      accessToken: token,
      mpPaymentId: target.mpPaymentId,
    });
  } catch {
    return { payment: target, creditedNow: false };
  }

  if (mp.status === 'approved') {
    return approveAndCreditWalletTopUp({
      paymentId: target.id,
      mpStatus: mp.status,
      reasonLabel:
        target.modo === 'TESTE'
          ? 'PIX Mercado Pago (Modo Teste)'
          : 'PIX Mercado Pago',
    });
  }

  if (mp.status === 'rejected' || mp.status === 'cancelled' || mp.status === 'refunded') {
    const nextStatus = mp.status === 'rejected' ? 'RECUSADO' : 'CANCELADO';
    const updated = await db.transaction(async (tx) => {
      const currentList = await loadJsonConfigArray<WalletTopUpPayment>(
        tx,
        WALLET_TOPUPS_CONFIG_KEY
      );
      const idx = currentList.findIndex((p) => p.id === target.id);
      if (idx === -1) return target;
      if (currentList[idx].status === 'APROVADO') return currentList[idx];
      const nextPayment: WalletTopUpPayment = {
        ...currentList[idx],
        status: nextStatus,
        mpStatus: mp.status,
      };
      const nextList = [...currentList];
      nextList[idx] = nextPayment;
      await saveJsonConfigArray(
        tx,
        WALLET_TOPUPS_CONFIG_KEY,
        'Recargas pagas do Saldo BTM',
        nextList
      );
      return nextPayment;
    });
    return { payment: updated, creditedNow: false };
  }

  return {
    payment: { ...target, mpStatus: mp.status },
    creditedNow: false,
  };
}

async function upsertOrderMpPaymentRecord(
  record: OrderMercadoPagoPayment
): Promise<OrderMercadoPagoPayment> {
  return db.transaction(async (tx) => {
    const existing = await loadJsonConfigArray<OrderMercadoPagoPayment>(
      tx,
      ORDER_MP_PAYMENTS_CONFIG_KEY
    );
    const filtered = existing.filter(
      (item) =>
        !(item.pedidoId === record.pedidoId && item.mpPaymentId === record.mpPaymentId)
    );
    await saveJsonConfigArray(
      tx,
      ORDER_MP_PAYMENTS_CONFIG_KEY,
      'Pagamentos Mercado Pago de pedidos',
      [record, ...filtered].slice(0, 500)
    );
    return record;
  });
}

async function approveOrderPaymentInternal(input: {
  pedidoId: number;
  mpPaymentId: string;
  mpStatus: string;
  metodo: 'PIX' | 'CARTAO';
  modo: MercadoPagoMode;
  reasonLabel: string;
}): Promise<{
  pedido: typeof pedidos.$inferSelect;
  approvedNow: boolean;
}> {
  const nowIso = new Date().toISOString();

  const txResult = await db.transaction(async (tx) => {
    const [pedido] = await tx
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, input.pedidoId))
      .limit(1);
    if (!pedido) {
      throw new ValidationError('Pedido não encontrado.');
    }

    const list = await loadJsonConfigArray<OrderMercadoPagoPayment>(
      tx,
      ORDER_MP_PAYMENTS_CONFIG_KEY
    );
    const idx = list.findIndex(
      (item) =>
        item.pedidoId === input.pedidoId && item.mpPaymentId === input.mpPaymentId
    );
    if (idx !== -1) {
      const nextList = [...list];
      nextList[idx] = {
        ...nextList[idx],
        metodo: input.metodo,
        status: 'APROVADO',
        mpStatus: input.mpStatus,
        rejectionMessage: '',
        atualizadoEm: nowIso,
        aprovadoEm: nextList[idx].aprovadoEm || nowIso,
      };
      await saveJsonConfigArray(
        tx,
        ORDER_MP_PAYMENTS_CONFIG_KEY,
        'Pagamentos Mercado Pago de pedidos',
        nextList
      );
    }

    if (pedido.pixConfirmado && pedido.status !== 'AGUARDANDO_CONFIRMACAO') {
      return { pedido, approvedNow: false as const };
    }

    const nextStatus =
      pedido.status === 'AGUARDANDO_CONFIRMACAO' ? 'NOVO' : pedido.status;

    const [updated] = await tx
      .update(pedidos)
      .set({
        formaPagamento: input.metodo,
        parcelasCartao: input.metodo === 'PIX' ? 1 : pedido.parcelasCartao,
        pixConfirmado: true,
        status: nextStatus,
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, pedido.id))
      .returning();

    return { pedido: updated, approvedNow: true as const };
  });

  if (txResult.approvedNow) {
    const paidVal = Math.max(
      0,
      parseMoney(txResult.pedido.valorTotal) - parseMoney(txResult.pedido.creditoUsado)
    );
    const valorLojaNum = parseMoney(txResult.pedido.valorLoja);
    await logRegistro(
      'PAGAMENTO_PEDIDO_APROVADO',
      `Pedido #${txResult.pedido.id} — Pagamento Aprovado via ${input.reasonLabel} (MP #${input.mpPaymentId}) — R$ ${paidVal.toFixed(
        2
      )} — enviado automaticamente para a loja.`,
      paidVal,
      txResult.pedido.clienteNome
    );
    await createNotificacao({
      portal: 'LOJA',
      targetId: txResult.pedido.lojaId,
      titulo: `Pedido Pago · #${txResult.pedido.id}`,
      mensagem: `Pedido de ${txResult.pedido.clienteNome} confirmado (Pago). Você recebe R$ ${valorLojaNum
        .toFixed(2)
        .replace('.', ',')}. Pedido liberado para preparo!`,
    }).catch(() => {});
    if (txResult.pedido.clienteId) {
      await createNotificacao({
        portal: 'CLIENTE',
        targetId: txResult.pedido.clienteId,
        titulo: `Pagamento Aprovado · Pedido #${txResult.pedido.id}`,
        mensagem: `Seu pagamento de R$ ${paidVal.toFixed(
          2
        )} foi aprovado e seu pedido já foi enviado para a loja!`,
      }).catch(() => {});
    }
  }

  return txResult;
}

export async function createOrderMercadoPagoPix(input: {
  pedidoId: number;
  clienteId?: number | null;
  isAdm?: boolean;
  notificationUrl?: string;
}): Promise<{
  pedido: typeof pedidos.$inferSelect;
  payment: OrderMercadoPagoPayment;
}> {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) throw new ValidationError('Pedido não encontrado.');
  if (!input.isAdm && input.clienteId && pedido.clienteId !== input.clienteId) {
    throw new ValidationError('Este pedido pertence a outro cliente.');
  }
  if (pedido.status === 'CANCELADO') {
    throw new ValidationError('Este pedido foi cancelado.');
  }

  const remainingAmount =
    Math.max(0, toCents(pedido.valorTotal) - toCents(pedido.creditoUsado)) / 100;
  if (remainingAmount <= 0 || (pedido.pixConfirmado && pedido.status !== 'AGUARDANDO_CONFIRMACAO')) {
    throw new ValidationError('Este pedido já está com pagamento aprovado.');
  }

  const mpConfig = await resolveActiveMercadoPagoCredentials();

  const [cli] = pedido.clienteId
    ? await db.select().from(clientes).where(eq(clientes.id, pedido.clienteId)).limit(1)
    : [];
  const nomeParts = String(cli?.nome || pedido.clienteNome || 'Cliente BTMFood')
    .trim()
    .split(/\s+/);
  const firstName = nomeParts[0] || 'Cliente';
  const lastName = nomeParts.slice(1).join(' ') || 'BTMFood';
  const rawEmail = String(cli?.email || '').trim().toLowerCase();
  const payerEmail = isValidEmail(rawEmail)
    ? rawEmail
    : `cliente${pedido.clienteId || pedido.id}@btmfood.com.br`;

  let mpResult;
  try {
    mpResult = await createMercadoPagoPixPayment({
      accessToken: mpConfig.activeToken,
      amount: remainingAmount,
      description: `Pedido BTMFood #${pedido.id}`,
      externalReference: `pedido_${pedido.id}`,
      payerEmail,
      payerFirstName: firstName,
      payerLastName: lastName,
      payerCpf: cli?.cpf || undefined,
      notificationUrl: input.notificationUrl,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Erro ao gerar PIX no Mercado Pago.'
    );
  }

  // Garante formaPagamento = PIX caso o cliente tenha trocado de Cartão recusado para PIX
  if (pedido.formaPagamento !== 'PIX') {
    await db
      .update(pedidos)
      .set({ formaPagamento: 'PIX', updatedAt: new Date() })
      .where(eq(pedidos.id, pedido.id));
  }

  const nowIso = new Date().toISOString();
  const record: OrderMercadoPagoPayment = {
    pedidoId: pedido.id,
    mpPaymentId: mpResult.mpPaymentId,
    metodo: 'PIX',
    modo: mpConfig.mode,
    status: mpResult.status.toLowerCase() === 'approved' ? 'APROVADO' : 'PENDENTE',
    mpStatus: mpResult.status,
    mpStatusDetail: mpResult.statusDetail,
    valor: remainingAmount,
    qrCode: mpResult.qrCode,
    qrCodeBase64: mpResult.qrCodeBase64,
    ticketUrl: mpResult.ticketUrl,
    expiraEm: mpResult.dateOfExpiration,
    criadoEm: nowIso,
    atualizadoEm: nowIso,
    aprovadoEm: mpResult.status.toLowerCase() === 'approved' ? nowIso : null,
  };
  await upsertOrderMpPaymentRecord(record);

  if (mpResult.status.toLowerCase() === 'approved') {
    const approved = await approveOrderPaymentInternal({
      pedidoId: pedido.id,
      mpPaymentId: mpResult.mpPaymentId,
      mpStatus: 'approved',
      metodo: 'PIX',
      modo: mpConfig.mode,
      reasonLabel:
        mpConfig.mode === 'TESTE'
          ? 'PIX Mercado Pago (Modo Teste)'
          : 'PIX Mercado Pago',
    });
    return { pedido: approved.pedido, payment: record };
  }

  return { pedido, payment: record };
}

export async function payOrderWithMercadoPagoCard(input: {
  pedidoId: number;
  clienteId?: number | null;
  isAdm?: boolean;
  cardToken: string;
  paymentMethodId: string;
  issuerId?: string;
  installments?: number;
  payerCpf?: string;
  payerName?: string;
  payerEmail?: string;
  payerPhone?: string;
  payerAddress?: string;
  payerCity?: string;
  payerState?: string;
  savedCardId?: string;
  deviceSessionId?: string;
  notificationUrl?: string;
}): Promise<{
  pedido: typeof pedidos.$inferSelect;
  payment: OrderMercadoPagoPayment;
}> {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) throw new ValidationError('Pedido não encontrado.');
  if (!input.isAdm && input.clienteId && pedido.clienteId !== input.clienteId) {
    throw new ValidationError('Este pedido pertence a outro cliente.');
  }
  if (pedido.status === 'CANCELADO') {
    throw new ValidationError('Este pedido foi cancelado.');
  }

  const remainingAmount =
    Math.max(0, toCents(pedido.valorTotal) - toCents(pedido.creditoUsado)) / 100;
  if (remainingAmount <= 0 || (pedido.pixConfirmado && pedido.status !== 'AGUARDANDO_CONFIRMACAO')) {
    throw new ValidationError('Este pedido já está com pagamento aprovado.');
  }

  const mpConfig = await resolveActiveMercadoPagoCredentials();

  const [cli] = pedido.clienteId
    ? await db.select().from(clientes).where(eq(clientes.id, pedido.clienteId)).limit(1)
    : [];
  const resolvedName = String(
    cli?.nome || pedido.clienteNome || input.payerName || 'Cliente BTMFood'
  ).trim();
  const nomeParts = resolvedName.split(/\s+/);
  const firstName = nomeParts[0] || 'Cliente';
  const lastName = nomeParts.slice(1).join(' ') || 'BTMFood';
  const rawEmailDb = String(cli?.email || '').trim().toLowerCase();
  const rawEmailInput = String(input.payerEmail || '').trim().toLowerCase();
  const payerEmail = isValidEmail(rawEmailDb)
    ? rawEmailDb
    : isValidEmail(rawEmailInput)
    ? rawEmailInput
    : `cliente${pedido.clienteId || pedido.id}@btmfood.com.br`;

  const payerPhone = String(cli?.telefone || input.payerPhone || '').trim() || undefined;
  const resolvedCity = String(cli?.cidade || input.payerCity || '').trim() || undefined;
  const resolvedState = String(cli?.estado || input.payerState || '').trim() || undefined;
  const resolvedPayerAddr = String(
    cli?.enderecoPadrao || pedido.enderecoEntrega || input.payerAddress || ''
  ).trim();
  const resolvedShippingAddr = String(
    pedido.enderecoEntrega || cli?.enderecoPadrao || input.payerAddress || ''
  ).trim();
  const orderItems = Array.isArray(pedido.itens)
    ? pedido.itens
        .map((item, idx) => {
          const title = String(item?.nome ?? '').trim();
          const qty = Math.max(1, Math.round(Number(item?.qtd) || 1));
          const unitPrice = Math.round(Number(item?.preco) * 100) / 100;
          if (!title || !Number.isFinite(unitPrice) || unitPrice < 0.01) return null;
          const desc = item?.montagemEscolha
            ? `${title} (${String(item.montagemEscolha).trim()})`
            : title;
          return {
            id: `pedido_${pedido.id}_item_${idx + 1}`,
            title,
            description: desc,
            categoryId: 'food',
            quantity: qty,
            unitPrice,
          };
        })
        .filter((it): it is NonNullable<typeof it> => it !== null)
    : [];

  const installments = Math.max(
    1,
    Math.min(12, Math.floor(Number(input.installments) || pedido.parcelasCartao || 1))
  );
  const installmentDetails = computeCardInstallmentDetails(
    remainingAmount,
    installments
  );
  const chargedAmount =
    installmentDetails.parcelas > 1
      ? installmentDetails.totalComJuros
      : remainingAmount;

  let verifiedCustomerId: string | undefined;
  let resolvedCardPaymentMethodId = input.paymentMethodId;
  let resolvedCardIssuerId = input.issuerId;
  if (input.savedCardId?.trim()) {
    const verified = await resolveVerifiedCustomerCardForCaller({
      callerEmail: payerEmail,
      mode: mpConfig.mode,
      savedCardId: input.savedCardId.trim(),
    });
    if (!verified) {
      throw new ValidationError(
        'Cartão salvo não encontrado na sua conta para o ambiente atual. Escolha outro cartão ou cadastre novamente.'
      );
    }
    verifiedCustomerId = verified.mpCustomerId;
    if (!resolvedCardPaymentMethodId && verified.card.paymentMethodId) {
      resolvedCardPaymentMethodId = verified.card.paymentMethodId;
    }
    if (!resolvedCardIssuerId && verified.card.issuerId) {
      resolvedCardIssuerId = verified.card.issuerId;
    }
  }

  const safeOrderPayerEmail = await resolveSafeMercadoPagoCardPayerEmail({
    rawEmail: payerEmail,
    mode: mpConfig.mode,
    accessToken: mpConfig.activeToken,
  });

  let mpCard;
  try {
    mpCard = await createMercadoPagoCardPayment({
      accessToken: mpConfig.activeToken,
      amount: chargedAmount,
      description: `Pedido BTMFood #${pedido.id}`,
      externalReference: `pedido_${pedido.id}`,
      cardToken: input.cardToken,
      paymentMethodId: resolvedCardPaymentMethodId,
      issuerId: resolvedCardIssuerId,
      installments: installmentDetails.parcelas,
      payerEmail: safeOrderPayerEmail,
      payerFirstName: firstName,
      payerLastName: lastName,
      payerCpf: input.payerCpf || cli?.cpf || undefined,
      payerPhone,
      payerCustomerId: verifiedCustomerId,
      payerAddress: resolvedPayerAddr
        ? {
            fullAddress: resolvedPayerAddr,
            cityName: resolvedCity,
            stateName: resolvedState,
          }
        : undefined,
      shippingAddress: resolvedShippingAddr
        ? {
            fullAddress: resolvedShippingAddr,
            cityName: resolvedCity,
            stateName: resolvedState,
          }
        : undefined,
      items: orderItems,
      deviceSessionId: input.deviceSessionId,
      notificationUrl: input.notificationUrl,
      mode: mpConfig.mode,
    });
  } catch (err: unknown) {
    throw new ValidationError(
      err instanceof Error ? err.message : 'Pagamento recusado no Mercado Pago.'
    );
  }

  const realCardMetodo: 'PIX' | 'CARTAO' =
    resolveFormaPagamentoFromMercadoPago(mpCard.paymentTypeId, mpCard.paymentMethodId) ?? 'CARTAO';

  if (
    pedido.formaPagamento !== realCardMetodo ||
    pedido.parcelasCartao !== (realCardMetodo === 'PIX' ? 1 : installmentDetails.parcelas)
  ) {
    await db
      .update(pedidos)
      .set({
        formaPagamento: realCardMetodo,
        parcelasCartao: realCardMetodo === 'PIX' ? 1 : installmentDetails.parcelas,
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, pedido.id));
  }

  const nowIso = new Date().toISOString();
  const mappedStatus: OrderMercadoPagoPayment['status'] = mpCard.approved
    ? 'APROVADO'
    : mpCard.rejected
    ? 'RECUSADO'
    : 'PENDENTE';

  const record: OrderMercadoPagoPayment = {
    pedidoId: pedido.id,
    mpPaymentId: mpCard.mpPaymentId,
    metodo: realCardMetodo,
    modo: mpConfig.mode,
    status: mappedStatus,
    mpStatus: mpCard.status,
    mpStatusDetail: mpCard.statusDetail,
    rejectionMessage: mpCard.rejectionMessage || undefined,
    valor: chargedAmount,
    cardLast4: mpCard.cardLast4,
    paymentMethodId: mpCard.paymentMethodId,
    installments: mpCard.installments,
    criadoEm: nowIso,
    atualizadoEm: nowIso,
    aprovadoEm: mpCard.approved ? nowIso : null,
  };
  await upsertOrderMpPaymentRecord(record);

  if (mpCard.approved) {
    const approved = await approveOrderPaymentInternal({
      pedidoId: pedido.id,
      mpPaymentId: mpCard.mpPaymentId,
      mpStatus: 'approved',
      metodo: realCardMetodo,
      modo: mpConfig.mode,
      reasonLabel:
        mpConfig.mode === 'TESTE'
          ? `${realCardMetodo === 'PIX' ? 'PIX' : 'Cartão'} Mercado Pago (Modo Teste)`
          : `${realCardMetodo === 'PIX' ? 'PIX' : 'Cartão'} Mercado Pago`,
    });
    return { pedido: approved.pedido, payment: record };
  }

  if (mpCard.rejected) {
    await logRegistro(
      'PAGAMENTO_PEDIDO_RECUSADO',
      `Pedido #${pedido.id} — Pagamento recusado no cartão (MP #${mpCard.mpPaymentId}, detalhe=${mpCard.statusDetail}).`,
      remainingAmount,
      pedido.clienteNome
    );
  }

  return { pedido, payment: record };
}

export async function syncOrderMercadoPagoPaymentStatus(input: {
  pedidoId: number;
  clienteId?: number | null;
  isAdm?: boolean;
}): Promise<{
  pedido: typeof pedidos.$inferSelect;
  payment: OrderMercadoPagoPayment | null;
  approvedNow: boolean;
}> {
  const [pedido] = await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.id, input.pedidoId))
    .limit(1);
  if (!pedido) throw new ValidationError('Pedido não encontrado.');
  if (!input.isAdm && input.clienteId && pedido.clienteId !== input.clienteId) {
    throw new ValidationError('Este pedido pertence a outro cliente.');
  }

  const list = await loadJsonConfigArray<OrderMercadoPagoPayment>(
    db,
    ORDER_MP_PAYMENTS_CONFIG_KEY
  );
  const latest = list.find((item) => item.pedidoId === pedido.id) ?? null;

  if (!latest) {
    return { pedido, payment: null, approvedNow: false };
  }
  if (
    latest.status === 'APROVADO' &&
    pedido.pixConfirmado &&
    pedido.status !== 'AGUARDANDO_CONFIRMACAO'
  ) {
    return { pedido, payment: latest, approvedNow: false };
  }
  if (latest.status !== 'PENDENTE' || !isValidMercadoPagoPaymentId(latest.mpPaymentId)) {
    return { pedido, payment: latest, approvedNow: false };
  }

  const cfg = await getMercadoPagoRuntimeConfig();
  const token = latest.modo === 'REAL' ? cfg.prodToken : cfg.testToken;
  if (!token) {
    return { pedido, payment: latest, approvedNow: false };
  }

  let mp;
  try {
    mp = await getMercadoPagoPayment({
      accessToken: token,
      mpPaymentId: latest.mpPaymentId,
    });
  } catch {
    return { pedido, payment: latest, approvedNow: false };
  }

  if (mp.status === 'approved') {
    const expectedCents = Math.max(
      0,
      toCents(pedido.valorTotal) - toCents(pedido.creditoUsado)
    );
    const parcelas = Math.max(1, Math.min(12, Math.round(Number(pedido.parcelasCartao ?? 1) || 1)));
    const expectedInstallmentCents =
      parcelas > 1
        ? toCents(computeCardInstallmentDetails(expectedCents / 100, parcelas).totalComJuros)
        : expectedCents;
    const mpAmountCents = toCents(mp.transactionAmount);
    const amountMatches =
      expectedCents === 0 ||
      Math.abs(expectedCents - mpAmountCents) <= 2 ||
      Math.abs(expectedInstallmentCents - mpAmountCents) <= 2;
    const extRef = String(mp.externalReference || '').trim();
    const refMatches = !extRef || extRef === `pedido_${pedido.id}`;
    if (!amountMatches || !refMatches) {
      return {
        pedido,
        payment: { ...latest, mpStatus: mp.status, mpStatusDetail: mp.statusDetail },
        approvedNow: false,
      };
    }
    const realMetodo: 'PIX' | 'CARTAO' =
      resolveFormaPagamentoFromMercadoPago(mp.paymentTypeId, mp.paymentMethodId) ??
      latest.metodo;
    const res = await approveOrderPaymentInternal({
      pedidoId: pedido.id,
      mpPaymentId: latest.mpPaymentId,
      mpStatus: mp.status,
      metodo: realMetodo,
      modo: latest.modo,
      reasonLabel:
        latest.modo === 'TESTE'
          ? `${realMetodo} Mercado Pago (Modo Teste)`
          : `${realMetodo} Mercado Pago`,
    });
    const updatedPayment: OrderMercadoPagoPayment = {
      ...latest,
      metodo: realMetodo,
      paymentMethodId: mp.paymentMethodId || latest.paymentMethodId,
      status: 'APROVADO',
      mpStatus: mp.status,
      mpStatusDetail: mp.statusDetail,
      atualizadoEm: new Date().toISOString(),
      aprovadoEm: latest.aprovadoEm || new Date().toISOString(),
    };
    return { pedido: res.pedido, payment: updatedPayment, approvedNow: res.approvedNow };
  }

  if (mp.isRefunded) {
    const nowIso = new Date().toISOString();
    const refundedAmount =
      mp.transactionAmountRefunded > 0 ? mp.transactionAmountRefunded : mp.transactionAmount;
    const refundId = mp.refundId || `MP_REFUNDED_${latest.mpPaymentId}`;
    const refundedAt = mp.refundDate || nowIso;
    const updatedPayment: OrderMercadoPagoPayment = {
      ...latest,
      status: 'CANCELADO',
      mpStatus: mp.status,
      mpStatusDetail: mp.statusDetail || 'refunded',
      rejectionMessage: 'Pagamento reembolsado no Mercado Pago.',
      atualizadoEm: nowIso,
    };
    await upsertOrderMpPaymentRecord(updatedPayment);
    const [updatedPedido] = await db
      .update(pedidos)
      .set({ status: 'REEMBOLSADO', updatedAt: new Date() })
      .where(eq(pedidos.id, pedido.id))
      .returning();
    await recordConfirmedMpRefund({
      mpPaymentId: latest.mpPaymentId,
      pedidoId: pedido.id,
      refundId,
      amount: refundedAmount,
      mpStatus: mp.status,
      refundedAt,
      source: 'ORDER_STATUS_SYNC',
    });
    await syncFirestorePedidoRefundedServer({
      mpPaymentId: latest.mpPaymentId,
      pedidoId: pedido.id,
      refundId,
      amount: refundedAmount,
      refundedAt,
      actorLabel: 'Mercado Pago (Sincronização)',
    });
    return { pedido: updatedPedido ?? pedido, payment: updatedPayment, approvedNow: false };
  }

  if (mp.status === 'rejected' || mp.status === 'cancelled') {
    const nextStatus = mp.status === 'rejected' ? 'RECUSADO' : 'CANCELADO';
    const updatedPayment: OrderMercadoPagoPayment = {
      ...latest,
      status: nextStatus,
      mpStatus: mp.status,
      mpStatusDetail: mp.statusDetail,
      rejectionMessage:
        mp.status === 'rejected'
          ? translateMercadoPagoRejection(mp.statusDetail)
          : 'Pagamento cancelado ou expirado. Gere uma nova cobrança para tentar novamente.',
      atualizadoEm: new Date().toISOString(),
    };
    await upsertOrderMpPaymentRecord(updatedPayment);
    return { pedido, payment: updatedPayment, approvedNow: false };
  }

  if (
    latest.expiraEm &&
    Number.isFinite(Date.parse(latest.expiraEm)) &&
    Date.now() > Date.parse(latest.expiraEm)
  ) {
    const expiredPayment: OrderMercadoPagoPayment = {
      ...latest,
      status: 'CANCELADO',
      mpStatus: 'expired',
      mpStatusDetail: mp.statusDetail || 'expired',
      rejectionMessage: 'PIX expirado (prazo de 30 minutos encerrado). Gere um novo PIX para pagar.',
      atualizadoEm: new Date().toISOString(),
    };
    await upsertOrderMpPaymentRecord(expiredPayment);
    return { pedido, payment: expiredPayment, approvedNow: false };
  }

  return {
    pedido,
    payment: { ...latest, mpStatus: mp.status, mpStatusDetail: mp.statusDetail },
    approvedNow: false,
  };
}

export async function handleMercadoPagoWebhookPayment(
  mpPaymentIdRaw: string
): Promise<{ matched: boolean; creditedNow: boolean; status?: string }> {
  const mpPaymentId = String(mpPaymentIdRaw || '').trim();
  if (!isValidMercadoPagoPaymentId(mpPaymentId)) {
    return { matched: false, creditedNow: false };
  }

  const [orderList, topUpList, cfg] = await Promise.all([
    loadJsonConfigArray<OrderMercadoPagoPayment>(db, ORDER_MP_PAYMENTS_CONFIG_KEY),
    loadJsonConfigArray<WalletTopUpPayment>(db, WALLET_TOPUPS_CONFIG_KEY),
    getMercadoPagoRuntimeConfig(),
  ]);

  const orderTarget = orderList.find((p) => p.mpPaymentId === mpPaymentId);
  let topUpTarget = topUpList.find((p) => p.mpPaymentId === mpPaymentId);

  const tokensToTry = [
    orderTarget ? (orderTarget.modo === 'REAL' ? cfg.prodToken : cfg.testToken) : '',
    topUpTarget ? (topUpTarget.modo === 'REAL' ? cfg.prodToken : cfg.testToken) : '',
    cfg.activeToken,
    cfg.prodToken,
    cfg.testToken,
  ].filter(Boolean);
  const uniqueTokens = Array.from(new Set(tokensToTry));

  let mp = null;
  let usedMode: MercadoPagoMode = orderTarget?.modo ?? topUpTarget?.modo ?? cfg.mode;
  for (const token of uniqueTokens) {
    try {
      mp = await getMercadoPagoPayment({ accessToken: token, mpPaymentId });
      usedMode = token === cfg.prodToken ? 'REAL' : 'TESTE';
      break;
    } catch {
      // ignora erro de consulta e tenta próximo token configurado
    }
  }

  if (!mp) {
    return { matched: false, creditedNow: false };
  }

  // 1. Confirmação ou REEMBOLSO de PEDIDO (external_reference: pedido_<id> ou encontrado em orderList)
  const extRef = String(mp.externalReference || '').trim();
  const refPedidoMatch = extRef.match(/^pedido_(\d+)$/);
  const matchedPedidoId = orderTarget?.pedidoId ?? (refPedidoMatch ? Number(refPedidoMatch[1]) : null);

  // 1a. Tratamento oficial de WEBHOOK DE REEMBOLSO do Mercado Pago (funciona tanto para PostgreSQL quanto para pedidos no Firestore!)
  if (mp.isRefunded) {
    const nowIso = new Date().toISOString();
    const refundedAmount =
      mp.transactionAmountRefunded > 0 ? mp.transactionAmountRefunded : mp.transactionAmount;
    const refundId = mp.refundId || `MP_REFUNDED_${mpPaymentId}`;
    const refundedAt = mp.refundDate || nowIso;

    const metodo: 'PIX' | 'CARTAO' =
      resolveFormaPagamentoFromMercadoPago(mp.paymentTypeId, mp.paymentMethodId) ??
      orderTarget?.metodo ??
      'PIX';

    // Sempre registra o reembolso confirmado no banco do servidor para sincronização imediata com o painel ADM
    await recordConfirmedMpRefund({
      mpPaymentId,
      pedidoId: matchedPedidoId,
      refundId,
      amount: refundedAmount,
      mpStatus: mp.status,
      refundedAt,
      source: 'WEBHOOK_MP',
    });

    if (matchedPedidoId && Number.isInteger(matchedPedidoId) && matchedPedidoId > 0) {
      const baseRecord: OrderMercadoPagoPayment = orderTarget ?? {
        pedidoId: matchedPedidoId,
        mpPaymentId,
        metodo,
        modo: usedMode,
        status: 'APROVADO',
        mpStatus: mp.status,
        valor: mp.transactionAmount,
        criadoEm: nowIso,
        atualizadoEm: nowIso,
      };
      await upsertOrderMpPaymentRecord({
        ...baseRecord,
        status: 'CANCELADO',
        mpStatus: mp.status,
        mpStatusDetail: mp.statusDetail || 'refunded',
        rejectionMessage: 'Pagamento reembolsado pelo Mercado Pago.',
        atualizadoEm: nowIso,
      }).catch(() => {});

      const [pedidoRow] = await db
        .select()
        .from(pedidos)
        .where(eq(pedidos.id, matchedPedidoId))
        .limit(1);
      if (pedidoRow && pedidoRow.status !== 'REEMBOLSADO') {
        await db
          .update(pedidos)
          .set({
            status: 'REEMBOLSADO',
            updatedAt: new Date(),
          })
          .where(eq(pedidos.id, matchedPedidoId))
          .catch(() => {});
        if (pedidoRow.clienteId) {
          await createNotificacao({
            portal: 'CLIENTE',
            targetId: pedidoRow.clienteId,
            titulo: `Pedido #${matchedPedidoId} cancelado e reembolsado`,
            mensagem: `Pedido cancelado e valor reembolsado para a mesma forma de pagamento (R$ ${refundedAmount
              .toFixed(2)
              .replace('.', ',')}).`,
          }).catch(() => {});
        }
      }
    }

    // Sincroniza diretamente no Firestore (inclusive quando o pedido só existe no Firestore)
    const fsSync = await syncFirestorePedidoRefundedServer({
      mpPaymentId,
      pedidoId: matchedPedidoId,
      refundId,
      amount: refundedAmount,
      refundedAt,
      actorLabel: 'Mercado Pago (Webhook)',
      motivo: 'Reembolso confirmado via webhook do Mercado Pago',
    });

    if (fsSync.pedidoId && !matchedPedidoId) {
      await recordConfirmedMpRefund({
        mpPaymentId,
        pedidoId: fsSync.pedidoId,
        refundId,
        amount: refundedAmount,
        mpStatus: mp.status,
        refundedAt,
        source: 'WEBHOOK_MP',
      });
    }

    return { matched: true, creditedNow: false, status: mp.status };
  }

  if (matchedPedidoId && Number.isInteger(matchedPedidoId) && matchedPedidoId > 0) {
    const [pedidoRow] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, matchedPedidoId))
      .limit(1);
    if (!pedidoRow) {
      return { matched: false, creditedNow: false, status: mp.status };
    }

    const expectedCents = Math.max(
      0,
      toCents(pedidoRow.valorTotal) - toCents(pedidoRow.creditoUsado)
    );
    const parcelas = Math.max(1, Math.min(12, Math.round(Number(pedidoRow.parcelasCartao ?? 1) || 1)));
    const expectedInstallmentCents =
      parcelas > 1
        ? toCents(computeCardInstallmentDetails(expectedCents / 100, parcelas).totalComJuros)
        : expectedCents;
    const mpAmountCents = toCents(mp.transactionAmount);
    const amountMatches =
      expectedCents === 0 ||
      Math.abs(expectedCents - mpAmountCents) <= 2 ||
      Math.abs(expectedInstallmentCents - mpAmountCents) <= 2;

    // Prioriza sempre o método real devolvido pelo Mercado Pago (payment_type_id / payment_method_id)
    const metodo: 'PIX' | 'CARTAO' =
      resolveFormaPagamentoFromMercadoPago(mp.paymentTypeId, mp.paymentMethodId) ??
      orderTarget?.metodo ??
      'PIX';

    if (mp.status === 'approved' && amountMatches) {
      const res = await approveOrderPaymentInternal({
        pedidoId: matchedPedidoId,
        mpPaymentId,
        mpStatus: mp.status,
        metodo,
        modo: usedMode,
        reasonLabel:
          usedMode === 'TESTE'
            ? `Webhook ${metodo} Mercado Pago (Modo Teste)`
            : `Webhook ${metodo} Mercado Pago`,
      });
      return { matched: true, creditedNow: res.approvedNow, status: mp.status };
    }

    if (mp.status === 'rejected' || mp.status === 'cancelled') {
      const nowIso = new Date().toISOString();
      const baseRecord: OrderMercadoPagoPayment = orderTarget ?? {
        pedidoId: matchedPedidoId,
        mpPaymentId,
        metodo,
        modo: usedMode,
        status: 'PENDENTE',
        mpStatus: mp.status,
        valor: mp.transactionAmount,
        criadoEm: nowIso,
        atualizadoEm: nowIso,
      };
      await upsertOrderMpPaymentRecord({
        ...baseRecord,
        status: mp.status === 'rejected' ? 'RECUSADO' : 'CANCELADO',
        mpStatus: mp.status,
        mpStatusDetail: mp.statusDetail,
        rejectionMessage:
          mp.status === 'rejected'
            ? translateMercadoPagoRejection(mp.statusDetail)
            : 'Pagamento cancelado ou expirado.',
        atualizadoEm: nowIso,
      });
      if (pedidoRow.clienteId) {
        await createNotificacao({
          portal: 'CLIENTE',
          targetId: pedidoRow.clienteId,
          titulo: `Pagamento recusado · Pedido #${matchedPedidoId}`,
          mensagem:
            'Seu pagamento foi recusado ou expirado. Abra o pedido para tentar novamente.',
        }).catch(() => {});
      }
      return { matched: true, creditedNow: false, status: mp.status };
    }

    return { matched: true, creditedNow: false, status: mp.status };
  }

  // 2. Confirmação de RECARGA DE SALDO BTM (external_reference: topup_...)
  if (!topUpTarget && extRef) {
    topUpTarget = topUpList.find((p) => p.id === extRef);
  }
  if (!topUpTarget) {
    return { matched: false, creditedNow: false, status: mp.status };
  }

  if (mp.status === 'approved') {
    const expectedTopUpCents = toCents(topUpTarget.valor);
    const mpAmountCents = toCents(mp.transactionAmount);
    const topUpAmountMatches =
      expectedTopUpCents > 0 && Math.abs(expectedTopUpCents - mpAmountCents) <= 2;
    const topUpRefMatches =
      !extRef || extRef === topUpTarget.id || extRef === `recarga_${topUpTarget.id}`;
    if (!topUpAmountMatches || !topUpRefMatches) {
      return { matched: true, creditedNow: false, status: mp.status };
    }
    const res = await approveAndCreditWalletTopUp({
      paymentId: topUpTarget.id,
      mpStatus: mp.status,
      reasonLabel:
        topUpTarget.modo === 'TESTE'
          ? 'Webhook Mercado Pago (Modo Teste)'
          : 'Webhook Mercado Pago',
    });
    return { matched: true, creditedNow: res.creditedNow, status: mp.status };
  }

  return { matched: true, creditedNow: false, status: mp.status };
}

export async function confirmWalletTopUpPix(input: {
  paymentId: string;
  clienteId?: number | null;
  isAdm?: boolean;
}): Promise<{ payment: WalletTopUpPayment; novoSaldo?: string; creditedNow: boolean }> {
  return syncWalletTopUpStatus(input);
}


