const router = express.Router()
const {
  submitContact,
  getContacts,
  getContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController')
const { protect, authorize } = require('../middleware/auth')

// Public route
router.post('/', submitContact)

// Protected routes (Teacher/Admin only)
router.get('/', protect, authorize('teacher', 'admin'), getContacts)
router.get('/:id', protect, authorize('teacher', 'admin'), getContact)
router.put('/:id', protect, authorize('teacher', 'admin'), updateContact)
router.delete('/:id', protect, authorize('admin'), deleteContact)

module.exports = router
