import { Prisma, PrismaClient } from '@/app/generated/prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const clientOptions = {
    log: ['query', 'info', 'warn', 'error'],
    adapter: undefined, // これが重要
} satisfies Prisma.PrismaClientOptions;

const prisma = 
    globalForPrisma.prisma || new PrismaClient(clientOptions);

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
