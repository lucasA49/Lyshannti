import { PrismaClient } from "@/generated/prisma/client"
import { createDbAdapter } from "@/lib/db-adapter"

// Client Prisma unique pour toute l'application. Côté serveur uniquement :
// ne jamais importer ce fichier dans un composant « use client ».
// En développement, le rechargement à chaud recrée les modules : on garde
// l'instance sur globalThis pour ne pas ouvrir une connexion à chaque fois.

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

function createClient() {
  return new PrismaClient({ adapter: createDbAdapter(process.env.DATABASE_URL) })
}

export const db = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db
