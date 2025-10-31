const mongoose = require('mongoose')

const practiceQuestionSchema = new mongoose.Schema({
  class: {
    type: String,
    required: [true, 'Please specify class level'],
    enum: ['6', '7', '8', '9', '10', '11', '12']
  },
  subject: {
    type: String,
    required: [true, 'Please specify subject'],
    enum: ['math', 'science', 'english', 'social', 'computer', 'hindi']
  },
  topic: {
    type: String,
    trim: true
  },
  question: {
    type: String,
    required: [true, 'Please provide question text'],
    trim: true
  },
  options: [{
    type: String,
    required: true,
    trim: true
  }],
  correctAnswer: {
    type: Number,
    required: [true, 'Please specify correct answer index'],
    min: 0,
    max: 3
  },
  explanation: {
    type: String,
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  points: {
    type: Number,
    default: 10
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
})

// Index for faster queries
practiceQuestionSchema.index({ class: 1, subject: 1 })
practiceQuestionSchema.index({ difficulty: 1 })

module.exports = mongoose.model('PracticeQuestion', practiceQuestionSchema)
