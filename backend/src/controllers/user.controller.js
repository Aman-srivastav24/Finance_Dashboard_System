const userService = require('../services/user.service');
const { validateCreateUser, validateUpdateUser } = require('../validators/user.validator');
const asyncHandler = require('../utils/asyncHandler');

const createUser = asyncHandler(async (req, res) => {
  validateCreateUser(req.body);

  const data = await userService.createUser(req.body);

  res.json({
    success: true,
    message: 'User created',
    data
  });
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.getUsers();

  res.json({
    success: true,
    data: users
  });
});

const updateUser = asyncHandler(async (req, res) => {
  validateUpdateUser(req.body);

  const user = await userService.updateUser(req.params.id, req.body);

  res.json({
    success: true,
    message: 'User updated',
    data: user
  });
});

const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id);

  res.json({
    success: true,
    message: 'User deactivated'
  });
});

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser
};