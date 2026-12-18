// Ce module crée Prisma uniquement lors d’une opération réelle.
// Cette exigence permet à Next.js de construire les pages sans ouvrir la base.
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  prismaClient?: PrismaClient;
};

/**
 * Retourne une instance Prisma réutilisée uniquement après le démarrage d’une action.
 *
 * @returns Client Prisma associé au processus serveur courant.
 */
export function getDb(): PrismaClient {
  if (!globalForPrisma.prismaClient) {
    globalForPrisma.prismaClient = new PrismaClient();
  }

  return globalForPrisma.prismaClient;
}
