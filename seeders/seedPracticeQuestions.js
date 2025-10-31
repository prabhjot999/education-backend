require('dotenv').config()
const mongoose = require('mongoose')
const PracticeQuestion = require('../models/PracticeQuestion')
const connectDB = require('../config/database')

// Sample practice questions for seeding
const practiceQuestionsData = [
  // Class 6 - Math
  {
    class: '6',
    subject: 'math',
    topic: 'Arithmetic',
    question: 'What is 15 + 28?',
    options: ['41', '42', '43', '44'],
    correctAnswer: 2,
    explanation: '15 + 28 = 43',
    difficulty: 'easy',
    points: 10
  },
  {
    class: '6',
    subject: 'math',
    topic: 'Multiplication',
    question: 'What is 8 × 7?',
    options: ['54', '56', '58', '60'],
    correctAnswer: 1,
    explanation: '8 times 7 equals 56',
    difficulty: 'easy',
    points: 10
  },
  {
    class: '6',
    subject: 'math',
    topic: 'Division',
    question: 'What is 144 ÷ 12?',
    options: ['10', '11', '12', '13'],
    correctAnswer: 2,
    explanation: '144 divided by 12 equals 12',
    difficulty: 'easy',
    points: 10
  },
  {
    class: '6',
    subject: 'math',
    topic: 'Exponents',
    question: 'What is the value of 5²?',
    options: ['10', '15', '20', '25'],
    correctAnswer: 3,
    explanation: '5² = 5 × 5 = 25',
    difficulty: 'easy',
    points: 10
  },
  {
    class: '6',
    subject: 'math',
    topic: 'Percentages',
    question: 'What is 25% of 80?',
    options: ['15', '20', '25', '30'],
    correctAnswer: 1,
    explanation: '25% of 80 = (25/100) × 80 = 20',
    difficulty: 'medium',
    points: 10
  },
  
  // Class 6 - Science
  {
    class: '6',
    subject: 'science',
    topic: 'Biology',
    question: 'Which organ pumps blood in the human body?',
    options: ['Liver', 'Heart', 'Kidney', 'Lungs'],
    correctAnswer: 1,
    explanation: 'The heart pumps blood throughout the body',
    difficulty: 'easy',
    points: 10
  },
  {
    class: '6',
    subject: 'science',
    topic: 'Physics',
    question: 'What is the boiling point of water?',
    options: ['90°C', '100°C', '110°C', '120°C'],
    correctAnswer: 1,
    explanation: 'Water boils at 100°C at standard atmospheric pressure',
    difficulty: 'easy',
    points: 10
  },
  
  // Class 9 - Math
  {
    class: '9',
    subject: 'math',
    topic: 'Algebra',
    question: 'Solve for x: 2x + 5 = 15',
    options: ['3', '4', '5', '6'],
    correctAnswer: 2,
    explanation: '2x = 15 - 5 = 10, so x = 5',
    difficulty: 'medium',
    points: 10
  },
  {
    class: '9',
    subject: 'math',
    topic: 'Geometry',
    question: 'Sum of angles in a triangle is:',
    options: ['90°', '180°', '270°', '360°'],
    correctAnswer: 1,
    explanation: 'The sum of all angles in a triangle is always 180°',
    difficulty: 'easy',
    points: 10
  },
  
  // Class 10 - Science
  {
    class: '10',
    subject: 'science',
    topic: 'Chemistry',
    question: 'What is the chemical formula of water?',
    options: ['H2O', 'CO2', 'O2', 'H2O2'],
    correctAnswer: 0,
    explanation: 'Water molecule consists of 2 hydrogen atoms and 1 oxygen atom',
    difficulty: 'easy',
    points: 10
  },
  {
    class: '10',
    subject: 'science',
    topic: 'Physics',
    question: 'The SI unit of force is:',
    options: ['Joule', 'Newton', 'Watt', 'Pascal'],
    correctAnswer: 1,
    explanation: 'Newton (N) is the SI unit of force',
    difficulty: 'easy',
    points: 10
  },
  
  // Class 12 - Math
  {
    class: '12',
    subject: 'math',
    topic: 'Calculus',
    question: 'What is the derivative of x²?',
    options: ['x', '2x', 'x³', '2'],
    correctAnswer: 1,
    explanation: 'd/dx(x²) = 2x',
    difficulty: 'medium',
    points: 10
  },
  {
    class: '12',
    subject: 'math',
    topic: 'Integration',
    question: 'What is ∫ 2x dx?',
    options: ['x', 'x² + C', '2x² + C', 'x²/2 + C'],
    correctAnswer: 1,
    explanation: '∫ 2x dx = x² + C (where C is the constant of integration)',
    difficulty: 'medium',
    points: 10
  }
]

// Seed function
const seedPracticeQuestions = async () => {
  try {
    console.log('🌱 Starting database seeding...\n')
    
    // Connect to MongoDB
    await connectDB()

    // Clear existing data
    console.log('🗑️  Clearing existing practice questions...')
    await PracticeQuestion.deleteMany({})
    console.log('✅ Cleared existing data\n')

    // Insert new data
    console.log('📝 Inserting practice questions...')
    const inserted = await PracticeQuestion.insertMany(practiceQuestionsData)
    console.log(`✅ Successfully inserted ${inserted.length} practice questions\n`)

    // Display summary
    console.log('📊 Summary by Class and Subject:')
    const summary = await PracticeQuestion.aggregate([
      {
        $group: {
          _id: { class: '$class', subject: '$subject' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.class': 1, '_id.subject': 1 } }
    ])

    summary.forEach(item => {
      console.log(`   Class ${item._id.class} - ${item._id.subject}: ${item.count} questions`)
    })

    console.log('\n✨ Database seeding completed successfully!')
    console.log('\n💡 Note: This is sample data. You can add more questions through the API or by extending this seed file.\n')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

// Run seeder
seedPracticeQuestions()
