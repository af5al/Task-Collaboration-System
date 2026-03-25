const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../user/user.repository');
const ApiError = require('../../utils/ApiError');

class AuthService {
  async register(data) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ApiError(400, 'User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await userRepository.create({ ...data, password: hashedPassword });

    const { accessToken, refreshToken } = await this.generateAccessAndRefreshTokens(user._id);

    return { user, accessToken, refreshToken };
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    console.log(user);
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const { accessToken, refreshToken } = await this.generateAccessAndRefreshTokens(user._id);

    return { user, accessToken, refreshToken };
  }

  async refreshTokens(incomingRefreshToken) {
    try {
      const decodedToken = jwt.verify(incomingRefreshToken, process.env.JWT_REFRESH_SECRET);
      const user = await userRepository.findById(decodedToken.id);

      if (!user || user.refreshToken !== incomingRefreshToken) {
        throw new ApiError(401, 'Refresh token is expired or invalid');
      }

      const { accessToken, refreshToken } = await this.generateAccessAndRefreshTokens(user._id);
      return { accessToken, refreshToken };
    } catch (error) {
      throw new ApiError(401, error?.message || 'Invalid refresh token');
    }
  }

  async logout(userId) {
    await userRepository.clearRefreshToken(userId);
  }

  async generateAccessAndRefreshTokens(userId) {
    const accessToken = jwt.sign(
      { id: userId },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { id: userId },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    await userRepository.updateRefreshToken(userId, refreshToken);

    return { accessToken, refreshToken };
  }
}

module.exports = new AuthService();
