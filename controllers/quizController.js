const Quiz = require('../models/Quiz')

// @desc    Get all quizzes (with filters)
// @route   GET /api/quizzes
// @access  Public
exports.getQuizzes = async (req, res) => {
  try {
    const { class: classNum, subject, difficulty } = req.query

    let filter = { isActive: true }
    
    if (classNum) filter.class = classNum
    if (subject) filter.subject = subject.toLowerCase()
    if (difficulty) filter.difficulty = difficulty

    const quizzes = await Quiz.find(filter)
      .populate('createdBy', 'name email')
      .select('-questions.correctAnswer -questions.explanation')
      .sort('-createdAt')

    res.status(200).json({
      success: true,
      count: quizzes.length,
      data: quizzes
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quizzes',
      error: error.message
    })
  }
}

// @desc    Get single quiz
// @route   GET /api/quizzes/:id
// @access  Public
exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate('createdBy', 'name email')

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      })
    }

    // Don't send answers for active attempts
    const quizData = quiz.toObject()
    quizData.questions = quizData.questions.map(q => ({
      question: q.question,
      options: q.options,
      marks: q.marks,
      _id: q._id
    }))

    res.status(200).json({
      success: true,
      data: quizData
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quiz',
      error: error.message
    })
  }
}

// @desc    Get quiz with answers (after submission)
// @route   POST /api/quizzes/:id/submit
// @access  Private
exports.submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      })
    }

    const { answers, timeTaken } = req.body

    // Calculate score
    let correctCount = 0
    let totalMarks = 0
    const results = []

    quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index]
      const isCorrect = userAnswer === question.correctAnswer
      
      if (isCorrect) {
        correctCount++
        totalMarks += question.marks
      }

      results.push({
        questionId: question._id,
        question: question.question,
        options: question.options,
        correctAnswer: question.correctAnswer,
        userAnswer,
        isCorrect,
        marks: isCorrect ? question.marks : 0,
        explanation: question.explanation
      })
    })

    const percentage = (totalMarks / quiz.totalMarks) * 100
    const passed = totalMarks >= quiz.passingMarks

    // Increment attempt count
    quiz.attemptCount += 1
    await quiz.save()

    res.status(200).json({
      success: true,
      data: {
        quizId: quiz._id,
        quizTitle: quiz.title,
        totalQuestions: quiz.questions.length,
        correctAnswers: correctCount,
        totalMarks: quiz.totalMarks,
        scoredMarks: totalMarks,
        percentage: percentage.toFixed(2),
        passed,
        passingMarks: quiz.passingMarks,
        timeTaken,
        results
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting quiz',
      error: error.message
    })
  }
}

// @desc    Create quiz (Teacher/Admin only)
// @route   POST /api/quizzes
// @access  Private
exports.createQuiz = async (req, res) => {
  try {
    req.body.createdBy = req.user.id

    const quiz = await Quiz.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      data: quiz
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating quiz',
      error: error.message
    })
  }
}

// @desc    Update quiz
// @route   PUT /api/quizzes/:id
// @access  Private
exports.updateQuiz = async (req, res) => {
  try {
    let quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      })
    }

    quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    res.status(200).json({
      success: true,
      message: 'Quiz updated successfully',
      data: quiz
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating quiz',
      error: error.message
    })
  }
}

// @desc    Delete quiz
// @route   DELETE /api/quizzes/:id
// @access  Private
exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      })
    }

    await quiz.deleteOne()

    res.status(200).json({
      success: true,
      message: 'Quiz deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting quiz',
      error: error.message
    })
  }
}
