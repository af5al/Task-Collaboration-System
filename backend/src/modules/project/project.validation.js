const { z } = require('zod');

const createProject = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().optional(),
    members: z.array(z.string()).optional(),
  }),
});

const updateProject = z.object({
  params: z.object({
    id: z.string(),
  }),
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    members: z.array(z.string()).optional(),
  }),
});

module.exports = {
  createProject,
  updateProject,
};
