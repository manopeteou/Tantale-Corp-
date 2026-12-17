// Ce script applique la durée de conservation des demandes de contact.
// Il ne lit ni ne journalise les champs personnels supprimés.
import { PrismaClient } from "@prisma/client";

/**
 * Supprime les demandes dont la date de création dépasse douze mois.
 *
 * @returns Une promesse résolue après suppression et fermeture du client Prisma.
 */
async function purgerDemandes(): Promise<void> {
  const db = new PrismaClient();
  const limite = new Date();
  limite.setUTCFullYear(limite.getUTCFullYear() - 1);

  try {
    const result = await db.demandeContact.deleteMany({
      where: { createdAt: { lt: limite } },
    });
    console.info(`Demandes supprimées : ${result.count}.`);
  } finally {
    await db.$disconnect();
  }
}

purgerDemandes().catch(() => {
  console.error("La purge des demandes a échoué.");
  process.exitCode = 1;
});
