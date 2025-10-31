const express = require('express')
const router = express.Router()
const {
  saveScore,
  getMyScores,
  getMyStats,
  getQuizLeaderboard,
  getGlobalLeaderboard
} = require('../controllers/scoreController')
const { protect } = require('../middleware/auth')

router.post('/', protect, saveScore)
router.get('/my-scores', protect, getMyScores)
router.get('/stats', protect, getMyStats)
router.get('/leaderboard/quiz/:quizId', getQuizLeaderboard)
router.get('/leaderboard', getGlobalLeaderboard)

module.exports = router
