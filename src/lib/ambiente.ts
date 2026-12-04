export type AmbienteSistema = 'PRODUÇÃO' | 'DESENVOLVIMENTO';

function resolveAmbiente(): AmbienteSistema {
  const raw = String(process.env.AMBIENTE ?? 'PRODUÇÃO')
    .trim()
    .toUpperCase();
  if (raw === 'DESENVOLVIMENTO' || raw === 'DEV') {
    return 'DESENVOLVIMENTO';
  }
  return 'PRODUÇÃO';
}

export const AMBIENTE: AmbienteSistema = resolveAmbiente();
export const IS_PRODUCAO: boolean = AMBIENTE === 'PRODUÇÃO';

export function assertPermiteCodigoDeExemploOuTeste(operacao: string): void {
  if (IS_PRODUCAO) {
    throw new Error(
      `Operação bloqueada em AMBIENTE = PRODUÇÃO: "${operacao}" é proibida. Apenas dados reais cadastrados manualmente são permitidos.`
    );
  }
}
