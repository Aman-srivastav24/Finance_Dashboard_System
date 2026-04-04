const validateCreateUser = (data) => {
  const { name, email, password, role } = data;

  if (!name || !email || !password || !role) {
    throw new Error('All fields are required');
  }

  if (!email.includes('@')) {
    throw new Error('Invalid email');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 chars');
  }

  const roles = ['ADMIN', 'ANALYST', 'VIEWER'];
  if (!roles.includes(role)) {
    throw new Error('Invalid role');
  }
};

const validateUpdateUser = (data) => {
  const allowedRoles = ['ADMIN', 'ANALYST', 'VIEWER'];

  if (data.email && !data.email.includes('@')) {
    throw new Error('Invalid email');
  }

  if (data.role && !allowedRoles.includes(data.role)) {
    throw new Error('Invalid role');
  }
};

module.exports = { validateCreateUser, validateUpdateUser };