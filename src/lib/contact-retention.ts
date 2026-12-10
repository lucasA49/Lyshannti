// RGPD : les demandes de contact sont supprimées 12 mois après leur envoi
// (durée annoncée dans la politique de confidentialité et dans l'admin).
// Pas de tâche planifiée sur Hostinger : le ménage se fait à chaque nouvelle
// demande et à chaque ouverture de la page Contacts de l'admin. Serveur uniquement.

import { CONTACT_RETENTION_MONTHS } from "@/lib/admin/contacts"
import { db } from "@/lib/db"

export async function purgeExpiredContacts() {
  const limit = new Date()
  limit.setMonth(limit.getMonth() - CONTACT_RETENTION_MONTHS)
  try {
    await db.contact.deleteMany({ where: { createdAt: { lt: limit } } })
  } catch (error) {
    // Le ménage ne doit jamais bloquer l'envoi d'une demande ni l'affichage de l'admin.
    console.warn("[contacts] Suppression des demandes expirées impossible", error)
  }
}
