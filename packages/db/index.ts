import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/index.js'; // <-- Notice the clean package import path

const connectionString = process.env.DATABASE_URL;
// Add this strict check!

// 1. Create a standard PostgreSQL connection pool 
const pool = new Pool({ connectionString });

// 2. Wrap it with Prisma 7's required driver adapter
const adapter = new PrismaPg(pool);

// 3. Prevent multiple active connection pools during hot-reloads (Next.js/Vite devs)
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const db = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;

// Export everything from the core client types cleanly
export * from './generated/prisma';