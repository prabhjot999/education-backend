const Score = require('../models/Score')
const Quiz = require('../models/Quiz')

// @desc    Save score/result
// @route   POST /api/scores
// @access  Private
exports.saveScore = async (req, res) => {
  try {
    req.body.user = req.user.id

    const score = await Score.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Score saved successfully',
      data: score
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error saving score',
      error: error.message
    })
  }
}

// @desc    Get user's scores/history
// @route   GET /api/scores/my-scores
// @access  Private
exports.getMyScores = async (req, res) => {
  try {
    const { type, limit = 20 } = req.query

    let filter = { user: req.user.id }
    if (type) filter.type = type

    const scores = await Score.find(filter)
      .populate('quiz', 'title subject class')
      .sort('-completedAt')
      .limit(parseInt(limit))

    res.status(200).json({
      success: true,
      count: scores.length,
      data: scores
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching scores',
      error: error.message
    })
  }
}

// @desc    Get user's statistics
// @route   GET /api/scores/stats
// @access  Private
exports.getMyStats = async (req, res) => {
  try {
    const userId = req.user.id

    // Total attempts
    const totalAttempts = await Score.countDocuments({ user: userId })

    // Practice stats
    const practiceScores = await Score.find({ user: userId, type: 'practice' })
    const practiceStats = {
      totalAttempts: practiceScores.length,
      averageScore: practiceScores.length > 0
        ? (practiceScores.reduce((sum, s) => sum + s.percentage, 0) / practiceScores.length).toFixed(2)
        : 0,
      totalQuestions: practiceScores.reduce((sum, s) => sum + s.totalQuestions, 0),
      correctAnswers: practiceScores.reduce((sum, s) => sum + s.score, 0)
    }

    // Quiz stats
    const quizScores = await Score.find({ user: userId, type: 'quiz' })
    const quizStats = {
      totalAttempts: quizScores.length,
      averageScore: quizScores.length > 0
        ? (quizScores.reduce((sum, s) => sum + s.percentage, 0) / quizScores.length).toFixed(2)
        : 0,
      passed: quizScores.filter(s => s.passed).length,
      failed: quizScores.filter(s => !s.passed).length
    }

    // Recent activity (last 5)
    const recentActivity = await Score.find({ user: userId })
      .populate('quiz', 'title')
      .sort('-completedAt')
      .limit(5)
      .select('type score percentage completedAt quizTitle practiceSession')

    res.status(200).json({
      success: true,
      data: {
        totalAttempts,
        practice: practiceStats,
        quizzes: quizStats,
        recentActivity
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    })
  }
}

// @desc    Get leaderboard for a quiz
// @route   GET /api/scores/leaderboard/:quizId
// @access  Public
exports.getQuizLeaderboard = async (req, res) => {
  try {
    const { quizId } = req.params
    const { limit = 10 } = req.query

    const leaderboard = await Score.find({ quiz: quizId })
      .populate('user', 'name class')
      .sort('-score -percentage')
      .limit(parseInt(limit))

    res.status(200).json({
      success: true,
      count: leaderboard.length,
      data: leaderboard
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leaderboard',
      error: error.message
    })
  }
}

// @desc    Get global leaderboard
// @route   GET /api/scores/leaderboard
// @access  Public
exports.getGlobalLeaderboard = async (req, res) => {
  try {
    const { type = 'quiz', limit = 50 } = req.query

    const scores = await Score.aggregate([
      { $match: { type } },
      {
        $group: {
          _id: '$user',
          totalScore: { $sum: '$score' },
          averagePercentage: { $avg: '$percentage' },
          totalAttempts: { $sum: 1 }
        }
      },
      { $sort: { averagePercentage: -1, totalScore: -1 } },
      { $limit: parseInt(limit) }
    ])

    // Populate user details
    await Score.populate(scores, { path: '_id', select: 'name class' })

    res.status(200).json({
      success: true,
      count: scores.length,
      data: scores
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leaderboard',
      error: error.message
    })
  }
}
