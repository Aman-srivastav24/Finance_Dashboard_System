const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);

  await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@mail.com',
      password: hashedPassword,
      role: 'ADMIN'
    }
  });

  console.log('Admin created');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());