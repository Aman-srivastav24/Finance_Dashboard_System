const bcrypt = require('bcrypt');

const hashPassword = (password) => {
  return bcrypt.hash(password, 10);
};

const comparePassword = (password, hashed) => {
  return bcrypt.compare(password, hashed);
};

module.exports = { hashPassword, comparePassword };