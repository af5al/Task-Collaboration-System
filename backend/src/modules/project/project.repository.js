const Project = require('./project.model');

class ProjectRepository {
  async create(projectData) {
    const project = new Project(projectData);
    return await project.save();
  }

  async find(filter, options) {
    const { limit = 10, page = 1 } = options;
    const skip = (page - 1) * limit;

    const projects = await Project.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .lean()
      .populate('owner', 'name email')
      .populate('members', 'name email');

    const total = await Project.countDocuments(filter);

    return { projects, total, page, limit };
  }

  async findById(id) {
    return await Project.findById(id)
      .lean()
      .populate('owner', 'name email')
      .populate('members', 'name email');
  }

  async update(id, updateData) {
    return await Project.findByIdAndUpdate(id, updateData, { new: true })
      .populate('owner', 'name email')
      .populate('members', 'name email');
  }

  async delete(id) {
    return await Project.findByIdAndDelete(id);
  }
}

module.exports = new ProjectRepository();
