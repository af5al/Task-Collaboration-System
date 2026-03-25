const { z } = require('zod');
const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  try {
    const parsedParams = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    // Override request body, query and params with parsed ones (so default values / coerced types apply)
    req.body = parsedParams.body;
    req.query = parsedParams.query;
    req.params = parsedParams.params;
    next();
  } catch (err) {
    if (err instanceof z.ZodError) {
      const errorMessages = err.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
      return next(new ApiError(400, 'Validation Error', errorMessages));
    }
    next(err);
  }
};

module.exports = validate;
