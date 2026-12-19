import { eq, like } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { configuracoes, entregadores, lojas } from '../db/schema.ts';
import { logRegistro, ValidationError } from '../db/repository.ts';
import { createNotificacao } from '../db/gfood-repository.ts';
import {
  SIGNATURE_REVIEW_CONFIG_PREFIX,
  type SignatureReviewPortal,
  type SignatureReviewRecord,
  type SignatureReviewStatus,
} from '../types/btm.ts';

const ALLOWED_IMAGE_DATA_URL_RE =
  /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=\s]+$/i;
const ALLOWED_DOC_DATA_URL_RE =
  /^data:(image\/(jpeg|jpg|png|webp)|application\/pdf);base64,[A-Za-z0-9+/=\s]+$/i;

const MAX_IMAGE_DATA_URL_LEN = 2_800_000;
const MAX_DOC_DATA_URL_LEN = 3_600_000;

export function makeSignatureReviewKey(
  portal: SignatureReviewPortal,
  targetId: number
): string {
  return `${SIGNATURE_REVIEW_CONFIG_PREFIX}${portal}_${targetId}`;
}

export function validateUploadedDataUrl(
  raw: unknown,
  options: { allowPdf: boolean; label: string; required?: boolean }
): string {
  const value = String(raw ?? '').trim();
  if (!value) {
    if (options.required) {
      throw new ValidationError(`Envie o arquivo obrigatório: ${options.label}.`);
    }
    return '';
  }

  const regex = options.allowPdf
    ? ALLOWED_DOC_DATA_URL_RE
    : ALLOWED_IMAGE_DATA_URL_RE;
  if (!regex.test(value)) {
    throw new ValidationError(
      options.allowPdf
        ? `${options.label}: formato inválido. Envie PDF, JPG, PNG ou WEBP.`
        : `${options.label}: formato inválido. Envie JPG, PNG ou WEBP.`
    );
  }

  const maxLen = options.allowPdf ? MAX_DOC_DATA_URL_LEN : MAX_IMAGE_DATA_URL_LEN;
  if (value.length > maxLen) {
    throw new ValidationError(
      `${options.label}: arquivo muito grande. Reduza o tamanho e tente novamente.`
    );
  }

  return value;
}

export function sanitizeFileName(raw: unknown, fallback: string): string {
  const clean = String(raw ?? '')
    .replace(/[^\w.\-() ]+/g, '')
    .trim()
    .slice(0, 120);
  return clean || fallback;
}

export async function saveSignatureReviewRecord(
  record: SignatureReviewRecord
): Promise<SignatureReviewRecord> {
  const key = makeSignatureReviewKey(record.portal, record.targetId);
  const serialized = JSON.stringify(record);
  await db
    .insert(configuracoes)
    .values({
      chave: key,
      valor: serialized,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: {
        valor: serialized,
        updatedAt: new Date(),
      },
    });
  return record;
}

export async function getSignatureReviewForEntity(
  portal: SignatureReviewPortal,
  targetId: number
): Promise<SignatureReviewRecord> {
  const key = makeSignatureReviewKey(portal, targetId);
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, key))
    .limit(1);

  if (row?.valor) {
    try {
      const parsed = JSON.parse(row.valor) as SignatureReviewRecord;
      if (parsed && parsed.portal === portal && parsed.targetId === targetId) {
        return parsed;
      }
    } catch {
      // fall through to default
    }
  }

  // Legacy accounts created before signature review flow default to APROVADO (Pronto para uso),
  // except stores explicitly marked aprovadoAdm === false.
  const nowIso = new Date().toISOString();
  if (portal === 'LOJA') {
    const [loja] = await db
      .select()
      .from(lojas)
      .where(eq(lojas.id, targetId))
      .limit(1);
    const status: SignatureReviewStatus =
      loja && loja.aprovadoAdm === false ? 'EM_ANALISE' : 'APROVADO';
    return {
      portal: 'LOJA',
      targetId,
      status,
      nome: loja?.nome || '',
      email: loja?.email || '',
      documento: loja?.documento || '',
      logoDataUrl: loja?.imagemUrl || '',
      submittedAt: loja?.createdAt?.toISOString() || nowIso,
      updatedAt: nowIso,
    };
  }

  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, targetId))
    .limit(1);

  return {
    portal: 'ENTREGADOR',
    targetId,
    status: 'APROVADO',
    nome: ent?.nome || '',
    email: ent?.email || '',
    documento: ent?.cpf || '',
    telefone: ent?.telefone || '',
    tipoVeiculo: ent?.tipoVeiculo || ent?.veiculo || '',
    fotoRosto: ent?.fotoRosto || '',
    submittedAt: ent?.createdAt?.toISOString() || nowIso,
    updatedAt: nowIso,
  };
}

export async function listAllSignatureReviewsForAdm(): Promise<
  SignatureReviewRecord[]
> {
  const [rows, allLojas, allEntregadores] = await Promise.all([
    db
      .select()
      .from(configuracoes)
      .where(like(configuracoes.chave, `${SIGNATURE_REVIEW_CONFIG_PREFIX}%`)),
    db.select().from(lojas),
    db.select().from(entregadores),
  ]);

  const lojaMap = new Map(allLojas.map((l) => [l.id, l]));
  const entMap = new Map(allEntregadores.map((e) => [e.id, e]));

  const records: SignatureReviewRecord[] = [];
  for (const row of rows) {
    try {
      const parsed = JSON.parse(row.valor) as SignatureReviewRecord;
      if (!parsed || !parsed.portal || !parsed.targetId) continue;
      if (parsed.portal === 'LOJA') {
        const l = lojaMap.get(parsed.targetId);
        if (!l) continue;
        records.push({
          ...parsed,
          nome: l.nome || parsed.nome,
          email: l.email || parsed.email,
          documento: l.documento || parsed.documento,
          logoDataUrl: parsed.logoDataUrl || l.imagemUrl || '',
        });
      } else if (parsed.portal === 'ENTREGADOR') {
        const e = entMap.get(parsed.targetId);
        if (!e) continue;
        records.push({
          ...parsed,
          nome: e.nome || parsed.nome,
          email: e.email || parsed.email,
          documento: e.cpf || parsed.documento,
          telefone: e.telefone || parsed.telefone,
          tipoVeiculo: e.tipoVeiculo || parsed.tipoVeiculo,
          fotoRosto: parsed.fotoRosto || e.fotoRosto || '',
        });
      }
    } catch {
      // skip malformed entry
    }
  }

  const orderWeight: Record<SignatureReviewStatus, number> = {
    EM_ANALISE: 0,
    PENDENCIA_ASSINATURA: 1,
    APROVADO: 2,
  };

  return records.sort((a, b) => {
    const wa = orderWeight[a.status] ?? 9;
    const wb = orderWeight[b.status] ?? 9;
    if (wa !== wb) return wa - wb;
    return (
      new Date(b.updatedAt || b.submittedAt || 0).getTime() -
      new Date(a.updatedAt || a.submittedAt || 0).getTime()
    );
  });
}

export async function resubmitSignatureDocuments(params: {
  portal: SignatureReviewPortal;
  targetId: number;
  termoAssinadoDataUrl?: string;
  termoAssinadoNome?: string;
  rgIdentidadeDataUrl?: string;
  rgIdentidadeNome?: string;
  cnhArquivoDataUrl?: string;
  cnhArquivoNome?: string;
  crlvArquivoDataUrl?: string;
  crlvArquivoNome?: string;
}): Promise<SignatureReviewRecord> {
  const existing = await getSignatureReviewForEntity(
    params.portal,
    params.targetId
  );

  const nextTermo = params.termoAssinadoDataUrl
    ? validateUploadedDataUrl(params.termoAssinadoDataUrl, {
        allowPdf: true,
        label: 'Termo assinado',
        required: true,
      })
    : existing.termoAssinadoDataUrl || '';

  if (!nextTermo) {
    throw new ValidationError('Envie o Termo assinado (PDF ou foto).');
  }

  const nextRg = params.rgIdentidadeDataUrl
    ? validateUploadedDataUrl(params.rgIdentidadeDataUrl, {
        allowPdf: true,
        label: 'RG ou Identidade',
      })
    : existing.rgIdentidadeDataUrl || '';

  if (params.portal === 'LOJA' && !nextRg) {
    throw new ValidationError(
      'Envie o RG ou Identidade do proprietário/representante para conferir a assinatura.'
    );
  }

  const nextCnh = params.cnhArquivoDataUrl
    ? validateUploadedDataUrl(params.cnhArquivoDataUrl, {
        allowPdf: true,
        label: 'CNH',
      })
    : existing.cnhArquivoDataUrl || '';

  const nextCrlv = params.crlvArquivoDataUrl
    ? validateUploadedDataUrl(params.crlvArquivoDataUrl, {
        allowPdf: true,
        label: 'CRLV',
      })
    : existing.crlvArquivoDataUrl || '';

  if (
    params.portal === 'ENTREGADOR' &&
    (String(existing.tipoVeiculo || '').toUpperCase() === 'MOTO' ||
      String(existing.tipoVeiculo || '').toUpperCase() === 'CARRO') &&
    (!nextCnh || !nextCrlv)
  ) {
    throw new ValidationError('Para entregador de Moto ou Carro, envie CNH e CRLV.');
  }

  const nowIso = new Date().toISOString();
  const updated: SignatureReviewRecord = {
    ...existing,
    status: 'EM_ANALISE',
    motivoPendencia: '',
    termoAssinadoDataUrl: nextTermo,
    termoAssinadoNome: params.termoAssinadoDataUrl
      ? sanitizeFileName(params.termoAssinadoNome, 'termo_assinado.pdf')
      : existing.termoAssinadoNome,
    rgIdentidadeDataUrl: nextRg || undefined,
    rgIdentidadeNome: params.rgIdentidadeDataUrl
      ? sanitizeFileName(params.rgIdentidadeNome, 'rg_identidade.jpg')
      : existing.rgIdentidadeNome,
    cnhArquivoDataUrl: nextCnh || undefined,
    cnhArquivoNome: params.cnhArquivoDataUrl
      ? sanitizeFileName(params.cnhArquivoNome, 'cnh.jpg')
      : existing.cnhArquivoNome,
    crlvArquivoDataUrl: nextCrlv || undefined,
    crlvArquivoNome: params.crlvArquivoDataUrl
      ? sanitizeFileName(params.crlvArquivoNome, 'crlv.jpg')
      : existing.crlvArquivoNome,
    updatedAt: nowIso,
  };

  await saveSignatureReviewRecord(updated);

  if (params.portal === 'LOJA') {
    await db
      .update(lojas)
      .set({ aprovadoAdm: false })
      .where(eq(lojas.id, params.targetId));
  }

  await logRegistro(
    'ANALISE_ASSINATURA',
    `${params.portal} #${params.targetId} (${updated.nome || 'Parceiro'}) reenviou documentos para análise de assinatura.`
  );

  await createNotificacao({
    portal: 'ADM',
    titulo: `Documentos reenviados (${params.portal})`,
    mensagem: `${updated.nome || params.portal} reenviou o termo assinado e documentos para conferência no ADM.`,
  });

  return updated;
}

export async function decideSignatureReviewByAdm(params: {
  portal: SignatureReviewPortal;
  targetId: number;
  status: SignatureReviewStatus;
  motivoPendencia?: string;
  reviewedBy: string;
}): Promise<SignatureReviewRecord> {
  if (
    params.status !== 'EM_ANALISE' &&
    params.status !== 'APROVADO' &&
    params.status !== 'PENDENCIA_ASSINATURA'
  ) {
    throw new ValidationError('Status de análise de assinatura inválido.');
  }

  const existing = await getSignatureReviewForEntity(
    params.portal,
    params.targetId
  );
  const nowIso = new Date().toISOString();
  const cleanMotivo =
    params.status === 'PENDENCIA_ASSINATURA'
      ? String(params.motivoPendencia ?? '').trim().slice(0, 400) ||
        'Assinatura ou documento precisa ser conferido. Reenvie o termo assinado e o documento legível.'
      : '';

  const updated: SignatureReviewRecord = {
    ...existing,
    status: params.status,
    motivoPendencia: cleanMotivo,
    updatedAt: nowIso,
    reviewedAt: nowIso,
    reviewedBy: params.reviewedBy,
  };

  await saveSignatureReviewRecord(updated);

  if (params.portal === 'LOJA') {
    await db
      .update(lojas)
      .set({
        aprovadoAdm: params.status === 'APROVADO',
      })
      .where(eq(lojas.id, params.targetId));
  }

  const label =
    params.status === 'APROVADO'
      ? 'PRONTO PARA USO (Aprovado)'
      : params.status === 'PENDENCIA_ASSINATURA'
      ? 'PENDÊNCIA DE ASSINATURA'
      : 'EM ANÁLISE';

  await logRegistro(
    'ANALISE_ASSINATURA',
    `ADM ${params.reviewedBy} definiu ${params.portal} #${params.targetId} (${
      updated.nome || 'Parceiro'
    }) como ${label}.${cleanMotivo ? ` Motivo: ${cleanMotivo}` : ''}`
  );

  await createNotificacao({
    portal: params.portal,
    targetId: params.targetId,
    titulo:
      params.status === 'APROVADO'
        ? 'Cadastro aprovado — Pronto para uso!'
        : params.status === 'PENDENCIA_ASSINATURA'
        ? 'Pendência de assinatura no seu cadastro'
        : 'Cadastro em análise de assinatura',
    mensagem:
      params.status === 'APROVADO'
        ? 'Sua assinatura e documentos foram conferidos. Seu aplicativo BTMFood está pronto para uso!'
        : params.status === 'PENDENCIA_ASSINATURA'
        ? cleanMotivo
        : 'Sua documentação voltou para análise de assinatura.',
  });

  return updated;
}
