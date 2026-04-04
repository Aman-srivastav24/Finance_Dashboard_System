const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');

const controller = require('../controllers/record.controller');

// All users must be logged in
router.use(authMiddleware);

// Read access → all roles
router.get('/', controller.getRecords);

// Admin-only actions
router.post('/', roleMiddleware('ADMIN'), controller.createRecord);
router.put('/:id', roleMiddleware('ADMIN'), controller.updateRecord);
router.delete('/:id', roleMiddleware('ADMIN'), controller.deleteRecord);

module.exports = router;