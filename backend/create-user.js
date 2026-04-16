const { User } = require('./models');
const bcrypt = require('bcryptjs');

async function seedUser() {
  try {
    const existingUser = await User.findOne({ where: { username: 'testuser' } });
    if (!existingUser) {
      // The User model hook handles password hashing automatically!
      await User.create({
        username: 'testuser',
        password: 'password123',
        role: 'employee'
      });
      console.log('✅ Success: Test user created!');
      console.log('Username: testuser');
      console.log('Password: password123');
    } else {
      console.log('ℹ️ Test user already exists.');
    }
  } catch (error) {
    console.error('❌ Error creating test user:', error);
  }
}

seedUser();
