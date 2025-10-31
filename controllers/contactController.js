const Contact = require('../models/Contact')

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
exports.submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    // Create contact entry
    const contact = await Contact.create({
      name,
      email,
      subject,
      message
    })

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting us! We will get back to you soon.',
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        subject: contact.subject
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting contact form',
      error: error.message
    })
  }
}

// @desc    Get all contact submissions (Admin/Teacher only)
// @route   GET /api/contact
// @access  Private (Admin/Teacher)
exports.getContacts = async (req, res) => {
  try {
    const { status, limit = 50 } = req.query

    let filter = {}
    if (status) filter.status = status

    const contacts = await Contact.find(filter)
      .sort('-createdAt')
      .limit(parseInt(limit))

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contacts',
      error: error.message
    })
  }
}

// @desc    Get single contact
// @route   GET /api/contact/:id
// @access  Private (Admin/Teacher)
exports.getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      })
    }

    res.status(200).json({
      success: true,
      data: contact
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contact',
      error: error.message
    })
  }
}

// @desc    Update contact status
// @route   PUT /api/contact/:id
// @access  Private (Admin/Teacher)
exports.updateContact = async (req, res) => {
  try {
    const { status, reply } = req.body

    const updateData = { status }
    if (reply) {
      updateData.reply = reply
      updateData.repliedAt = Date.now()
      updateData.repliedBy = req.user.id
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    )

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Contact updated successfully',
      data: contact
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating contact',
      error: error.message
    })
  }
}

// @desc    Delete contact
// @route   DELETE /api/contact/:id
// @access  Private (Admin only)
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      })
    }

    await contact.deleteOne()

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting contact',
      error: error.message
    })
  }
}
