# Security Summary

**Reviewed Files**: 22
**Issues Resolved**: 14

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Hardcoded Admin Passcode | `src/db/repository.ts` | 91 | A base64-encoded fallback password was automatically seeded as the ADM master password if no environment variable was configured. | High | Fixed | Removed the hardcoded fallback password and required configuration via `ADM_INITIAL_PASSCODE` or authenticated verified owner setup. |
| Hardcoded Caixa PIN | `src/db/gfood-repository.ts`, `src/lib/firestore-api.ts` | 840 | Cash register payouts accepted a hardcoded default 4-digit PIN (`9892`) when no custom PIN existed. | High | Fixed | Removed the static fallback PIN everywhere and enforced explicit initial Caixa PIN creation and verification. |
| ADM Password Exposure | `src/db/gfood-repository.ts`, `src/components/AdmApp.tsx` | 815 | Server config returned decrypted ADM password metadata and UI showed a plaintext value. | High | Fixed | Returned `currentPassword: null` unconditionally from API config and removed plaintext password rendering in the ADM panel. |
| Unverified First-Setup & Security Routes | `server.ts` | 538 | `/api/auth/adm-first-setup` and several driver security/unlock/payout routes lacked full bearer identity or portal ownership checks. | High | Fixed | Enforced Firebase ID token verification with verified email and owner/ADM role checks across setup, device OTP, face verification, and settlement routes. |
| Predictable Session Signing Key | `src/middleware/auth.ts` | 20 | Session HMAC signing fell back to a hash derived from `process.cwd()`. | High | Fixed | Replaced the fallback signing secret with a cryptographically random runtime key (`crypto.randomBytes(32)`) while keeping read-only legacy key rotation support. |
| Payment Amount & Wallet Recharge Tampering | `src/db/gfood-repository.ts`, `src/lib/firestore-api.ts` | 7580 | Card payment installment totals and wallet recharge confirmations could drift from server-computed pricing or bypass ownership checks. | High | Fixed | Clamped card installments (1–12), validated both base remaining totals and server-computed installment totals, and verified order/wallet ownership before applying credits. |
| Cross-Portal PII & Balance Leakage | `src/lib/firestore-bootstrap.ts`, `src/lib/repository.ts`, `server.ts` | 200 | Bootstrap responses, `/api/lojas`, and client list queries exposed customer emails/CPFs, store financial balances, and driver documents to non-ADM sessions. | High | Fixed | Scoped queries to owner UID/email, masked financial and PII fields for non-ADM callers, and skipped ADM-only collections outside ADM sessions. |
| Open Database Security Rules | `firestore.rules` | 1 | No production Firestore rules file was present enforcing default-deny, field size bounds, PII isolation, or terminal order state locks. | High | Fixed | Authored and deployed schema-validated, default-deny rules isolating `settings/admSecurity`, `settings/caixaPin`, `settings/mercadopago`, `clientes`, `users`, `transacoesSaldo`, `loja_pins`, and `registros`. |
| Unprotected Unauthenticated AI & Image Proxy Endpoints | `server.ts` | 1120 | `/api/suporte/robo` and `/api/lojas/validar-logo` did not verify same-origin requests. | Medium | Fixed | Added `isSameOriginRequest(req)` checks before processing requests. |
| Unauthenticated Status & Incident Mutations | `server.ts` | 1450 | `/api/entregadores/:id/status`, `/api/pedidos/:id/incidente-barro`, and `/api/pedidos/:id/auto-confirmar-entrega` lacked strict caller authorization. | High | Fixed | Restricted driver `RESERVA` status to ADM and `ONLINE`/`OFFLINE` to ADM or the owning driver, and verified order participant/ADM roles on delivery endpoints. |
| Legacy Freight Rule Override Drift | `src/db/repository.ts`, `src/types/btm.ts` | 105 | Legacy configuration rows (`25%`, `3.50`, `1.00`) could override the fixed R$ 4.90 freight and 22% / 78% driver split. | Medium | Fixed | Added idempotent migration enforcing R$ 4.90 fixed client freight, 22% BTM fee (`R$ 1.08`), 78% driver payout (`R$ 3.82`), and R$ 0.00/km extra fee. |
| Unbounded Client Storage Purge & Null-Safe Rendering | `index.html`, `src/components/LojaApp.tsx`, `src/components/ClienteApp.tsx` | 1 | Full `localStorage.clear()` risked wiping offline session data, and unsafe image URLs or unguarded render state setters could crash mobile views. | Medium | Fixed | Switched to selective key purge, added safe image URL guards and save mutexes, and moved state updates out of React render cycles. |
| Driver OTP Replay & Brute-Force | `src/lib/firestore-api.ts` | 5600 | Trusted-device verification codes needed stricter hashing and expiry validation. | Medium | Fixed | Added SHA-256 OTP hashing, TTL expiration checks, and ownership checks on device verification endpoints. |
| Clipboard Failure on iOS/Android WebViews | `src/components/AdmAtendimentosTab.tsx`, `src/components/adm/AdmSpecialCouponsTab.tsx` | 120 | `navigator.clipboard.writeText` threw unhandled errors in restricted mobile WebViews. | Low | Fixed | Added a DOM textarea fallback so copy actions succeed reliably on iOS Safari and Android WebViews. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Environment Secrets | `.env.example` | Sensitive keys (`SESSION_SECRET`, `ADM_INITIAL_PASSCODE`, `INITIAL_CAIXA_PIN`) are declared empty for environment configuration and never hardcoded. |
| Database Access Control | `firestore.rules` | Default-deny catch-all, email verification requirement, ADM secret doc isolation, owner-scoped PII queries, and field-level type/size validation. |
| Freight & Split Math | `src/types/btm.ts`, `src/db/repository.ts` | Client fixed freight (R$ 4.90) and 22% BTM / 78% driver split verified across delivery, pickup, batch, and card installment calculations. |
| Relational Persistence | `src/db/gfood-repository.ts` | Parameterized Drizzle queries and server-side total recalculation guard order settlement and Mercado Pago webhooks. |

## PoC Verification

### Unauthenticated Admin & Financial Endpoints Blocked
#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Authentication / Default Passcode Exposure |
| Impact | High |
| Affected File | `server.ts`, `src/db/gfood-repository.ts` |
| Test Scenario | Unauthenticated HTTP requests to `/api/adm/password-config`, `/api/adm/caixa/pin`, `/api/adm/finance/settle`, and `/api/lojas`, plus cross-origin `POST /api/suporte/robo`. |

#### How It Was Fixed
Protected all administrative, cashier PIN, and store listing routes with session/role guards, removed all hardcoded passcodes/PINs (`YmV0bzIxMDM=`, `9892`), and added same-origin verification on support/logo validation routes.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Request arrives at `/api/adm/password-config` or `/api/adm/finance/settle` without ADM session | Route hits `assertAdmPortalSession` / `requireAuth` |
| 2 | Caller lacks verified ADM session or valid Caixa PIN | Server rejects request with HTTP 401/403 before touching DB state |
| 3 | Cross-origin `POST /api/suporte/robo` arrives with mismatched `Origin` | `isSameOriginRequest(req)` returns `false` and responds HTTP 403 |

#### Conclusion
**Fix Verified** - Unauthenticated callers and cross-origin scripts cannot view admin credentials, list store financial balances, or trigger cashier payouts.

### Cross-User Firestore PII & Wallet Isolation
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unauthorized Data Listing / Unvalidated Field Writes |
| Impact | High |
| Affected File | `firestore.rules`, `src/lib/firestore-bootstrap.ts`, `src/lib/firestore-api.ts` |
| Test Scenario | Non-ADM authenticated client attempting to list all `clientes`, read `settings/admSecurity`, query another user's `transacoesSaldo`, or modify a terminal `ENTREGUE` order's total. |

#### How It Was Fixed
Scoped client queries in `firestore-bootstrap.ts` and `firestore-api.ts` to the caller's UID/email and deployed `firestore.rules` enforcing owner/ADM checks, `settings/*` secret isolation, and terminal order state locking.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Client queries `clientes` or `transacoesSaldo` without `uid`/`userId` match | Evaluated against `allow list` resource owner predicate |
| 2 | Non-ADM requests `settings/admSecurity`, `settings/caixaPin`, or `settings/mercadopago` | Blocked immediately by `isAdmin()` rule |
| 3 | Non-ADM attempts to update `valorTotal` or `status` on an `ENTREGUE` order | Rejected by immutable financial and `isTerminalPedidoStatus()` checks |

#### Conclusion
**Fix Verified** - Verified customers, stores, and couriers can only read/update their own private records while platform pricing and completed order financials stay protected.
