const mongoose = require('mongoose')

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide quiz title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true
  },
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
  chapter: {
    type: String,
    trim: true
  },
  timeLimit: {
    type: Number, // in minutes
    default: 30
  },
  totalMarks: {
    type: Number,
    required: true
  },
  passingMarks: {
    type: Number,
    required: true
  },
  questions: [{
    question: {
      type: String,
      required: true,
      trim: true
    },
    options: [{
      type: String,
      required: true,
      trim: true
    }],
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      max: 3
    },
    marks: {
      type: Number,
      default: 1
    },
    explanation: {
      type: String,
      trim: true
    }
  }],
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  attemptCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

// Index for faster queries
quizSchema.index({ class: 1, subject: 1 })
quizSchema.index({ createdBy: 1 })
quizSchema.index({ isActive: 1 })

module.exports = mongoose.model('Quiz', quizSchema)
