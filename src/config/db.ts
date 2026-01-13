import "dotenv/config";
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../../generated/prisma/client.ts';

const adapter = new PrismaMariaDb({
    host: (process.env.DATABASE_HOST) || "",
    user: (process.env.DATABASE_USER) || "",
    password: (process.env.DATABASE_PASSWORD) || "",
    database: process.env.DATABASE_NAME || "",
    connectionLimit: 5
});
const prisma = new PrismaClient({ adapter });

export { prisma }

export const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Connected to MySql Database");
    } catch (error) {
        console.log("Database Connection error");
        process.exit(1);
    }
}

export const disconnectDB = async () => {
    await prisma.$disconnect();
}