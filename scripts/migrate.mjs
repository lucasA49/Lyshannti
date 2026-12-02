// Étape de `npm run build` : applique les migrations en attente sur la base.
//
// - `prisma migrate deploy` n'applique que les NOUVELLES migrations (suivies dans
//   la table `_prisma_migrations`) : il ne vide ni ne recrée jamais la base.
//   Un redéploiement sans nouvelle migration ne change donc rien aux données.
// - Sans DATABASE_URL (build de démo GitHub Pages), l'étape est sautée.
// - Si la migration échoue, le build s'arrête : jamais de site en ligne avec un
//   schéma de base différent de celui du code.

import "dotenv/config"
import { execSync } from "node:child_process"

if (!process.env.DATABASE_URL) {
  console.log("[migrate] DATABASE_URL absent : migrations ignorées (mode démo).")
} else {
  console.log("[migrate] Application des migrations en attente…")
  execSync("prisma migrate deploy", { stdio: "inherit" })
}
