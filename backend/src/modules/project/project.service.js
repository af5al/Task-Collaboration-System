const projectRepository = require('./project.repository');
const ApiError = require('../../utils/ApiError');

class ProjectService {
  async createProject(projectData, ownerId) {
    return await projectRepository.create({ ...projectData, owner: ownerId });
  }

  async getProjects(filter, options) {
    return await projectRepository.find(filter, options);
  }

  async getProjectById(id) {
    const project = await projectRepository.findById(id);
    if (!project) {
      throw new ApiError(404, 'Project not found');
    }
    return project;
  }

  async updateProject(id, updateData) {
    const project = await projectRepository.update(id, updateData);
    if (!project) {
      throw new ApiError(404, 'Project not found');
    }
    return project;
  }

  async deleteProject(id) {
    const project = await projectRepository.delete(id);
    if (!project) {
      throw new ApiError(404, 'Project not found');
    }
    return project;
  }
}

module.exports = new ProjectService();
