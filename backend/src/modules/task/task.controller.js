const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const taskService = require('./task.service');

const createTask = catchAsync(async (req, res) => {
  const task = await taskService.createTask(req.body, req.user._id);
  res.status(201).json(new ApiResponse(201, task, 'Task created successfully'));
});

const getTasks = catchAsync(async (req, res) => {
  const { page, limit, sortBy, sortOrder, ...filter } = req.query;
  const result = await taskService.getTasks(filter, { page, limit, sortBy, sortOrder }, req.user);
  res.status(200).json(new ApiResponse(200, result, 'Tasks retrieved successfully'));
});

const getTaskById = catchAsync(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user);
  res.status(200).json(new ApiResponse(200, task, 'Task retrieved successfully'));
});

const updateTask = catchAsync(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body, req.user);
  res.status(200).json(new ApiResponse(200, task, 'Task updated successfully'));
});

const deleteTask = catchAsync(async (req, res) => {
  await taskService.deleteTask(req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Task deleted successfully'));
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
