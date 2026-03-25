const express = require('express');
const taskController = require('./task.controller');
const validate = require('../../middlewares/validate.middleware');
const taskValidation = require('./task.validation');
const authMiddleware = require('../../middlewares/auth.middleware');
const authorizeRoles = require('../../middlewares/role.middleware');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  authorizeRoles('ADMIN', 'MANAGER'),
  validate(taskValidation.createTask),
  taskController.createTask
);

router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTaskById);

router.patch(
  '/:id',
  validate(taskValidation.updateTask),
  taskController.updateTask
);

router.delete(
  '/:id',
  authorizeRoles('ADMIN', 'MANAGER'),
  taskController.deleteTask
);

module.exports = router;
