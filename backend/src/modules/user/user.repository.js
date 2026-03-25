const User = require('./user.model');

class UserRepository {
  async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  async findByEmail(email) {
    return await User.findOne({ email });
  }

  async findById(id) {
    return await User.findById(id);
  }

  async updateRefreshToken(id, refreshToken) {
    return await User.findByIdAndUpdate(id, { refreshToken }, { new: true });
  }

  async clearRefreshToken(id) {
    return await User.findByIdAndUpdate(id, { $unset: { refreshToken: 1 } });
  }
}

module.exports = new UserRepository();
