import { relations } from 'drizzle-orm';
import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export interface MenuCustomizationOption {
  id: string;
  nome: string;
  precoAdicional: number;
  pesoKg?: number;
}

export interface MenuItem {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoriaCardapio?: string;
  pesoKg?: number;
  imagemUrl?: string;
  modoMontagem?: 'MONTADO' | 'CLIENTE_MONTA';
  opcoesMontagem?: MenuCustomizationOption[];
  pausado?: boolean;
}

export interface OrderItem {
  nome: string;
  qtd: number;
  preco: number;
  pesoKg?: number;
  montagemEscolha?: string;
}

export type ClimaDeclaracaoTipo = '' | 'TEMPO_BOM' | 'MAU_TEMPO';

export interface PedidoClimaEvento {
  id: string;
  papel: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'SISTEMA';
  autorNome: string;
  declaracao: string;
  descricao: string;
  registradoEm: string;
}

export interface PedidoClimaIncidente {
  reportadoPor: string;
  mensagem: string;
  reportadoEm: string;
  responsavel: 'ENTREGADOR' | 'CLIENTE' | 'LOJA' | 'CLIMA';
  resumoResponsabilidade: string;
  clienteTravadoEstradaChao?: boolean;
}

export interface PedidoClimaRegistro {
  clienteTipoEndereco: 'ESTRADA_DE_CHAO' | 'ZONA_URBANA';
  clienteNome: string;
  clienteDeclaradoEm: string;
  lojaClima: ClimaDeclaracaoTipo;
  lojaNome: string;
  lojaDeclaradoEm: string | null;
  entregadorClima: ClimaDeclaracaoTipo;
  entregadorNome: string | null;
  entregadorDeclaradoEm: string | null;
  openMeteoChuvaForte: boolean;
  openMeteoResumo: string;
  openMeteoConsultadoEm: string;
  incidenteBarro?: PedidoClimaIncidente | null;
  eventos: PedidoClimaEvento[];
}

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  nome: text('nome').notNull().default(''),
  role: text('role').notNull().default('admin'),
  portal: text('portal').notNull().default('CLIENTE'),
  emailVerificado: boolean('email_verificado').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const lojas = pgTable('lojas', {
  id: serial('id').primaryKey(),
  nome: text('nome').notNull(),
  categoria: text('categoria').notNull(),
  categoriaOutro: text('categoria_outro').notNull().default(''),
  aprovadoAdm: boolean('aprovado_adm').notNull().default(true),
  imagemUrl: text('imagem_url').notNull(),
  endereco: text('endereco').notNull(),
  cidade: text('cidade').notNull().default(''),
  estado: text('estado').notNull().default(''),
  lat: doublePrecision('lat').notNull().default(-20.7631),
  lng: doublePrecision('lng').notNull().default(-41.5331),
  tempoEntrega: text('tempo_entrega').notNull().default('25-35 min'),
  taxaEntrega: numeric('taxa_entrega', { precision: 10, scale: 2 }).notNull().default('5.00'),
  comissaoPct: numeric('comissao_pct', { precision: 5, scale: 2 }).notNull().default('0.00'),
  saldoReceber: numeric('saldo_receber', { precision: 10, scale: 2 }).notNull().default('0.00'),
  saldoDevedor: numeric('saldo_devedor', { precision: 10, scale: 2 }).notNull().default('0.00'),
  totalPago: numeric('total_pago', { precision: 10, scale: 2 }).notNull().default('0.00'),
  ativa: boolean('ativa').notNull().default(true),
  climaDeclarado: text('clima_declarado').notNull().default(''), // '' | 'TEMPO_BOM' | 'MAU_TEMPO'
  climaDeclaradoEm: timestamp('clima_declarado_em'),
  usaEntregadorProprio: boolean('usa_entregador_proprio').notNull().default(false),
  limitePesoKg: doublePrecision('limite_peso_kg'),
  planoMensalista: boolean('plano_mensalista').notNull().default(false),
  documento: text('documento').notNull().default(''),
  email: text('email').notNull().default(''),
  emailVerificado: boolean('email_verificado').notNull().default(false),
  senhaHash: text('senha_hash').notNull().default(''),
  termosAceitosEm: timestamp('termos_aceitos_em'),
  chavePix: text('chave_pix').notNull().default(''),
  cardapio: jsonb('cardapio').$type<MenuItem[]>().notNull().default([]),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const entregadores = pgTable('entregadores', {
  id: serial('id').primaryKey(),
  nome: text('nome').notNull(),
  telefone: text('telefone').notNull(),
  email: text('email').notNull().default(''),
  emailVerificado: boolean('email_verificado').notNull().default(false),
  senhaHash: text('senha_hash').notNull().default(''),
  termosAceitosEm: timestamp('termos_aceitos_em'),
  cpf: text('cpf').notNull(),
  cnh: text('cnh').notNull(),
  crlv: text('crlv').notNull(),
  pix: text('pix').notNull(),
  endereco: text('endereco').notNull().default(''),
  cidade: text('cidade').notNull().default(''),
  estado: text('estado').notNull().default(''),
  veiculo: text('veiculo').notNull().default('Moto'),
  tipoVeiculo: text('tipo_veiculo').notNull().default('MOTO'), // BICICLETA | BIKE_ELETRICA | MOTO | CARRO
  distanciaMaxKm: doublePrecision('distancia_max_km').notNull().default(7),
  fotoRosto: text('foto_rosto').notNull().default(''),
  dispositivosConfiaveis: jsonb('dispositivos_confiaveis')
    .$type<string[]>()
    .notNull()
    .default([]),
  tentativasFalhasSenha: integer('tentativas_falhas_senha').notNull().default(0),
  bloqueadoAte: timestamp('bloqueado_ate'),
  ultimoLoginEm: timestamp('ultimo_login_em'),
  ultimoDispositivo: text('ultimo_dispositivo').notNull().default(''),
  ultimoLoginLat: doublePrecision('ultimo_login_lat'),
  ultimoLoginLng: doublePrecision('ultimo_login_lng'),
  nivel: integer('nivel').notNull().default(1), // 1 | 2 | 3
  recusasSeguidas: integer('recusas_seguidas').notNull().default(0),
  aceitesSeguidos: integer('aceites_seguidos').notNull().default(0),
  escalatedCooldownCount: integer('escalated_cooldown_count').notNull().default(0),
  inativoAte: timestamp('inativo_ate'),
  naoDevolucoesCount: integer('nao_devolucoes_count').notNull().default(0),
  motivoSuspensao: text('motivo_suspensao').notNull().default(''),
  ultimaAtividadeEm: timestamp('ultima_atividade_em').defaultNow(),
  avisoInatividadeEm: timestamp('aviso_inatividade_em'),
  codigoSemCameraHash: text('codigo_sem_camera_hash').notNull().default(''),
  codigoSemCameraExpiraEm: timestamp('codigo_sem_camera_expira_em'),
  status: text('status').notNull().default('RESERVA'), // RESERVA | OFFLINE | ONLINE | EM_ROTA
  climaDeclarado: text('clima_declarado').notNull().default(''), // '' | 'TEMPO_BOM' | 'MAU_TEMPO'
  climaDeclaradoEm: timestamp('clima_declarado_em'),
  gpsAtivo: boolean('gps_ativo').notNull().default(false),
  lat: doublePrecision('lat'),
  lng: doublePrecision('lng'),
  gpsUpdatedAt: timestamp('gps_updated_at'),
  saldoReceber: numeric('saldo_receber', { precision: 10, scale: 2 }).notNull().default('0.00'),
  saldoDevedor: numeric('saldo_devedor', { precision: 10, scale: 2 }).notNull().default('0.00'),
  totalPago: numeric('total_pago', { precision: 10, scale: 2 }).notNull().default('0.00'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const entregadorLogins = pgTable('entregador_logins', {
  id: serial('id').primaryKey(),
  entregadorId: integer('entregador_id').references(() => entregadores.id, {
    onDelete: 'set null',
  }),
  email: text('email').notNull(),
  nome: text('nome').notNull().default(''),
  deviceId: text('device_id').notNull().default(''),
  deviceInfo: text('device_info').notNull().default(''),
  ipAddress: text('ip_address').notNull().default(''),
  lat: doublePrecision('lat'),
  lng: doublePrecision('lng'),
  localizacaoTexto: text('localizacao_texto').notNull().default(''),
  novoDispositivo: boolean('novo_dispositivo').notNull().default(false),
  rostoReconhecido: boolean('rosto_reconhecido').notNull().default(false),
  sucesso: boolean('sucesso').notNull().default(false),
  motivo: text('motivo').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const entregadorLockouts = pgTable('entregador_lockouts', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  tentativasFalhas: integer('tentativas_falhas').notNull().default(0),
  bloqueadoAte: timestamp('bloqueado_ate'),
  ultimoErroEm: timestamp('ultimo_erro_em'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const entregadorAlteracoesPendentes = pgTable(
  'entregador_alteracoes_pendentes',
  {
    id: serial('id').primaryKey(),
    entregadorId: integer('entregador_id')
      .references(() => entregadores.id, { onDelete: 'cascade' })
      .notNull(),
    email: text('email').notNull(),
    campo: text('campo').notNull(), // CPF | FOTO_ROSTO
    novoValor: text('novo_valor').notNull(),
    codeHash: text('code_hash').notNull(),
    expiresAt: timestamp('expires_at').notNull(),
    consumed: boolean('consumed').notNull().default(false),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  }
);

export const clientes = pgTable('clientes', {
  id: serial('id').primaryKey(),
  nome: text('nome').notNull(),
  telefone: text('telefone').notNull(),
  cpf: text('cpf').notNull().default(''),
  email: text('email').notNull().default(''),
  emailVerificado: boolean('email_verificado').notNull().default(false),
  senhaHash: text('senha_hash').notNull().default(''),
  termosAceitosEm: timestamp('termos_aceitos_em'),
  enderecoPadrao: text('endereco_padrao').notNull(),
  cidade: text('cidade').notNull().default(''),
  estado: text('estado').notNull().default(''),
  bloqueado: boolean('bloqueado').notNull().default(false),
  estradaDeChao: boolean('estrada_de_chao').notNull().default(false),
  estradaDeChaoTravada: boolean('estrada_de_chao_travada').notNull().default(false),
  estradaDeChaoTravadaEm: timestamp('estrada_de_chao_travada_em'),
  estradaDeChaoTravadaMotivo: text('estrada_de_chao_travada_motivo').notNull().default(''),
  cidadeCapital: boolean('cidade_capital').notNull().default(false),
  lat: doublePrecision('lat').notNull().default(-20.7652),
  lng: doublePrecision('lng').notNull().default(-41.5355),
  saldoCreditos: numeric('saldo_creditos', { precision: 10, scale: 2 }).notNull().default('0.00'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const colaboradores = pgTable('colaboradores', {
  id: serial('id').primaryKey(),
  nome: text('nome').notNull(),
  cargo: text('cargo').notNull(),
  username: text('username').notNull().default(''),
  cpf: text('cpf').notNull().default(''),
  endereco: text('endereco').notNull().default(''),
  email: text('email').notNull(),
  emailVerificado: boolean('email_verificado').notNull().default(false),
  senhaHash: text('senha_hash').notNull().default(''),
  senhaNumeric6Changed: boolean('senha_numeric_6_changed').notNull().default(false),
  isAdmin: boolean('is_admin').notNull().default(false),
  permissoes: jsonb('permissoes').$type<string[]>().notNull().default([]),
  telefone: text('telefone').notNull().default(''),
  ativo: boolean('ativo').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const emailVerificacoes = pgTable('email_verificacoes', {
  id: serial('id').primaryKey(),
  email: text('email').notNull(),
  tipo: text('tipo').notNull(), // USER | CLIENTE | ENTREGADOR | LOJA | ADM | PASSWORD_RESET
  targetId: integer('target_id'),
  codeHash: text('code_hash').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  consumed: boolean('consumed').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const pedidos = pgTable('pedidos', {
  id: serial('id').primaryKey(),
  lojaId: integer('loja_id')
    .references(() => lojas.id, { onDelete: 'cascade' })
    .notNull(),
  clienteId: integer('cliente_id').references(() => clientes.id, {
    onDelete: 'set null',
  }),
  entregadorId: integer('entregador_id').references(() => entregadores.id, {
    onDelete: 'set null',
  }),
  clienteNome: text('cliente_nome').notNull(),
  enderecoEntrega: text('endereco_entrega').notNull(),
  destinoLat: doublePrecision('destino_lat').notNull().default(-20.7652),
  destinoLng: doublePrecision('destino_lng').notNull().default(-41.5355),
  distanciaKm: doublePrecision('distancia_km').notNull().default(2),
  recusadoPorIds: jsonb('recusado_por_ids').$type<number[]>().notNull().default([]),
  itens: jsonb('itens').$type<OrderItem[]>().notNull(),
  subtotal: numeric('subtotal', { precision: 10, scale: 2 }).notNull(),
  taxaEntrega: numeric('taxa_entrega', { precision: 10, scale: 2 }).notNull(),
  valorTotal: numeric('valor_total', { precision: 10, scale: 2 }).notNull(),
  valorLoja: numeric('valor_loja', { precision: 10, scale: 2 }).notNull(),
  valorEntregador: numeric('valor_entregador', { precision: 10, scale: 2 }).notNull(),
  taxaLoja: numeric('taxa_loja', { precision: 10, scale: 2 }).notNull().default('1.00'),
  valorApp: numeric('valor_app', { precision: 10, scale: 2 }).notNull().default('2.00'),
  formaPagamento: text('forma_pagamento').notNull(), // PIX | DINHEIRO | CARTAO
  parcelasCartao: integer('parcelas_cartao').notNull().default(1),
  tipoEntrega: text('tipo_entrega').notNull().default('ENTREGA'), // ENTREGA | RETIRADA
  cupomCodigo: text('cupom_codigo').notNull().default(''),
  descontoCupom: numeric('desconto_cupom', { precision: 10, scale: 2 }).notNull().default('0.00'),
  entregadorOrigem: text('entregador_origem').notNull().default('APP'), // APP | PROPRIO
  status: text('status').notNull().default('NOVO'), // AGUARDANDO_CONFIRMACAO | NOVO | ACEITO | PRONTO | EM_ENTREGA | ENTREGUE | DEVOLVIDO | NAO_DEVOLVIDO | CANCELADO
  pixConfirmado: boolean('pix_confirmado').notNull().default(false),
  pixChaveUsada: text('pix_chave_usada').notNull().default(''),
  creditoUsado: numeric('credito_usado', { precision: 10, scale: 2 }).notNull().default('0.00'),
  codigoEntrega: text('codigo_entrega').notNull().default(''),
  codigoDevolucaoLoja: text('codigo_devolucao_loja').notNull().default(''),
  clienteConfirmouRecebimento: boolean('cliente_confirmou_recebimento').notNull().default(false),
  avaliacaoEntregador: integer('avaliacao_entregador'),
  gorjetaEntregador: numeric('gorjeta_entregador', { precision: 10, scale: 2 }).notNull().default('0.00'),
  gorjetaForma: text('gorjeta_forma').notNull().default(''),
  taxaServicoLojaProprio: numeric('taxa_servico_loja_proprio', { precision: 10, scale: 2 }).notNull().default('0.00'),
  taxaDevolucaoKm: numeric('taxa_devolucao_km', { precision: 10, scale: 2 }).notNull().default('0.60'),
  pagoLoja: boolean('pago_loja').notNull().default(false),
  pagoEntregador: boolean('pago_entregador').notNull().default(false),
  chamadaEntregadorId: integer('chamada_entregador_id').references(() => entregadores.id, {
    onDelete: 'set null',
  }),
  chamadaIniciadaEm: timestamp('chamada_iniciada_em'),
  aceitoEntregadorEm: timestamp('aceito_entregador_em'),
  coletadoLojaEm: timestamp('coletado_loja_em'),
  chegouClienteEm: timestamp('chegou_cliente_em'),
  devolucaoStatus: text('devolucao_status').notNull().default(''),
  devolucaoIniciadaEm: timestamp('devolucao_iniciada_em'),
  devolucaoResolvidaEm: timestamp('devolucao_resolvida_em'),
  devolucaoValorAjuste: numeric('devolucao_valor_ajuste', { precision: 10, scale: 2 }).notNull().default('0.00'),
  trocaVeiculoStatus: text('troca_veiculo_status').notNull().default(''),
  trocaVeiculoMotivo: text('troca_veiculo_motivo').notNull().default(''),
  trocaVeiculoSolicitadaEm: timestamp('troca_veiculo_solicitada_em'),
  trocaVeiculoEntregadorId: integer('troca_veiculo_entregador_id').references(() => entregadores.id, {
    onDelete: 'set null',
  }),
  climaRegistro: jsonb('clima_registro').$type<PedidoClimaRegistro | null>(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const pedidoMensagens = pgTable('pedido_mensagens', {
  id: serial('id').primaryKey(),
  pedidoId: integer('pedido_id')
    .references(() => pedidos.id, { onDelete: 'cascade' })
    .notNull(),
  remetenteTipo: text('remetente_tipo').notNull(), // CLIENTE | ENTREGADOR | LOJA | ADM
  remetenteNome: text('remetente_nome').notNull(),
  mensagem: text('mensagem').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const cupons = pgTable('cupons', {
  id: serial('id').primaryKey(),
  codigo: text('codigo').notNull().unique(),
  tipo: text('tipo').notNull().default('FIXO'), // FIXO | PERCENTUAL | FRETE_GRATIS
  valor: numeric('valor', { precision: 10, scale: 2 }).notNull().default('0.00'),
  minSubtotal: numeric('min_subtotal', { precision: 10, scale: 2 }).notNull().default('0.00'),
  lojaId: integer('loja_id'),
  lojasIds: jsonb('lojas_ids').$type<number[]>().notNull().default([]),
  cidade: text('cidade').notNull().default(''),
  clienteId: integer('cliente_id'),
  maxUsos: integer('max_usos'),
  validadeAte: timestamp('validade_ate'),
  ativo: boolean('ativo').notNull().default(true),
  usos: integer('usos').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const notificacoes = pgTable('notificacoes', {
  id: serial('id').primaryKey(),
  portal: text('portal').notNull().default('ALL'), // ALL | CLIENTE | LOJA | ENTREGADOR | ADM
  targetId: integer('target_id'),
  cidade: text('cidade').notNull().default(''),
  expiresAt: timestamp('expires_at'),
  titulo: text('titulo').notNull(),
  mensagem: text('mensagem').notNull(),
  lida: boolean('lida').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const feedbacks = pgTable('feedbacks', {
  id: serial('id').primaryKey(),
  portal: text('portal').notNull().default('CLIENTE'), // CLIENTE | LOJA | ENTREGADOR
  autorNome: text('autor_nome').notNull(),
  nota: integer('nota').notNull().default(5),
  comentario: text('comentario').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const socios = pgTable('socios', {
  id: serial('id').primaryKey(),
  nome: text('nome').notNull(),
  cpfCnpj: text('cpf_cnpj').notNull().default(''),
  email: text('email').notNull().default(''),
  telefone: text('telefone').notNull().default(''),
  participacaoPct: numeric('participacao_pct', { precision: 5, scale: 2 }).notNull().default('0.00'),
  cidadeTravada: text('cidade_travada').notNull().default(''),
  permissoes: jsonb('permissoes').$type<string[]>().notNull().default([]),
  senhaHash: text('senha_hash').notNull().default(''),
  cidadesRegras: jsonb('cidades_regras').$type<Array<{ cidade: string; pct: number }>>().notNull().default([]),
  chavePix: text('chave_pix').notNull().default(''),
  saldoReceber: numeric('saldo_receber', { precision: 10, scale: 2 }).notNull().default('0.00'),
  totalPago: numeric('total_pago', { precision: 10, scale: 2 }).notNull().default('0.00'),
  ativo: boolean('ativo').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const registros = pgTable('registros', {
  id: serial('id').primaryKey(),
  tipo: text('tipo').notNull(),
  admNome: text('adm_nome').notNull().default('ADM'),
  descricao: text('descricao').notNull(),
  valor: numeric('valor', { precision: 10, scale: 2 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const configuracoes = pgTable('configuracoes', {
  id: serial('id').primaryKey(),
  chave: text('chave').notNull().unique(),
  valor: text('valor').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const chamadosSuporte = pgTable('chamados_suporte', {
  id: serial('id').primaryKey(),
  origem: text('origem').notNull(), // ENTREGADOR | LOJA | CLIENTE
  remetenteNome: text('remetente_nome').notNull(),
  assunto: text('assunto').notNull(),
  mensagem: text('mensagem').notNull(),
  status: text('status').notNull().default('ABERTO'), // ABERTO | EM_ATENDIMENTO | RESOLVIDO
  respostaAdm: text('resposta_adm').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const lojasRelations = relations(lojas, ({ many }) => ({
  pedidos: many(pedidos),
}));

export const clientesRelations = relations(clientes, ({ many }) => ({
  pedidos: many(pedidos),
}));

export const entregadoresRelations = relations(entregadores, ({ many }) => ({
  pedidos: many(pedidos),
}));

export const pedidosRelations = relations(pedidos, ({ one, many }) => ({
  loja: one(lojas, {
    fields: [pedidos.lojaId],
    references: [lojas.id],
  }),
  cliente: one(clientes, {
    fields: [pedidos.clienteId],
    references: [clientes.id],
  }),
  entregador: one(entregadores, {
    fields: [pedidos.entregadorId],
    references: [entregadores.id],
  }),
  mensagens: many(pedidoMensagens),
}));

export const pedidoMensagensRelations = relations(pedidoMensagens, ({ one }) => ({
  pedido: one(pedidos, {
    fields: [pedidoMensagens.pedidoId],
    references: [pedidos.id],
  }),
}));
