const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const projectService = require('./project.service');

const createProject = catchAsync(async (req, res) => {
  const project = await projectService.createProject(req.body, req.user._id);
  res.status(201).json(new ApiResponse(201, project, 'Project created successfully'));
});

const getProjects = catchAsync(async (req, res) => {
  const { page, limit, ...filter } = req.query;
  const result = await projectService.getProjects(filter, { page, limit });
  res.status(200).json(new ApiResponse(200, result, 'Projects retrieved successfully'));
});

const getProjectById = catchAsync(async (req, res) => {
  const project = await projectService.getProjectById(req.params.id);
  res.status(200).json(new ApiResponse(200, project, 'Project retrieved successfully'));
});

const updateProject = catchAsync(async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, project, 'Project updated successfully'));
});

const deleteProject = catchAsync(async (req, res) => {
  await projectService.deleteProject(req.params.id);
  res.status(200).json(new ApiResponse(200, null, 'Project deleted successfully'));
});

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
