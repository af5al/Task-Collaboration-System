const Task = require('./task.model');

class TaskRepository {
  async create(taskData) {
    const task = new Task(taskData);
    return await task.save();
  }

  async find(filter, options) {
    const { limit = 10, page = 1, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;

    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const tasks = await Task.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean()
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .populate('projectId', 'name');

    const total = await Task.countDocuments(filter);

    return { tasks, total, page, limit };
  }

  async findById(id) {
    return await Task.findById(id)
      .lean()
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .populate('projectId', 'name');
  }

  async update(id, updateData) {
    return await Task.findByIdAndUpdate(id, updateData, { new: true })
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .populate('projectId', 'name');
  }

  async delete(id) {
    return await Task.findByIdAndDelete(id);
  }
}

module.exports = new TaskRepository();
