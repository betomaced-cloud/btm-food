# BTM Food Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Baseline:** Any path not explicitly permitted is denied (`match /{document=**} { allow read, write: if false; }`).
2. **Verified Identity:** Standard account operations require authenticated Firebase Auth sessions (`request.auth != null`) and verified emails (`request.auth.token.email_verified == true`), never trusting client claims alone.
3. **Admin Isolation:** Administrative privileges are resolved strictly from server-trusted records (`admins/{uid}`, `settings/config.adminEmail` with `email_verified == true`, or bootstrap owner email with `email_verified == true`). Secret docs (`settings/admSecurity`, `settings/caixaPin`, `settings/mercadopago`) and ADM collections (`registros`, `entregadorLogins`) forbid non-ADM reads and writes.
4. **PII & Financial Isolation:**
   - `clientes` and `users/{uid}` (and subcollections `passwordHistory`, `extratoSaldo`, `pushDevices`) are readable and listable only by the owning UID/verified email or ADM.
   - `transacoesSaldo` queries by non-ADM callers must scope to `userId == request.auth.uid`.
   - `colaboradores`, `socios`, and `signatureReviews` list queries by non-ADM callers must scope to `email == request.auth.token.email`.
   - `loja_pins` is accessible only by the owning store or ADM.
5. **Order & Pricing Integrity:** Orders (`pedidos`) enforce valid status enum values, bounded payload sizes, and immutable ownership fields once created (`id`, `lojaId`).

## 2. Adversarial "Dirty Dozen" Payloads (All Must Result in `PERMISSION_DENIED`)
1. Unauthenticated read on `settings/admSecurity`, `settings/caixaPin`, `settings/mercadopago`.
2. Unauthenticated list query on `clientes`, `lojas`, `entregadores`, `pedidos`, or `admins`.
3. Non-admin verified user attempting to create `admins/{theirUid}` with `{ role: "ADM" }`.
4. Verified user with unverified email (`email_verified: false`) forging `adminEmail` match in `settings/config`.
5. Client A reading or listing `clientes/{clientB}` or `users/{clientB_uid}`.
6. Client A querying `transacoesSaldo` without filtering `userId == request.auth.uid`.
7. Non-admin user creating `clientes/{id}` with inflated `saldoCreditos: "99999.00"` or `bloqueado: false` while setting `uid` to another user.
8. Non-admin user writing a secret key `btm_caixa_pin_hash_v1` in `configuracoes`.
9. Client reading `loja_pins/{otherStoreId}` or `registros/{id}`.
10. Non-admin user updating `pedidos/{id}` to `status: "CANCELADO"` after delivery, or modifying `valorEntregador` / `taxaEntrega` arbitrarily as an uninvolved third party.
11. Unauthenticated user listing `accountEmails` collection to enumerate registered emails.
12. Payload containing oversized string (`> 1 MB` or > field `maxLength`) or malformed document ID (`../../etc/passwd`).
