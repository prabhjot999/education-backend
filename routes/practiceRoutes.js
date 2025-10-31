const express = require('express')
const router = express.Router()
const {
  getPracticeQuestions,
  getPracticeQuestion,
  createPracticeQuestion,
  updatePracticeQuestion,
  deletePracticeQuestion
} = require('../controllers/practiceController')
const { protect, authorize } = require('../middleware/auth')

router.get('/:class/:subject', getPracticeQuestions)
router.get('/question/:id', getPracticeQuestion)

// Protected routes (teacher/admin only)
router.post('/', protect, authorize('teacher', 'admin'), createPracticeQuestion)
router.put('/:id', protect, authorize('teacher', 'admin'), updatePracticeQuestion)
router.delete('/:id', protect, authorize('teacher', 'admin'), deletePracticeQuestion)

module.exports = router
