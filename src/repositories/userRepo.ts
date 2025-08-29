import { PrismaClient, Role, User } from '@prisma/client';

const prisma = new PrismaClient();

export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { email } });
}

export async function createUser(
  name: string,
  email: string,
  passwordHash: string,
  role: Role,
): Promise<User> {
  return prisma.user.create({
    data: { name, email, passwordHash, role },
  });
}
