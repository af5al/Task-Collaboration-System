const { z } = require('zod');

const createTask = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
    status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    projectId: z.string().min(1, 'projectId is required'),
    assignedTo: z.string().optional(),
    dueDate: z.string().optional(),
  }),
});

const updateTask = z.object({
  params: z.object({
    id: z.string(),
  }),
  body: z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    assignedTo: z.string().optional(),
    dueDate: z.string().optional(),
  }),
});

module.exports = {
  createTask,
  updateTask,
};
