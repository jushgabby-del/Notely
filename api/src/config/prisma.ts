import { PrismaClient } from "@prisma/client";
import { PrismaMssql } from "@prisma/adapter-mssql";
import dotenv from "dotenv";

dotenv.config();

// Singleton pattern to prevent multiple instances in development
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const createPrismaClient = () => {
  // First, try to use DATABASE_URL from .env
  let connectionString = process.env.DATABASE_URL;
  
  if (!connectionString) {
    console.warn('DATABASE_URL not found, constructing from individual variables...');
    // Fallback to individual variables
    connectionString = `sqlserver://${process.env.DB_HOST}:${process.env.DB_PORT};database=${process.env.DB_NAME};user=${process.env.DB_USER};password=${process.env.DB_PASSWORD};encrypt=false;TrustServerCertificate=true`;
  }
  
  console.log('Using connection string:', connectionString.replace(/password=([^;]+)/, 'password=***'));
  
  // Create Prisma adapter with connection string
  const adapter = new PrismaMssql(connectionString);
  
  return new PrismaClient({ 
    adapter,
    log: process.env.NODE_ENV === 'development' 
      ? ['query', 'info', 'warn', 'error']
      : ['error']
  });
};

// Initialize Prisma Client
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Test connection on startup
prisma.$connect()
  .then(() => {
    console.log('Successfully connected to SQL Server database');
  })
  .catch((error) => {
    console.error('Failed to connect to database:', error.message);
    console.log('\nTroubleshooting tips:');
    console.log('1. Make sure SQL Server is running on localhost:1433');
    console.log('2. Check if SQL Server Browser service is running');
    console.log('3. Verify credentials: user="sa", password="3030Mbuvi@"');
    console.log('4. Try connecting with SQL Server Management Studio first');
    console.log('5. In .env, use encrypt=false for local development');
  });

export default prisma;