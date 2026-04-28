import { neon } from "@neondatabase/serverless";
import Stripe from "stripe";

const databaseUrl = process.env.DATABASE_URL ?? "";
export const sql = databaseUrl ? neon(databaseUrl) : null;

export const prismaConfig = {
  schemaPath: "prisma/schema.prisma",
  note: "Run `pnpm prisma generate` after configuring Prisma 7 client adapter settings.",
};

export const stripeServer = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2026-04-22.dahlia" })
  : null;
