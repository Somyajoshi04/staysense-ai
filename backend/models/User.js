const mongoose = require('mongoose');

const inMemoryUsers = [];

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    unique: true
  },
  passwordHash: {
    type: String,
    required: [true, 'Password hash is required']
  }
}, {
  timestamps: true
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function findByEmail(email) {
  try {
    if (mongoose.connection.readyState === 1) {
      return await User.findOne({ email });
    }
  } catch (error) {
    console.error('findByEmail error:', error);
  }

  return inMemoryUsers.find(user => user.email === email) || null;
}

async function createUser({ email, passwordHash }) {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = new User({ email, passwordHash });
      await user.save();
      return user;
    }
  } catch (error) {
    console.error('createUser error:', error);
  }

  const user = {
    id: `user-${Date.now()}`,
    email,
    passwordHash,
    createdAt: new Date()
  };

  inMemoryUsers.push(user);
  return user;
}

async function findById(id) {
  try {
    if (mongoose.connection.readyState === 1) {
      return await User.findById(id);
    }
  } catch (error) {
    console.error('findById error:', error);
  }

  return inMemoryUsers.find(user => user.id === id) || null;
}

module.exports = {
  findByEmail,
  createUser,
  findById
};
