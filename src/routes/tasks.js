const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const controller = require('../controllers/taskController');

router.use(protect);

router.post('/', controller.createTask);
router.get('/project/:projectId', controller.listByProject);
router.put('/:id', controller.updateTask);
router.delete('/:id', authorize('ADMIN','MANAGER'), controller.deleteTask);

module.exports = router;
