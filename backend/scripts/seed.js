const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Activity = require('../models/Activity');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/daily-routine-visualizer';

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Activity.deleteMany({});
    console.log('Cleared existing data');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 10);

    const user1 = await User.create({
      username: 'user1',
      email: 'user1@example.com',
      password: hashedPassword,
      role: 'user',
      preferences: {
        theme: 'light',
        chartColors: 'default'
      }
    });

    const admin = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      preferences: {
        theme: 'dark',
        chartColors: 'default'
      }
    });

    console.log('Created sample users');

    // Create sample activities for user1
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const activities = [
      {
        userId: user1._id,
        name: 'Sleep',
        category: 'Sleep',
        duration: 8,
        startTime: new Date(today.getTime() - 8 * 60 * 60 * 1000), // 8 hours ago
        endTime: new Date(today),
        date: today,
        notes: 'Good night sleep'
      },
      {
        userId: user1._id,
        name: 'Work',
        category: 'Work',
        duration: 7,
        startTime: new Date(today.getTime() + 9 * 60 * 60 * 1000), // 9 AM
        endTime: new Date(today.getTime() + 16 * 60 * 60 * 1000), // 4 PM
        date: today,
        notes: 'Regular work hours'
      },
      {
        userId: user1._id,
        name: 'Exercise',
        category: 'Exercise',
        duration: 1,
        startTime: new Date(today.getTime() + 17 * 60 * 60 * 1000), // 5 PM
        endTime: new Date(today.getTime() + 18 * 60 * 60 * 1000), // 6 PM
        date: today,
        notes: 'Gym session'
      },
      {
        userId: user1._id,
        name: 'Entertainment',
        category: 'Entertainment',
        duration: 2,
        startTime: new Date(today.getTime() + 19 * 60 * 60 * 1000), // 7 PM
        endTime: new Date(today.getTime() + 21 * 60 * 60 * 1000), // 9 PM
        date: today,
        notes: 'Watching movies'
      },
      {
        userId: user1._id,
        name: 'Study',
        category: 'Study',
        duration: 3,
        startTime: new Date(today.getTime() + 6 * 60 * 60 * 1000), // 6 AM
        endTime: new Date(today.getTime() + 9 * 60 * 60 * 1000), // 9 AM
        date: today,
        notes: 'Morning study session'
      }
    ];

    // Add some past activities
    for (let i = 1; i <= 7; i++) {
      const pastDate = new Date(today);
      pastDate.setDate(pastDate.getDate() - i);
      pastDate.setHours(0, 0, 0, 0);

      activities.push({
        userId: user1._id,
        name: 'Work',
        category: 'Work',
        duration: 8,
        startTime: new Date(pastDate.getTime() + 9 * 60 * 60 * 1000),
        endTime: new Date(pastDate.getTime() + 17 * 60 * 60 * 1000),
        date: pastDate,
        notes: `Work day ${i} days ago`
      });

      activities.push({
        userId: user1._id,
        name: 'Sleep',
        category: 'Sleep',
        duration: 7.5,
        startTime: new Date(pastDate.getTime() - 7.5 * 60 * 60 * 1000),
        endTime: new Date(pastDate),
        date: pastDate,
        notes: 'Sleep'
      });
    }

    await Activity.insertMany(activities);
    console.log(`Created ${activities.length} sample activities`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample login credentials:');
    console.log('User: user1@example.com / password123');
    console.log('Admin: admin@example.com / password123');
    console.log('\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

