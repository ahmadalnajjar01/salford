const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Get trending courses with pagination
router.get('/trending', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const courses = await Course.find({ type: 'trending' })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Course.countDocuments({ type: 'trending' });
    const totalPages = Math.ceil(total / limit);

    res.json({
      courses,
      currentPage: page,
      totalPages,
      totalCourses: total,
    });
  } catch (error) {
    console.error('Error fetching trending courses:', error);
    res.status(500).json({ error: 'Failed to fetch trending courses' });
  }
});

// Get popular courses with pagination
router.get('/popular', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const courses = await Course.find({ type: 'popular' })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Course.countDocuments({ type: 'popular' });
    const totalPages = Math.ceil(total / limit);

    res.json({
      courses,
      currentPage: page,
      totalPages,
      totalCourses: total,
    });
  } catch (error) {
    console.error('Error fetching popular courses:', error);
    res.status(500).json({ error: 'Failed to fetch popular courses' }); // Ensure this matches
  }
});

// Search courses
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query || query.trim() === '') {
      return res.json({ courses: [] });
    }

    const searchQuery = {
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { instructor: { $regex: query, $options: 'i' } },
      ],
    };
    // Only include description if it exists in the schema
    if ('description' in Course.schema.paths) {
      searchQuery.$or.push({ description: { $regex: query, $options: 'i' } });
    }

    const courses = await Course.find(searchQuery).limit(20);

    res.json({ courses });
  } catch (error) {
    console.error('Error searching courses:', error);
    res.status(500).json({ error: 'Failed to search courses' });
  }
});

// Get course by ID with mock lessons
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    // Add mock lessons (replace with actual data later)
    course.lessons = [
      { _id: '1', title: 'Advance Prototyping', lessons: 48, chapters: 25, duration: '2hr 45min' },
      { _id: '2', title: 'UI Design With Figma', lessons: 48, chapters: 25, duration: '2hr 45min' },
      { _id: '3', title: 'How To Become UX Designer', lessons: 48, chapters: 25, duration: '2hr 45min' },
    ];
    res.json(course);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

// Create new course - أضف هذا في routes/courses.js
router.post('/', async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ error: 'Failed to create course' });
  }
});

module.exports = router;