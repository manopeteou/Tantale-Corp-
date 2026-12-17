// Ce module partage Prisma Client entre les Server Actions et les scripts.
// En développement, le singleton global évite de multiplier les connexions HMR.
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  prismaClient?: PrismaClient;
};

/**
 * Instance Prisma réutilisée par l’application serveur.
 */
export const db = globalForPrisma.prismaClient ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prismaClient = db;
}
