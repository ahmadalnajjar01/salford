const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  lessons: { type: Number, required: true },
  chapters: { type: Number, required: true },
  duration: { type: String, required: true },
});

const courseSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['trending', 'popular'], 
    required: true 
  },
  title: { 
    type: String, 
    required: true 
  },
  instructor: { 
    type: String, 
    required: true 
  },
  price: { 
    type: String, 
    required: true 
  },
  image: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    default: '' 
  },
  lessons: [lessonSchema],
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

module.exports = mongoose.model('Course', courseSchema);