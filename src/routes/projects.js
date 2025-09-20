const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const controller = require('../controllers/projectController');

router.use(protect);

router.post('/', controller.createProject);
router.get('/', controller.listProjects);
router.get('/:id', controller.getProject);
router.put('/:id', controller.updateProject);
router.delete('/:id', authorize('ADMIN','MANAGER'), controller.deleteProject);
router.post('/:id/add-member', authorize('ADMIN','MANAGER'), controller.addMember);

module.exports = router;
