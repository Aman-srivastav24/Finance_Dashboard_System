const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

const controller = require('../controllers/dashboard.controller');

router.use(auth);

//ADMIN + ANALYST
router.get('/summary', role('ADMIN', 'ANALYST'), controller.summary);
router.get('/category', role('ADMIN', 'ANALYST'), controller.category);
router.get('/trends', role('ADMIN', 'ANALYST'), controller.trends);

// ALL ROLES
router.get('/recent', role('ADMIN', 'ANALYST', 'VIEWER'), controller.recent);

module.exports = router;