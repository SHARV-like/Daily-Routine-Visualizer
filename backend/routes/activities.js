const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');
const { protect } = require('../middleware/auth');
const { validateActivity } = require('../middleware/validate');

// All routes require authentication
router.use(protect);

// @route   GET /api/activities
// @desc    Get all activities for the authenticated user
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const { date, startDate, endDate, category } = req.query;
    const query = { userId: req.user._id };

    // Filter by date
    if (date) {
      const filterDate = new Date(date);
      filterDate.setHours(0, 0, 0, 0);
      const nextDay = new Date(filterDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: filterDate, $lt: nextDay };
    } else if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    const activities = await Activity.find(query)
      .sort({ startTime: 1 })
      .select('-__v');

    res.json({
      success: true,
      count: activities.length,
      data: activities
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/activities/:id
// @desc    Get a single activity
// @access  Private
router.get('/:id', async (req, res, next) => {
  try {
    const activity = await Activity.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.json({
      success: true,
      data: activity
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/activities
// @desc    Create a new activity
// @access  Private
router.post('/', validateActivity, async (req, res, next) => {
  try {
    const activityData = {
      ...req.body,
      userId: req.user._id
    };

    const activity = await Activity.create(activityData);

    res.status(201).json({
      success: true,
      data: activity
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/activities/:id
// @desc    Update an activity
// @access  Private
router.put('/:id', validateActivity, async (req, res, next) => {
  try {
    let activity = await Activity.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    activity = await Activity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: activity
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/activities/:id
// @desc    Delete an activity
// @access  Private
router.delete('/:id', async (req, res, next) => {
  try {
    const activity = await Activity.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    await Activity.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Activity deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/activities/stats/summary
// @desc    Get activity statistics summary
// @access  Private
router.get('/stats/summary', async (req, res, next) => {
  try {
    const { date, startDate, endDate } = req.query;
    const query = { userId: req.user._id };

    if (date) {
      const filterDate = new Date(date);
      filterDate.setHours(0, 0, 0, 0);
      const nextDay = new Date(filterDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: filterDate, $lt: nextDay };
    } else if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }

    const activities = await Activity.find(query);

    // Calculate statistics
    const totalDuration = activities.reduce((sum, act) => sum + act.duration, 0);
    const categoryStats = {};

    activities.forEach(activity => {
      if (!categoryStats[activity.category]) {
        categoryStats[activity.category] = {
          count: 0,
          totalDuration: 0
        };
      }
      categoryStats[activity.category].count++;
      categoryStats[activity.category].totalDuration += activity.duration;
    });

    res.json({
      success: true,
      data: {
        totalActivities: activities.length,
        totalDuration,
        categoryStats
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

