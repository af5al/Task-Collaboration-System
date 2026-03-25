const express = require('express');
const projectController = require('./project.controller');
const validate = require('../../middlewares/validate.middleware');
const projectValidation = require('./project.validation');
const authMiddleware = require('../../middlewares/auth.middleware');
const authorizeRoles = require('../../middlewares/role.middleware');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  authorizeRoles('ADMIN', 'MANAGER'),
  validate(projectValidation.createProject),
  projectController.createProject
);

router.get('/', projectController.getProjects);
router.get('/:id', projectController.getProjectById);

router.patch(
  '/:id',
  authorizeRoles('ADMIN', 'MANAGER'),
  validate(projectValidation.updateProject),
  projectController.updateProject
);

router.delete(
  '/:id',
  authorizeRoles('ADMIN', 'MANAGER'),
  projectController.deleteProject
);

module.exports = router;
