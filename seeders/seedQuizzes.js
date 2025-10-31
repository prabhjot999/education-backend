require('dotenv').config()
const mongoose = require('mongoose')
const Quiz = require('../models/Quiz')
const User = require('../models/User')
const connectDB = require('../config/database')

// Sample quizzes for seeding
const quizzesData = [
  {
    title: 'Basic Mathematics - Class 6',
    description: 'Test your knowledge of basic arithmetic operations',
    class: '6',
    subject: 'math',
    chapter: 'Arithmetic Operations',
    timeLimit: 20,
    totalMarks: 50,
    passingMarks: 25,
    difficulty: 'easy',
    questions: [
      {
        question: 'What is 25 + 37?',
        options: ['60', '61', '62', '63'],
        correctAnswer: 2,
        marks: 5,
        explanation: '25 + 37 = 62'
      },
      {
        question: 'What is 9 × 6?',
        options: ['52', '54', '56', '58'],
        correctAnswer: 1,
        marks: 5,
        explanation: '9 times 6 equals 54'
      },
      {
        question: 'What is 100 ÷ 4?',
        options: ['20', '25', '30', '35'],
        correctAnswer: 1,
        marks: 5,
        explanation: '100 divided by 4 equals 25'
      },
      {
        question: 'What is 50% of 120?',
        options: ['50', '60', '70', '80'],
        correctAnswer: 1,
        marks: 5,
        explanation: '50% of 120 = (50/100) × 120 = 60'
      },
      {
        question: 'Which number is prime?',
        options: ['12', '15', '17', '18'],
        correctAnswer: 2,
        marks: 5,
        explanation: '17 is a prime number (only divisible by 1 and itself)'
      },
      {
        question: 'What is the LCM of 3 and 4?',
        options: ['7', '12', '14', '16'],
        correctAnswer: 1,
        marks: 5,
        explanation: 'LCM of 3 and 4 is 12'
      },
      {
        question: 'What is 3/4 + 1/4?',
        options: ['1/2', '3/4', '1', '5/4'],
        correctAnswer: 2,
        marks: 5,
        explanation: '3/4 + 1/4 = 4/4 = 1'
      },
      {
        question: 'Area of square with side 8cm?',
        options: ['32 cm²', '48 cm²', '64 cm²', '72 cm²'],
        correctAnswer: 2,
        marks: 5,
        explanation: 'Area = side × side = 8 × 8 = 64 cm²'
      },
      {
        question: 'What is 12²?',
        options: ['124', '132', '144', '156'],
        correctAnswer: 2,
        marks: 5,
        explanation: '12 × 12 = 144'
      },
      {
        question: 'What is 75 - 28?',
        options: ['45', '46', '47', '48'],
        correctAnswer: 2,
        marks: 5,
        explanation: '75 - 28 = 47'
      }
    ]
  },
  {
    title: 'Science Fundamentals - Class 9',
    description: 'Basic concepts of Physics, Chemistry, and Biology',
    class: '9',
    subject: 'science',
    chapter: 'General Science',
    timeLimit: 25,
    totalMarks: 40,
    passingMarks: 20,
    difficulty: 'medium',
    questions: [
      {
        question: 'What is the SI unit of electric current?',
        options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
        correctAnswer: 1,
        marks: 4,
        explanation: 'The SI unit of electric current is Ampere (A)'
      },
      {
        question: 'Which gas is most abundant in Earth\'s atmosphere?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
        correctAnswer: 2,
        marks: 4,
        explanation: 'Nitrogen makes up about 78% of the atmosphere'
      },
      {
        question: 'What is the powerhouse of the cell?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'],
        correctAnswer: 1,
        marks: 4,
        explanation: 'Mitochondria produce energy (ATP) for the cell'
      },
      {
        question: 'What is the chemical symbol for Gold?',
        options: ['Go', 'Gd', 'Au', 'Ag'],
        correctAnswer: 2,
        marks: 4,
        explanation: 'Au comes from the Latin word "Aurum"'
      },
      {
        question: 'What is the speed of light in vacuum?',
        options: ['3×10⁸ m/s', '3×10⁶ m/s', '3×10⁷ m/s', '3×10⁹ m/s'],
        correctAnswer: 0,
        marks: 4,
        explanation: 'Speed of light is approximately 3×10⁸ meters per second'
      },
      {
        question: 'Which vitamin is produced by the skin when exposed to sunlight?',
        options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'],
        correctAnswer: 3,
        marks: 4,
        explanation: 'Vitamin D is synthesized when skin is exposed to UV rays'
      },
      {
        question: 'What is the pH of pure water?',
        options: ['6', '7', '8', '9'],
        correctAnswer: 1,
        marks: 4,
        explanation: 'Pure water has a neutral pH of 7'
      },
      {
        question: 'Which planet is known as the Red Planet?',
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correctAnswer: 1,
        marks: 4,
        explanation: 'Mars appears red due to iron oxide on its surface'
      },
      {
        question: 'What is the smallest unit of life?',
        options: ['Atom', 'Molecule', 'Cell', 'Organ'],
        correctAnswer: 2,
        marks: 4,
        explanation: 'The cell is the smallest unit that can perform all life functions'
      },
      {
        question: 'Which law states that energy cannot be created or destroyed?',
        options: ['Newton\'s Law', 'Ohm\'s Law', 'Law of Conservation of Energy', 'Boyle\'s Law'],
        correctAnswer: 2,
        marks: 4,
        explanation: 'The Law of Conservation of Energy states energy can only be transformed'
      }
    ]
  },
  {
    title: 'Advanced Calculus - Class 12',
    description: 'Test your understanding of differentiation and integration',
    class: '12',
    subject: 'math',
    chapter: 'Calculus',
    timeLimit: 30,
    totalMarks: 50,
    passingMarks: 25,
    difficulty: 'hard',
    questions: [
      {
        question: 'What is the derivative of sin(x)?',
        options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'],
        correctAnswer: 0,
        marks: 5,
        explanation: 'd/dx[sin(x)] = cos(x)'
      },
      {
        question: 'What is ∫ 1/x dx?',
        options: ['x + C', 'ln|x| + C', '1/x² + C', 'e^x + C'],
        correctAnswer: 1,
        marks: 5,
        explanation: 'The integral of 1/x is ln|x| + C'
      },
      {
        question: 'What is the derivative of e^x?',
        options: ['xe^(x-1)', 'e^x', 'xe^x', 'e^(x-1)'],
        correctAnswer: 1,
        marks: 5,
        explanation: 'd/dx[e^x] = e^x'
      },
      {
        question: 'Using the product rule, d/dx[x·sin(x)] = ?',
        options: ['sin(x)', 'x·cos(x)', 'sin(x) + x·cos(x)', 'cos(x)'],
        correctAnswer: 2,
        marks: 5,
        explanation: 'Product rule: d/dx[u·v] = u\'v + uv\', so sin(x) + x·cos(x)'
      },
      {
        question: 'What is ∫ cos(x) dx?',
        options: ['sin(x) + C', '-sin(x) + C', 'cos(x) + C', '-cos(x) + C'],
        correctAnswer: 0,
        marks: 5,
        explanation: 'The integral of cos(x) is sin(x) + C'
      },
      {
        question: 'What is the second derivative of x³?',
        options: ['3x²', '6x', '3x', '6'],
        correctAnswer: 1,
        marks: 5,
        explanation: 'First derivative is 3x², second derivative is 6x'
      },
      {
        question: 'What is lim(x→0) [sin(x)/x]?',
        options: ['0', '1', '∞', 'undefined'],
        correctAnswer: 1,
        marks: 5,
        explanation: 'This is a standard limit equal to 1'
      },
      {
        question: 'What is the integral of e^(2x)?',
        options: ['e^(2x) + C', '2e^(2x) + C', '(1/2)e^(2x) + C', 'e^x + C'],
        correctAnswer: 2,
        marks: 5,
        explanation: '∫ e^(ax) dx = (1/a)e^(ax) + C'
      },
      {
        question: 'Chain rule: d/dx[sin(2x)] = ?',
        options: ['cos(2x)', '2cos(2x)', 'sin(2x)', '2sin(2x)'],
        correctAnswer: 1,
        marks: 5,
        explanation: 'Chain rule: d/dx[f(g(x))] = f\'(g(x))·g\'(x) = cos(2x)·2'
      },
      {
        question: 'What is ∫₀^π sin(x) dx?',
        options: ['0', '1', '2', 'π'],
        correctAnswer: 2,
        marks: 5,
        explanation: '[-cos(x)]₀^π = -cos(π) - (-cos(0)) = 1 + 1 = 2'
      }
    ]
  }
]

// Seed function
const seedQuizzes = async () => {
  try {
    console.log('🌱 Starting quiz seeding...\n')
    
    // Connect to MongoDB
    await connectDB()

    // Find or create a teacher user for the quizzes
    let teacher = await User.findOne({ role: 'teacher' })
    
    if (!teacher) {
      console.log('👨‍🏫 Creating default teacher account...')
      teacher = await User.create({
        name: 'Admin Teacher',
        email: 'teacher@eduverse.com',
        password: 'password123',
        role: 'teacher',
        class: '12'
      })
      console.log('✅ Teacher account created (Email: teacher@eduverse.com, Password: password123)\n')
    } else {
      console.log('✅ Using existing teacher account\n')
    }

    // Clear existing quizzes
    console.log('🗑️  Clearing existing quizzes...')
    await Quiz.deleteMany({})
    console.log('✅ Cleared existing data\n')

    // Insert new quizzes
    console.log('📝 Inserting quizzes...')
    const quizzesWithCreator = quizzesData.map(quiz => ({
      ...quiz,
      createdBy: teacher._id
    }))
    
    const inserted = await Quiz.insertMany(quizzesWithCreator)
    console.log(`✅ Successfully inserted ${inserted.length} quizzes\n`)

    // Display summary
    console.log('📊 Quizzes Created:')
    inserted.forEach((quiz, index) => {
      console.log(`   ${index + 1}. ${quiz.title} (Class ${quiz.class} - ${quiz.subject})`)
      console.log(`      Questions: ${quiz.questions.length} | Total Marks: ${quiz.totalMarks}`)
    })

    console.log('\n✨ Quiz seeding completed successfully!\n')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding quizzes:', error)
    process.exit(1)
  }
}

// Run seeder
seedQuizzes()
