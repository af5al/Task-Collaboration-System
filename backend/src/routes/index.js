const express = require('express');
const authRoute = require('../modules/auth/auth.route');
const projectRoute = require('../modules/project/project.route');
const taskRoute = require('../modules/task/task.route');

const router = express.Router();

router.use('/auth', authRoute);
router.use('/projects', projectRoute);
router.use('/tasks', taskRoute);

module.exports = router;
