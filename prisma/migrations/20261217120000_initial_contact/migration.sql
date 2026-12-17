-- Crée le schéma PostgreSQL public si nécessaire.
CREATE SCHEMA IF NOT EXISTS "public";

-- Crée les états de traitement des demandes.
CREATE TYPE "Statut" AS ENUM ('NOUVELLE', 'EN_COURS', 'TRAITEE');

-- Crée les champs minimaux d’une demande, sans adresse IP ni agent utilisateur.
CREATE TABLE "DemandeContact" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT,
    "telephone" TEXT,
    "service" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "statut" "Statut" NOT NULL DEFAULT 'NOUVELLE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DemandeContact_pkey" PRIMARY KEY ("id")
);

-- Accélère la purge basée sur la date de création.
CREATE INDEX "DemandeContact_createdAt_idx" ON "DemandeContact"("createdAt");
