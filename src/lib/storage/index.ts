// Stockage des fichiers (images de la bibliothèque). Interface unique : changer
// de pilote (R2, disque d'un VPS…) ne touche pas au reste du code.
//
// - Base de données (DATABASE_URL défini, cas de la production) : table
//   `media_files`. Un redéploiement Hostinger vide le dossier du site, pas la
//   base : les images envoyées depuis l'admin sont conservées et sauvegardées.
// - Disque local (sans base, développement) : STORAGE_DIR, par défaut ./storage/uploads.
//
// Fichiers servis par la route /media/[key].

import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"

/** Clés acceptées : noms générés par le serveur uniquement (jamais ceux envoyés). */
export const STORAGE_KEY_PATTERN = /^[a-z0-9-]{10,80}\.webp$/

function checkKey(key: string) {
  if (!STORAGE_KEY_PATTERN.test(key)) throw new Error("Clé de stockage invalide.")
}

type StorageDriver = {
  put(key: string, data: Buffer): Promise<void>
  get(key: string): Promise<Buffer | null>
  delete(key: string): Promise<void>
}

const databaseDriver: StorageDriver = {
  async put(key, data) {
    const { db } = await import("@/lib/db")
    await db.mediaFile.create({ data: { key, data: new Uint8Array(data) } })
  },
  async get(key) {
    const { db } = await import("@/lib/db")
    const file = await db.mediaFile.findUnique({ where: { key }, select: { data: true } })
    return file ? Buffer.from(file.data) : null
  },
  async delete(key) {
    const { db } = await import("@/lib/db")
    await db.mediaFile.deleteMany({ where: { key } })
  },
}

// turbopackIgnore : dossier choisi à l'exécution, à ne pas embarquer dans le build.
const root = path.resolve(/* turbopackIgnore: true */ process.env.STORAGE_DIR ?? "./storage/uploads")
const filePath = (key: string) => path.join(/* turbopackIgnore: true */ root, key)

const diskDriver: StorageDriver = {
  async put(key, data) {
    await mkdir(/* turbopackIgnore: true */ root, { recursive: true })
    await writeFile(/* turbopackIgnore: true */ filePath(key), data, { flag: "wx" })
  },
  async get(key) {
    try {
      return await readFile(/* turbopackIgnore: true */ filePath(key))
    } catch {
      return null
    }
  },
  async delete(key) {
    await rm(/* turbopackIgnore: true */ filePath(key), { force: true })
  },
}

const driver = () => (process.env.DATABASE_URL ? databaseDriver : diskDriver)

export const storage = {
  async put(key: string, data: Buffer) {
    checkKey(key)
    await driver().put(key, data)
  },
  async get(key: string) {
    checkKey(key)
    return driver().get(key)
  },
  async delete(key: string) {
    checkKey(key)
    await driver().delete(key)
  },
  url(key: string) {
    return `/media/${key}`
  },
}
