import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { email: 'tenant@example.com' },
    update: {},
    create: {
      name: 'Test Tenant',
      email: 'tenant@example.com',
      passwordHash: password,
      role: 'TENANT',
    },
  });

  await prisma.user.upsert({
    where: { email: 'landlord@example.com' },
    update: {},
    create: {
      name: 'Test Landlord',
      email: 'landlord@example.com',
      passwordHash: password,
      role: 'LANDLORD',
    },
  });
}

main()
  .then(() => console.log('🌱 Seeding complete'))
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
