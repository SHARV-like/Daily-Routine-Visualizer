const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Activity = require('../models/Activity');
const { protect } = require('../middleware/auth');
const { validateUpdateUser, validateChangePassword } = require('../middleware/validate');
const bcrypt = require('bcryptjs');

// All routes require authentication
router.use(protect);

// @route   GET /api/user/:id
// @desc    Get user details
// @access  Private
router.get('/:id', async (req, res, next) => {
  try {
    // Users can only access their own profile unless admin
    if (req.params.id !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user activity count
    const activityCount = await Activity.countDocuments({ userId: user._id });

    res.json({
      success: true,
      data: {
        ...user.toObject(),
        activityCount
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/user/profile/me
// @desc    Get current user profile
// @access  Private
router.get('/profile/me', async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const activityCount = await Activity.countDocuments({ userId: req.user._id });

    res.json({
      success: true,
      data: {
        ...user.toObject(),
        activityCount
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/user/profile/me
// @desc    Update current user profile
// @access  Private
router.put('/profile/me', validateUpdateUser, async (req, res, next) => {
  try {
    const { username, email, preferences } = req.body;
    const updateData = {};

    if (username) {
      // Check if username is already taken
      const existingUser = await User.findOne({ username, _id: { $ne: req.user._id } });
      if (existingUser) {
        return res.status(400).json({ message: 'Username already taken' });
      }
      updateData.username = username;
    }

    if (email) {
      // Check if email is already taken
      const existingUser = await User.findOne({ email, _id: { $ne: req.user._id } });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already taken' });
      }
      updateData.email = email;
    }

    if (preferences) {
      updateData.preferences = {
        ...req.user.preferences,
        ...preferences
      };
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/user/password/change
// @desc    Change user password
// @access  Private
router.put('/password/change', validateChangePassword, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify current password
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

