import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { users } from './schema.ts';

export async function getOrCreateUser(
  uid: string,
  email: string,
  nome = '',
  emailVerifiedFromToken = false
) {
  try {
    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        nome,
        emailVerificado: emailVerifiedFromToken,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          ...(nome ? { nome } : {}),
          ...(emailVerifiedFromToken ? { emailVerificado: true } : {}),
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Failed to sync authenticated user:', error);
    throw new Error('Failed to synchronize user account.', { cause: error });
  }
}

export async function getUserByUid(uid: string) {
  const [user] = await db.select().from(users).where(eq(users.uid, uid));
  return user ?? null;
}

export async function updateUserVerification(
  uid: string,
  fields: { emailVerificado?: boolean; portal?: string; nome?: string }
) {
  const [updated] = await db
    .update(users)
    .set(fields)
    .where(eq(users.uid, uid))
    .returning();
  return updated ?? null;
}
