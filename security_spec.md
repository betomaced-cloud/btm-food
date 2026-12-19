# BTM Food Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Baseline:** Any path not explicitly permitted is denied (`match /{document=**} { allow read, write: if false; }`).
2. **Identity & Anti-Email-Spoofing:** All email-based checks strictly require `request.auth.token.email_verified == true`. UID-based ownership (`request.auth.uid`) is cryptographically authenticated via Firebase Auth, and `/users/{uid}` portal links (`portals.LOJA`, `portals.ENTREGADOR`, `portals.CLIENTE`) are server-verified via `get()` against the owning record so no user can claim another portal ID.
3. **Admin Isolation:** Administrative privileges are resolved strictly from server-trusted records (`admins/{uid}`, `settings/config.firstAdmUid`, `settings/config.adminEmail` with `email_verified == true`, or bootstrap owner email with `email_verified == true`). Secret docs (`settings/admSecurity`, `settings/caixaPin`, `settings/mercadopago`) and ADM collections (`registros`) forbid non-ADM reads and writes.
4. **PII & Financial Isolation:**
   - `clientes` and `users/{uid}` (and subcollections `passwordHistory`, `extratoSaldo`, `pushDevices`) are readable and listable only by the owning UID/verified email or ADM.
   - `transacoesSaldo` queries by non-ADM callers must scope to `userId == request.auth.uid`.
   - `colaboradores`, `socios`, and `signatureReviews` list queries by non-ADM callers must scope to `email == request.auth.token.email` (`email_verified == true`).
   - `loja_pins` is accessible only by the owning store or ADM.
   - `lojas` and `entregadores` balances (`saldoReceber`, `saldoDevedor`, `totalPago`) cannot be modified directly by owners or third parties; non-ADM balance settlement is strictly gated by `get()` + `getAfter()` atomic transitions on the linked `pedidos/{ultimoPedidoLiquidadoId}`.
5. **Role-Partitioned Order Workflow (`pedidos`):**
   - **ADM:** Full read/write/delete access.
   - **Owning Store (`Loja`):** Can read and advance its own orders across the full workflow (`NOVO -> ACEITO -> PRONTO -> AGUARDANDO_ENTREGADOR`, plus `EM_ENTREGA`/`ENTREGUE` for `RETIRADA`/`PROPRIO`, `CANCELADO` before app-driver lock, and return resolution), while immutable totals/IDs cannot be altered.
   - **Owning Client (`Cliente`):** Can read only their own orders; cannot advance order workflow statuses or alter totals (limited to initial checkout confirmation, pre-accept cancellation, and post-delivery rating/tip).
   - **Driver (`Entregador`):** Can read and accept only unassigned app-delivery orders (`PRONTO`/`AGUARDANDO_ENTREGADOR`, `tipoEntrega == 'ENTREGA'`, `entregadorOrigem != 'PROPRIO'`, `entregadorId == null`) and read/progress orders assigned to them.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Result in `PERMISSION_DENIED`)
1. Unauthenticated read on `settings/admSecurity`, `settings/caixaPin`, `settings/mercadopago`.
2. Unauthenticated list query on `clientes`, `lojas`, `entregadores`, `pedidos`, or `admins`.
3. Non-admin user attempting to create `admins/{theirUid}` with `{ role: "ADM" }`.
4. User with unverified email (`email_verified: false`) forging `adminEmail` match in `settings/config` or matching another store's email string.
5. Client A reading or listing `clientes/{clientB}`, `users/{clientB_uid}`, or `pedidos` belonging to Client B.
6. Client A trying to advance their own order from `NOVO` to `ACEITO` / `ENTREGUE` or alter `valorTotal` / `taxaEntrega`.
7. Store A trying to read or update `pedidos` belonging to Store B, or inflating its own `lojas/{storeA}.saldoReceber`.
8. Driver A trying to read an order assigned to Driver B, a `RETIRADA`/`PROPRIO` order, or inflating `entregadores/{driverA}.saldoReceber` without an atomic order settlement.
9. Non-admin user writing a forged `portals: { LOJA: otherStoreId }` or `portals: { ENTREGADOR: otherDriverId }` in `users/{theirUid}`.
10. Non-admin user writing a secret key `btm_caixa_pin_hash_v1` in `configuracoes` or reading `loja_pins/{otherStoreId}` / `registros/{id}`.
11. Non-admin user updating `pedidos/{id}` from `ENTREGUE` to `CANCELADO`, or hijacking an order already assigned to another driver.
12. Payload containing oversized string (`> 1 MB` or > field `maxLength`) or malformed document ID (`../../etc/passwd`).
