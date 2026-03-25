const taskRepository = require('./task.repository');
const ApiError = require('../../utils/ApiError');

class TaskService {
  async createTask(taskData, userId) {
    return await taskRepository.create({ ...taskData, createdBy: userId });
  }

  async getTasks(filter, options, user) {
    // If user is not ADMIN or MANAGER, only show tasks assigned to them or their projects.
    // Simplifying: USER role only sees tasks assigned to them.
    if (user.role === 'USER') {
      filter.assignedTo = user._id;
    }

    return await taskRepository.find(filter, options);
  }

  async getTaskById(id, user) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new ApiError(404, 'Task not found');
    }
    
    if (user.role === 'USER' && String(task.assignedTo?._id) !== String(user._id)) {
      throw new ApiError(403, 'You do not have permission to view this task');
    }

    return task;
  }

  async updateTask(id, updateData, user) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new ApiError(404, 'Task not found');
    }

    if (user.role === 'USER') {
      // User can only update their own task's status
      if (String(task.assignedTo?._id) !== String(user._id)) {
        throw new ApiError(403, 'You do not have permission to update this task');
      }
      // restrict update fields for user
      const allowedKeys = ['status'];
      const filteredUpdateData = {};
      for (const key of Object.keys(updateData)) {
        if (allowedKeys.includes(key)) {
          filteredUpdateData[key] = updateData[key];
        }
      }
      updateData = filteredUpdateData;
    }

    return await taskRepository.update(id, updateData);
  }

  async deleteTask(id) {
    const task = await taskRepository.delete(id);
    if (!task) {
      throw new ApiError(404, 'Task not found');
    }
    return task;
  }
}

module.exports = new TaskService();
