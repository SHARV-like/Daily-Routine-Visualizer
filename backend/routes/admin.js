const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Activity = require('../models/Activity');
const { protect, admin } = require('../middleware/auth');

// All routes require admin authentication
router.use(protect);
router.use(admin);

// @route   GET /api/admin/users
// @desc    Get all users with statistics
// @access  Private/Admin
router.get('/users', async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    // Get activity count for each user
    const usersWithStats = await Promise.all(
      users.map(async (user) => {
        const activityCount = await Activity.countDocuments({ userId: user._id });
        return {
          ...user.toObject(),
          activityCount
        };
      })
    );

    res.json({
      success: true,
      count: usersWithStats.length,
      data: usersWithStats
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/users/:id
// @desc    Get a single user with detailed stats
// @access  Private/Admin
router.get('/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const activityCount = await Activity.countDocuments({ userId: user._id });
    const activities = await Activity.find({ userId: user._id }).sort({ date: -1 }).limit(10);

    res.json({
      success: true,
      data: {
        ...user.toObject(),
        activityCount,
        recentActivities: activities
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete a user
// @access  Private/Admin
router.delete('/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot delete your own account' });
    }

    // Delete user and their activities
    await Activity.deleteMany({ userId: user._id });
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/admin/users/:id/deactivate
// @desc    Deactivate a user (can be extended to add isActive field)
// @access  Private/Admin
router.put('/users/:id/deactivate', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // For now, we'll just return a message. In production, you'd add an isActive field
    res.json({
      success: true,
      message: 'User deactivation feature - extend User model with isActive field'
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/analytics
// @desc    Get analytics data
// @access  Private/Admin
router.get('/analytics', async (req, res, next) => {
  try {
    const { period = 'month' } = req.query; // day, week, month
    const now = new Date();
    let startDate;

    switch (period) {
      case 'day':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      default:
        startDate = new Date(now.setMonth(now.getMonth() - 1));
    }

    // Total users
    const totalUsers = await User.countDocuments();

    // New users in period
    const newUsers = await User.countDocuments({ createdAt: { $gte: startDate } });

    // Total activities
    const totalActivities = await Activity.countDocuments();

    // Activities in period
    const activitiesInPeriod = await Activity.countDocuments({
      date: { $gte: startDate }
    });

    // Category statistics
    const categoryStats = await Activity.aggregate([
      {
        $match: { date: { $gte: startDate } }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalDuration: { $sum: '$duration' }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // User engagement (users with activities in period)
    const activeUsers = await Activity.distinct('userId', {
      date: { $gte: startDate }
    });

    // Daily activity trends
    const dailyTrends = await Activity.aggregate([
      {
        $match: { date: { $gte: startDate } }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          count: { $sum: 1 },
          totalDuration: { $sum: '$duration' }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalUsers,
          newUsers,
          totalActivities,
          activitiesInPeriod,
          activeUsers: activeUsers.length
        },
        categoryStats,
        dailyTrends,
        period
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

