const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');

const controller = require('../controllers/user.controller');

// All routes protected
router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

router.post('/', controller.createUser);
router.get('/', controller.getUsers);
router.put('/:id', controller.updateUser);
router.delete('/:id', controller.deleteUser);

module.exports = router;