const express = require('express')
const router = express.Router()
const {
  getQuizzes,
  getQuiz,
  submitQuiz,
  createQuiz,
  updateQuiz,
  deleteQuiz
} = require('../controllers/quizController')
const { protect, authorize } = require('../middleware/auth')

router.get('/', getQuizzes)
router.get('/:id', getQuiz)
router.post('/:id/submit', protect, submitQuiz)

// Protected routes (teacher/admin only)
router.post('/', protect, authorize('teacher', 'admin'), createQuiz)
router.put('/:id', protect, authorize('teacher', 'admin'), updateQuiz)
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteQuiz)

module.exports = router
