const PracticeQuestion = require('../models/PracticeQuestion')

// @desc    Get practice questions by class and subject
// @route   GET /api/practice/:class/:subject
// @access  Public
exports.getPracticeQuestions = async (req, res) => {
  try {
    const { class: classNum, subject } = req.params
    const { limit, shuffle } = req.query

    let query = PracticeQuestion.find({
      class: classNum,
      subject: subject.toLowerCase(),
      isActive: true
    })

    // Get questions
    let questions = await query

    // Shuffle if requested
    if (shuffle === 'true') {
      questions = questions.sort(() => Math.random() - 0.5)
    }

    // Limit if requested
    if (limit) {
      questions = questions.slice(0, parseInt(limit))
    }

    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching practice questions',
      error: error.message
    })
  }
}

// @desc    Get single practice question
// @route   GET /api/practice/question/:id
// @access  Public
exports.getPracticeQuestion = async (req, res) => {
  try {
    const question = await PracticeQuestion.findById(req.params.id)

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      })
    }

    res.status(200).json({
      success: true,
      data: question
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching question',
      error: error.message
    })
  }
}

// @desc    Create practice question (Teacher/Admin only)
// @route   POST /api/practice
// @access  Private
exports.createPracticeQuestion = async (req, res) => {
  try {
    req.body.createdBy = req.user.id

    const question = await PracticeQuestion.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Question created successfully',
      data: question
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating question',
      error: error.message
    })
  }
}

// @desc    Update practice question
// @route   PUT /api/practice/:id
// @access  Private
exports.updatePracticeQuestion = async (req, res) => {
  try {
    let question = await PracticeQuestion.findById(req.params.id)

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      })
    }

    question = await PracticeQuestion.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    )

    res.status(200).json({
      success: true,
      message: 'Question updated successfully',
      data: question
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating question',
      error: error.message
    })
  }
}

// @desc    Delete practice question
// @route   DELETE /api/practice/:id
// @access  Private
exports.deletePracticeQuestion = async (req, res) => {
  try {
    const question = await PracticeQuestion.findById(req.params.id)

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      })
    }

    await question.deleteOne()

    res.status(200).json({
      success: true,
      message: 'Question deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting question',
      error: error.message
    })
  }
}
