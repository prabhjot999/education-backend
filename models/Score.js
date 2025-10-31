const mongoose = require('mongoose')

const scoreSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['practice', 'quiz'],
    required: true
  },
  // For practice sessions
  practiceSession: {
    class: String,
    subject: String,
    questionsAttempted: Number,
    correctAnswers: Number,
    wrongAnswers: Number,
    skippedQuestions: Number
  },
  // For quizzes
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz'
  },
  quizTitle: String,
  quizSubject: String,
  quizClass: String,
  
  // Common fields
  score: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true
  },
  timeTaken: {
    type: Number, // in seconds
    default: 0
  },
  answers: [{
    questionId: String,
    selectedAnswer: Number,
    isCorrect: Boolean,
    timeTaken: Number
  }],
  passed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// Indexes for leaderboard and user history
scoreSchema.index({ user: 1, completedAt: -1 })
scoreSchema.index({ quiz: 1, score: -1 })
scoreSchema.index({ type: 1, percentage: -1 })
scoreSchema.index({ 'practiceSession.class': 1, 'practiceSession.subject': 1 })

module.exports = mongoose.model('Score', scoreSchema)
