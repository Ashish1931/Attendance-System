const express = require('express');
const router = express.Router();
const leaveController = require('../controllers/leaveController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.post('/apply', leaveController.applyLeave);
router.get('/', leaveController.getLeaves);
router.put('/:id/status', leaveController.updateLeaveStatus);

module.exports = router;
