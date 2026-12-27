import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';

const SECRET_CONFIG_KEYS_LIST = [
  'btm_caixa_pin_hash_v1',
  'adm_master_senha_hash',
  'adm_master_email',
  'btm_caixa_pin_v1',
  'caixa_pin_seguranca',
  'pix_privacy_random_key_v1',
  'mp_access_token_test_enc',
  'mp_access_token_prod_enc',
];

function buildPedidoPayload(params: {
  id: number;
  lojaId: number;
  clienteId: number;
  clienteUid: string;
  ts: string;
  clientRequestId: string;
  creditoUsado?: string;
  valorPagoComSaldo?: number;
  statusPagamentoSaldo?: string;
  saldoAntesPedido?: string;
  saldoDepoisPedido?: string;
}) {
  return {
    id: params.id,
    lojaId: params.lojaId,
    lojaUid: 'uid-loja-101',
    clienteId: params.clienteId,
    clienteUid: params.clienteUid,
    entregadorId: null,
    disponivelEntregadorApp: false,
    clienteNome: 'Cliente Teste Portal',
    enderecoEntrega: 'Rua Teste, 100 - Centro, Alegre - ES',
    destinoLat: -20.7636,
    destinoLng: -41.533,
    distanciaKm: 1.4,
    rotaFretePolyline: 'abcdef',
    rotaFreteDistanciaKm: 1.4,
    rotaFreteDuracaoMin: 6,
    rotaFreteOrigem: 'OSRM',
    recusadoPorIds: [],
    itens: [
      {
        id: 1,
        nome: 'X-Burguer Especial',
        qtd: 1,
        preco: 25,
      },
    ],
    subtotal: '25.00',
    taxaEntrega: '5.00',
    valorTotal: '30.00',
    valorLoja: '22.50',
    valorEntregador: '5.00',
    taxaLoja: '2.50',
    valorApp: '2.50',
    formaPagamento: 'CARTAO',
    parcelasCartao: 1,
    tipoEntrega: 'ENTREGA',
    cupomCodigo: '',
    descontoCupom: '0.00',
    entregadorOrigem: 'APP',
    status: 'AGUARDANDO_CONFIRMACAO',
    pixConfirmado: false,
    pixChaveUsada: '',
    creditoUsado: params.creditoUsado ?? '0.00',
    valorPagoComSaldo: params.valorPagoComSaldo ?? 0,
    statusPagamentoSaldo: params.statusPagamentoSaldo ?? '',
    saldoAntesPedido: params.saldoAntesPedido ?? '0.00',
    saldoDepoisPedido: params.saldoDepoisPedido ?? '0.00',
    codigoEntrega: '4821',
    codigoEntregaHash: 'a'.repeat(64),
    temCodigoEntrega: true,
    pagoLoja: false,
    pagoEntregador: false,
    clientRequestId: params.clientRequestId,
    createdAt: params.ts,
    updatedAt: params.ts,
  };
}

interface StepResult {
  step: string;
  collection: string;
  document: string;
  op: 'get' | 'list' | 'create' | 'update' | 'delete' | 'transaction';
  uid: string;
  ok: boolean;
  errorCode?: string;
  errorMessage?: string;
}

const results: StepResult[] = [];

async function runStep(
  meta: Omit<StepResult, 'ok' | 'errorCode' | 'errorMessage'>,
  fn: () => Promise<unknown>
): Promise<boolean> {
  try {
    await fn();
    results.push({ ...meta, ok: true });
    console.log(`[PASS] ${meta.step} (${meta.op} ${meta.collection}/${meta.document}) uid=${meta.uid}`);
    return true;
  } catch (err: unknown) {
    const e = err as { code?: string; message?: string };
    results.push({
      ...meta,
      ok: false,
      errorCode: e?.code || 'unknown',
      errorMessage: e?.message || String(err),
    });
    console.error(
      `[FAIL] ${meta.step} (${meta.op} ${meta.collection}/${meta.document}) uid=${meta.uid} -> ${e?.code}: ${e?.message}`
    );
    return false;
  }
}

async function runClientCardCheckoutFlow(params: {
  label: string;
  db: Firestore;
  uid: string;
  email: string;
  clienteId: number;
  pedidoId: number;
  withSaldo?: boolean;
}) {
  const { label, db, uid, email, clienteId, pedidoId, withSaldo } = params;
  const ts = new Date().toISOString();
  const reqId = `req_${clienteId}_101_${Date.now()}_1234`;
  const reqLockDocId = `req_${reqId}`;

  // 1. ensureUserPortalLink (exact payload from firestore-bootstrap.ts:115)
  await runStep(
    {
      step: `${label}: ensureUserPortalLink`,
      collection: 'users',
      document: uid,
      op: 'create',
      uid,
    },
    () =>
      setDoc(
        doc(db, 'users', uid),
        {
          uid,
          portal: 'CLIENTE',
          targetId: clienteId,
          portals: { CLIENTE: clienteId },
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
  );

  // 2. touchUserLastAccess (exact payload from firestore-bootstrap.ts:436)
  await runStep(
    {
      step: `${label}: touchUserLastAccess`,
      collection: 'clientes',
      document: String(clienteId),
      op: 'update',
      uid,
    },
    () =>
      updateDoc(doc(db, 'clientes', String(clienteId)), {
        ultimoAcesso: ts,
        updatedAt: serverTimestamp(),
      })
  );

  // 3. POST /api/pedidos/calcular reads
  await runStep(
    {
      step: `${label}: calcular GET lojas/101`,
      collection: 'lojas',
      document: '101',
      op: 'get',
      uid,
    },
    () => getDoc(doc(db, 'lojas', '101'))
  );

  await runStep(
    {
      step: `${label}: calcular LIST configuracoes (not-in SECRET)`,
      collection: 'configuracoes',
      document: '*',
      op: 'list',
      uid,
    },
    () =>
      getDocs(
        query(
          collection(db, 'configuracoes'),
          where('chave', 'not-in', SECRET_CONFIG_KEYS_LIST),
          limit(200)
        )
      )
  );

  await runStep(
    {
      step: `${label}: calcular GET clientes/${clienteId}`,
      collection: 'clientes',
      document: String(clienteId),
      op: 'get',
      uid,
    },
    () => getDoc(doc(db, 'clientes', String(clienteId)))
  );

  // 4. POST /api/pedidos pre-checks
  await runStep(
    {
      step: `${label}: pre-create LIST pedidos where clienteUid==uid`,
      collection: 'pedidos',
      document: '*',
      op: 'list',
      uid,
    },
    () =>
      getDocs(
        query(collection(db, 'pedidos'), where('clienteUid', '==', uid), limit(60))
      )
  );

  await runStep(
    {
      step: `${label}: pre-create LIST clientes where authEmail==email`,
      collection: 'clientes',
      document: '*',
      op: 'list',
      uid,
    },
    () =>
      getDocs(
        query(collection(db, 'clientes'), where('authEmail', '==', email), limit(5))
      )
  );

  // 5. POST /api/pedidos atomic transaction (exact reads & writes from firestore-api.ts:9829-10085)
  const pedidoPayload = buildPedidoPayload({
    id: pedidoId,
    lojaId: 101,
    clienteId,
    clienteUid: uid,
    ts,
    clientRequestId: reqId,
    creditoUsado: withSaldo ? '5.00' : '0.00',
    valorPagoComSaldo: withSaldo ? 5 : 0,
    statusPagamentoSaldo: withSaldo ? 'Saldo Parcial' : '',
    saldoAntesPedido: withSaldo ? '20.00' : '0.00',
    saldoDepoisPedido: withSaldo ? '15.00' : '0.00',
  });

  const pedidoRef = doc(db, 'pedidos', String(pedidoId));
  const saldoTxRef = doc(db, 'transacoesSaldo', `pedido_${pedidoId}`);
  const reqLockRef = doc(db, 'transacoesSaldo', reqLockDocId);
  const cliRef = doc(db, 'clientes', String(clienteId));
  const userRef = doc(db, 'users', uid);

  const txCreateOk = await runStep(
    {
      step: `${label}: POST /api/pedidos runTransaction`,
      collection: 'pedidos',
      document: String(pedidoId),
      op: 'transaction',
      uid,
    },
    () =>
      runTransaction(db, async (tx) => {
        const [pSnap, sSnap, lSnap, cSnap, uSnap] = await Promise.all([
          tx.get(pedidoRef),
          tx.get(saldoTxRef),
          tx.get(reqLockRef),
          tx.get(cliRef),
          tx.get(userRef),
        ]);
        assert.equal(pSnap.exists(), false);
        assert.equal(sSnap.exists(), false);
        assert.equal(lSnap.exists(), false);
        assert.equal(cSnap.exists(), true);
        void uSnap;

        if (withSaldo) {
          tx.set(
            cliRef,
            { saldoCreditos: '15.00', saldoBTM: 15, updatedAt: ts },
            { merge: true }
          );
          tx.set(
            userRef,
            { saldoBTM: 15, saldoCreditos: '15.00', updatedAt: ts },
            { merge: true }
          );
          const ledger = {
            id: `pedido_${pedidoId}`,
            tipo: 'uso_saldo',
            clienteId,
            clienteDocId: String(clienteId),
            userId: uid,
            pedidoId,
            valorUsado: 5,
            saldoAntes: 20,
            saldoDepois: 15,
            descricao: `Pedido #${pedidoId} - -R$ 5,00 - Saldo restante R$ 15,00`,
            data: ts,
            createdAt: ts,
          };
          tx.set(saldoTxRef, ledger);
          tx.set(doc(db, 'users', uid, 'extratoSaldo', `pedido_${pedidoId}`), ledger);
        }

        tx.set(reqLockRef, {
          id: reqLockDocId,
          tipo: 'lock_pedido',
          pedidoId,
          clienteId,
          userId: uid,
          valorUsado: withSaldo ? 5 : 0,
          data: ts,
          createdAt: ts,
        });

        tx.set(pedidoRef, pedidoPayload, { merge: true });
      })
  );

  // If transaction failed, isolate EACH individual operation to pinpoint exact denied doc!
  if (!txCreateOk) {
    console.log(`--- Isolating individual operations for ${label} ---`);
    await runStep(
      { step: `${label}: [ISO] GET pedidos/${pedidoId}`, collection: 'pedidos', document: String(pedidoId), op: 'get', uid },
      () => getDoc(pedidoRef)
    );
    await runStep(
      { step: `${label}: [ISO] GET transacoesSaldo/pedido_${pedidoId}`, collection: 'transacoesSaldo', document: `pedido_${pedidoId}`, op: 'get', uid },
      () => getDoc(saldoTxRef)
    );
    await runStep(
      { step: `${label}: [ISO] GET transacoesSaldo/${reqLockDocId}`, collection: 'transacoesSaldo', document: reqLockDocId, op: 'get', uid },
      () => getDoc(reqLockRef)
    );
    await runStep(
      { step: `${label}: [ISO] GET clientes/${clienteId}`, collection: 'clientes', document: String(clienteId), op: 'get', uid },
      () => getDoc(cliRef)
    );
    await runStep(
      { step: `${label}: [ISO] GET users/${uid}`, collection: 'users', document: uid, op: 'get', uid },
      () => getDoc(userRef)
    );
    await runStep(
      { step: `${label}: [ISO] CREATE transacoesSaldo/${reqLockDocId}`, collection: 'transacoesSaldo', document: reqLockDocId, op: 'create', uid },
      () =>
        setDoc(reqLockRef, {
          id: reqLockDocId,
          tipo: 'lock_pedido',
          pedidoId,
          clienteId,
          userId: uid,
          valorUsado: 0,
          data: ts,
          createdAt: ts,
        })
    );
    await runStep(
      { step: `${label}: [ISO] CREATE pedidos/${pedidoId}`, collection: 'pedidos', document: String(pedidoId), op: 'create', uid },
      () => setDoc(pedidoRef, pedidoPayload, { merge: true })
    );
    if (withSaldo) {
      await runStep(
        { step: `${label}: [ISO] UPDATE clientes/${clienteId} (saldo debit)`, collection: 'clientes', document: String(clienteId), op: 'update', uid },
        () => setDoc(cliRef, { saldoCreditos: '15.00', saldoBTM: 15, updatedAt: ts }, { merge: true })
      );
      await runStep(
        { step: `${label}: [ISO] UPDATE users/${uid} (saldo debit)`, collection: 'users', document: uid, op: 'update', uid },
        () => setDoc(userRef, { saldoBTM: 15, saldoCreditos: '15.00', updatedAt: ts }, { merge: true })
      );
    }
    return;
  }

  // 6. POST /api/pedidos/:id/pagamento/cartao
  await runStep(
    {
      step: `${label}: pagamento/cartao GET pedidos/${pedidoId}`,
      collection: 'pedidos',
      document: String(pedidoId),
      op: 'get',
      uid,
    },
    () => getDoc(pedidoRef)
  );

  await runStep(
    {
      step: `${label}: pagamento/cartao GET configuracoes/btm_pedidos_mp_pagamentos_v1`,
      collection: 'configuracoes',
      document: 'btm_pedidos_mp_pagamentos_v1',
      op: 'get',
      uid,
    },
    () => getDoc(doc(db, 'configuracoes', 'btm_pedidos_mp_pagamentos_v1'))
  );

  await runStep(
    {
      step: `${label}: pagamento/cartao UPDATE configuracoes/btm_pedidos_mp_pagamentos_v1`,
      collection: 'configuracoes',
      document: 'btm_pedidos_mp_pagamentos_v1',
      op: 'update',
      uid,
    },
    async () => {
      const batch = writeBatch(db);
      batch.set(
        doc(db, 'configuracoes', 'btm_pedidos_mp_pagamentos_v1'),
        {
          id: 987654,
          chave: 'btm_pedidos_mp_pagamentos_v1',
          valor: JSON.stringify([
            {
              pedidoId,
              mpPaymentId: '1324567890',
              metodo: 'CARTAO',
              modo: 'TESTE',
              status: 'APROVADO',
              mpStatus: 'approved',
              valor: withSaldo ? 25 : 30,
              criadoEm: ts,
              atualizadoEm: ts,
              aprovadoEm: ts,
            },
          ]),
          updatedAt: ts,
          updatedAtServer: serverTimestamp(),
        },
        { merge: false }
      );
      await batch.commit();
    }
  );

  await runStep(
    {
      step: `${label}: pagamento/cartao UPDATE pedidos/${pedidoId} (AGUARDANDO_CONFIRMACAO -> NOVO)`,
      collection: 'pedidos',
      document: String(pedidoId),
      op: 'update',
      uid,
    },
    () =>
      runTransaction(db, async (tx) => {
        const pSnap = await tx.get(pedidoRef);
        assert.equal(pSnap.exists(), true);
        tx.set(
          pedidoRef,
          {
            formaPagamento: 'CARTAO',
            parcelasCartao: 1,
            status: 'NOVO',
            pixConfirmado: true,
            mpPaymentId: '1324567890',
            pagoEm: ts,
            updatedAt: ts,
          },
          { merge: true }
        );
      })
  );
}

async function main() {
  const rules = fs.readFileSync('./firestore.rules', 'utf8');
  const testEnv: RulesTestEnvironment = await initializeTestEnvironment({
    projectId: 'btm21-a163c',
    firestore: {
      rules,
      host: '127.0.0.1',
      port: 8080,
    },
  });

  try {
    await testEnv.clearFirestore();
    const now = new Date().toISOString();

    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      const adminDb = ctx.firestore();
      await setDoc(doc(adminDb, 'settings', 'config'), {
        maintenanceMode: false,
        collectionsInitialized: true,
        adminEmail: 'beto.maced@gmail.com',
        updatedAt: now,
      });
      await setDoc(doc(adminDb, 'lojas', '101'), {
        id: 101,
        nome: 'Lanchonete Teste',
        email: 'loja@teste.com',
        uid: 'uid-loja-101',
        cidade: 'Alegre',
        estado: 'ES',
        ativa: true,
        aprovadoAdm: true,
        lat: -20.7636,
        lng: -41.533,
      });
      // Cliente 201: portal client com UID sincronizado e saldo 20.00
      await setDoc(doc(adminDb, 'clientes', '201'), {
        id: 201,
        nome: 'Cliente Teste Portal',
        email: 'cliente.teste@gmail.com',
        authEmail: 'cliente.teste__gmail.com.cliente@portal.btmfood.app',
        uid: 'uid-portal-cliente-1',
        authUid: 'uid-portal-cliente-1',
        cpf: '12345678909',
        telefone: '28999990001',
        cidade: 'Alegre',
        estado: 'ES',
        saldoCreditos: '20.00',
        saldoBTM: 20,
        bloqueado: false,
        createdAt: now,
        updatedAt: now,
      });
      // Cliente 202: portal client cujo documento clientes/202 ainda tem UID antigo (cenário real de migração/relogin!)
      await setDoc(doc(adminDb, 'clientes', '202'), {
        id: 202,
        nome: 'Cliente Stale UID',
        email: 'cliente.stale@gmail.com',
        authEmail: 'cliente.stale__gmail.com.cliente@portal.btmfood.app',
        uid: 'old-stale-uid-999',
        authUid: 'old-stale-uid-999',
        cpf: '12345678909',
        telefone: '28999990002',
        cidade: 'Alegre',
        estado: 'ES',
        saldoCreditos: '0.00',
        saldoBTM: 0,
        bloqueado: false,
        createdAt: now,
        updatedAt: now,
      });
      // Cliente 204: cliente autenticado por Email OTP (*.otp@portal.btmfood.app) com UID antigo
      await setDoc(doc(adminDb, 'clientes', '204'), {
        id: 204,
        nome: 'Cliente OTP',
        email: 'cliente.otp@gmail.com',
        authEmail: 'cliente.otp@gmail.com',
        uid: 'old-otp-uid-888',
        authUid: 'old-otp-uid-888',
        cpf: '12345678909',
        telefone: '28999990004',
        cidade: 'Alegre',
        estado: 'ES',
        saldoCreditos: '0.00',
        saldoBTM: 0,
        bloqueado: false,
        createdAt: now,
        updatedAt: now,
      });
      // Cliente 203: outro cliente (para testar isolamento de segurança)
      await setDoc(doc(adminDb, 'clientes', '203'), {
        id: 203,
        nome: 'Outro Cliente',
        email: 'outro@gmail.com',
        uid: 'uid-other-cliente',
        authUid: 'uid-other-cliente',
        saldoCreditos: '50.00',
        saldoBTM: 50,
        bloqueado: false,
      });
      await setDoc(doc(adminDb, 'configuracoes', 'btm_pedidos_mp_pagamentos_v1'), {
        id: 987654,
        chave: 'btm_pedidos_mp_pagamentos_v1',
        valor: '[]',
        updatedAt: now,
      });
      await setDoc(doc(adminDb, 'configuracoes', 'mp_access_token_test_enc'), {
        id: 777,
        chave: 'mp_access_token_test_enc',
        valor: 'encrypted-secret',
        updatedAt: now,
      });
      await setDoc(doc(adminDb, 'users', 'uid-portal-cliente-1'), {
        uid: 'uid-portal-cliente-1',
        email: 'cliente.teste__gmail.com.cliente@portal.btmfood.app',
        saldoBTM: 20,
        saldoCreditos: '20.00',
        bloqueado: false,
        updatedAt: now,
      });
    });

    // Cenário A: cliente do portal (*.cliente@portal.btmfood.app) com UID igual ao doc clientes/201 — pagamento 100% cartão
    const ctxPortal1 = testEnv.authenticatedContext('uid-portal-cliente-1', {
      email: 'cliente.teste__gmail.com.cliente@portal.btmfood.app',
      email_verified: false,
      firebase: { sign_in_provider: 'password' },
    });
    await runClientCardCheckoutFlow({
      label: 'CenarioA_PortalCliente_Cartao',
      db: ctxPortal1.firestore() as unknown as Firestore,
      uid: 'uid-portal-cliente-1',
      email: 'cliente.teste__gmail.com.cliente@portal.btmfood.app',
      clienteId: 201,
      pedidoId: 500001,
      withSaldo: false,
    });

    // Cenário B: cliente do portal com Saldo BTM parcial + cartão
    await runClientCardCheckoutFlow({
      label: 'CenarioB_PortalCliente_SaldoMaisCartao',
      db: ctxPortal1.firestore() as unknown as Firestore,
      uid: 'uid-portal-cliente-1',
      email: 'cliente.teste__gmail.com.cliente@portal.btmfood.app',
      clienteId: 201,
      pedidoId: 500002,
      withSaldo: true,
    });

    // Cenário C: cliente do portal (*.cliente@portal.btmfood.app) com UID diferente do doc clientes/202 (sem user doc prévio)
    const ctxPortal2 = testEnv.authenticatedContext('uid-portal-cliente-2-new', {
      email: 'cliente.stale__gmail.com.cliente@portal.btmfood.app',
      email_verified: false,
      firebase: { sign_in_provider: 'password' },
    });
    await runClientCardCheckoutFlow({
      label: 'CenarioC_PortalCliente_StaleUid',
      db: ctxPortal2.firestore() as unknown as Firestore,
      uid: 'uid-portal-cliente-2-new',
      email: 'cliente.stale__gmail.com.cliente@portal.btmfood.app',
      clienteId: 202,
      pedidoId: 500003,
      withSaldo: false,
    });

    // Cenário D: cliente autenticado via Email OTP (*.otp@portal.btmfood.app) com UID diferente do doc clientes/204
    const ctxOtp = testEnv.authenticatedContext('uid-portal-otp-4', {
      email: 'cliente.otp__gmail.com.otp@portal.btmfood.app',
      email_verified: false,
      firebase: { sign_in_provider: 'password' },
    });
    await runClientCardCheckoutFlow({
      label: 'CenarioD_ClienteOtp_Cartao',
      db: ctxOtp.firestore() as unknown as Firestore,
      uid: 'uid-portal-otp-4',
      email: 'cliente.otp__gmail.com.otp@portal.btmfood.app',
      clienteId: 204,
      pedidoId: 500004,
      withSaldo: false,
    });

    // Cenário E: Testes negativos de segurança (DEVEM ser negados!)
    const db1 = ctxPortal1.firestore() as unknown as Firestore;
    const ctxOther = testEnv.authenticatedContext('uid-other-cliente', {
      email: 'outro__gmail.com.cliente@portal.btmfood.app',
      email_verified: false,
      firebase: { sign_in_provider: 'password' },
    });
    const dbOther = ctxOther.firestore() as unknown as Firestore;

    await assertFails(getDoc(doc(db1, 'clientes', '203')));
    await assertFails(updateDoc(doc(db1, 'clientes', '203'), { telefone: '000' }));
    await assertFails(getDoc(doc(db1, 'configuracoes', 'mp_access_token_test_enc')));
    await assertFails(deleteDoc(doc(db1, 'pedidos', '500001')));
    await assertFails(getDoc(doc(dbOther, 'pedidos', '500001')));
    await assertFails(
      updateDoc(doc(dbOther, 'pedidos', '500001'), {
        status: 'NOVO',
        pixConfirmado: true,
        updatedAt: now,
      })
    );
    await assertFails(
      updateDoc(doc(db1, 'pedidos', '500001'), {
        valorTotal: '0.01',
        updatedAt: now,
      })
    );
    await assertSucceeds(getDoc(doc(db1, 'clientes', '201')));
    console.log('[PASS] Todos os testes negativos de isolamento de segurança foram negados corretamente!');

    const failed = results.filter((r) => !r.ok);
    console.log(`\nResumo: ${results.length - failed.length}/${results.length} etapas passaram.`);
    if (failed.length > 0) {
      console.error('\n=== OPERAÇÕES NEGADAS ===');
      for (const f of failed) {
        console.error(JSON.stringify(f));
      }
      process.exitCode = 1;
    }
  } finally {
    await testEnv.cleanup();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
