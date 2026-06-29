// Import the PostgreSQL connection pool from the 'pg' library
import {Pool} from 'pg';
// Import the generated PrismaClient type from the local Prisma client output
import {PrismaClient} from './generated/prisma/client';
// Import the PrismaPg adapter to let Prisma work with a pg Pool
import {PrismaPg} from '@prisma/adapter-pg';

// Extend the Node global object to hold a PrismaClient instance.
// This prevents creating a new client on every hot reload in development.
const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined };

// Create a connection pool using the DATABASE_URL environment variable.
// SSL is enabled but certificate authorization is disabled (useful for dev/self-signed certs).
const pool=new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Create a Prisma driver adapter that uses the pg pool for database access
const adapter = new PrismaPg(pool);

// Reuse the existing PrismaClient from the global cache if available,
// otherwise create a new instance wired to the pg adapter.
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter: adapter });

// In non-production environments, cache the PrismaClient on the global object
// so it survives hot module reloads during development.
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;