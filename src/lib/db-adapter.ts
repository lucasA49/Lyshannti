import { PrismaMariaDb } from "@prisma/adapter-mariadb"

// Adaptateur Prisma pour MySQL / MariaDB (Hostinger MySQL en production).
// Partagé par le client de l'application (src/lib/db.ts) et le seed.
//
// DATABASE_URL est au format Prisma : mysql://utilisateur:motdepasse@hôte:3306/base
// (c'est ce format que lisent `prisma migrate` et `prisma studio`). Le pilote
// `mariadb` attend des options séparées : on découpe donc l'URL ici.
export function createDbAdapter(databaseUrl: string | undefined) {
  if (!databaseUrl) throw new Error("DATABASE_URL n'est pas défini (voir .env.example).")

  const url = new URL(databaseUrl)
  if (url.protocol !== "mysql:" && url.protocol !== "mariadb:") {
    throw new Error("DATABASE_URL doit commencer par mysql:// (voir .env.example).")
  }

  return new PrismaMariaDb({
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    // Un petit site : quelques connexions suffisent (les offres mutualisées limitent leur nombre).
    connectionLimit: 5,
  })
}
