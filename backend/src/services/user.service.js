const prisma = require('../config/db');
const { hashPassword } = require('../utils/hash');

const createUser = async (data) => {
  const { name, email, password, role } = data;

  const existing = await prisma.user.findUnique({
    where: { email }
  });

  if (existing) {
    throw new Error('Email already exists');
  }

  const hashed = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      role
    }
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
};

const getUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true
    }
  });
};

const updateUser = async (id, data) => {
  const user = await prisma.user.update({
    where: { id },
    data
,    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    }
  });

  return user;
};

const deleteUser = async (id) => {
  await prisma.user.update({
    where: { id },
    data: { status: false }
  });

  return;
};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser
};