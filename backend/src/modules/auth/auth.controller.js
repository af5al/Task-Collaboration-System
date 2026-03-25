const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const authService = require('./auth.service');

const register = catchAsync(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  res.status(201).json(new ApiResponse(201, { user, accessToken, refreshToken }, 'User registered successfully'));
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.login(email, password);
  res.status(200).json(new ApiResponse(200, { user, accessToken, refreshToken }, 'Login successful'));
});

const refresh = catchAsync(async (req, res) => {
  const { refreshToken } = req.body;
  const tokens = await authService.refreshTokens(refreshToken);
  res.status(200).json(new ApiResponse(200, tokens, 'Token refreshed successfully'));
});

const logout = catchAsync(async (req, res) => {
  await authService.logout(req.user._id);
  res.status(200).json(new ApiResponse(200, {}, 'User logged out successfully'));
});

module.exports = {
  register,
  login,
  refresh,
  logout,
};
