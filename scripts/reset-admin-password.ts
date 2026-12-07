// Réinitialise le mot de passe d'un compte admin EXISTANT, sans rien toucher d'autre
// (pas de contenu de démonstration, pas de paramètres, contrairement au seed).
//
// Usage : npm run admin:reset-password
// Lit dans .env : DATABASE_URL, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD (12 caractères min.).
//
// Effets : nouveau hash bcrypt (coût 12), `sessionVersion` + 1 (toutes les sessions
// ouvertes sont déconnectées), échecs de connexion récents de ce compte effacés
// (le blocage anti-force brute est levé).

import "dotenv/config"
import bcrypt from "bcryptjs"
import { PrismaClient } from "../src/generated/prisma/client"
import { createDbAdapter } from "../src/lib/db-adapter"

const BCRYPT_COST = 12

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email) throw new Error("SEED_ADMIN_EMAIL n'est pas défini dans .env.")
  if (!password || password.length < 12) throw new Error("SEED_ADMIN_PASSWORD : 12 caractères minimum.")

  const db = new PrismaClient({ adapter: createDbAdapter(process.env.DATABASE_URL) })
  try {
    const user = await db.user.findUnique({ where: { email } })
    if (!user) throw new Error(`Aucun compte admin avec l'e-mail ${email}.`)

    await db.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(password, BCRYPT_COST), sessionVersion: { increment: 1 } },
    })
    await db.loginAttempt.deleteMany({ where: { email, success: false } })
    console.log(`✓ Mot de passe réinitialisé pour ${email}.`)
  } finally {
    await db.$disconnect()
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
