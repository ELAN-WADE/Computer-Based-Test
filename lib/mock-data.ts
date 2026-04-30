// Mock data for the CBT application

export type QuestionStatus = 'unanswered' | 'answered' | 'flagged' | 'skipped' | 'reviewed'

export interface Question {
  id: number
  text: string
  options: { label: string; text: string }[]
  correctAnswer: string
  marks: number
  topic: string
  type: 'MCQ' | 'MSQ' | 'True/False'
  difficulty: 1 | 2 | 3
}

export interface ExamQuestion extends Question {
  status: QuestionStatus
  selectedAnswer: string | null
  timeSpent: number
}

export interface Exam {
  id: string
  title: string
  subject: string
  duration: number // in minutes
  totalQuestions: number
  totalMarks: number
  scheduledAt: Date
  status: 'scheduled' | 'available' | 'in-progress' | 'completed'
  instructions: string[]
  passingScore: number
  negativeMarking: boolean
  allowedAttempts: number
}

export interface ExamResult {
  id: string
  examId: string
  examTitle: string
  date: Date
  score: number
  totalMarks: number
  percentage: number
  status: 'pass' | 'fail'
  timeTaken: number // in seconds
  attemptNumber: number
  topicBreakdown: {
    topic: string
    correct: number
    wrong: number
    unattempted: number
    total: number
  }[]
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'candidate' | 'admin' | 'examiner'
}

// Mock current user
export const currentUser: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'candidate',
}

// Mock upcoming exams
export const upcomingExams: Exam[] = [
  {
    id: 'exam-1',
    title: 'Advanced Mathematics',
    subject: 'Mathematics',
    duration: 60,
    totalQuestions: 50,
    totalMarks: 100,
    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    status: 'available',
    instructions: [
      'This exam contains 50 multiple-choice questions',
      'Each question carries 2 marks, no negative marking',
      'You cannot pause the timer once started',
      'Questions can be flagged for review and revisited',
      'Auto-save is enabled—your answers are preserved',
      'Use of calculators, phones, or external help is strictly prohibited',
      'Leaving fullscreen mode will trigger a warning',
    ],
    passingScore: 40,
    negativeMarking: false,
    allowedAttempts: 3,
  },
  {
    id: 'exam-2',
    title: 'Physics Fundamentals',
    subject: 'Physics',
    duration: 45,
    totalQuestions: 40,
    totalMarks: 80,
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    status: 'scheduled',
    instructions: [
      'This exam contains 40 multiple-choice questions',
      'Each question carries 2 marks',
      'Negative marking: -0.5 for wrong answers',
      'Calculator is allowed for this exam',
    ],
    passingScore: 32,
    negativeMarking: true,
    allowedAttempts: 2,
  },
  {
    id: 'exam-3',
    title: 'Chemistry Basics',
    subject: 'Chemistry',
    duration: 30,
    totalQuestions: 30,
    totalMarks: 60,
    scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    status: 'scheduled',
    instructions: [
      'This exam contains 30 multiple-choice questions',
      'Each question carries 2 marks, no negative marking',
      'Periodic table will be provided',
    ],
    passingScore: 24,
    negativeMarking: false,
    allowedAttempts: 3,
  },
]

// Mock exam results
export const examResults: ExamResult[] = [
  {
    id: 'result-1',
    examId: 'exam-old-1',
    examTitle: 'Advanced Algebra',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    score: 85,
    totalMarks: 100,
    percentage: 85,
    status: 'pass',
    timeTaken: 47 * 60 + 32,
    attemptNumber: 1,
    topicBreakdown: [
      { topic: 'Calculus', correct: 8, wrong: 2, unattempted: 0, total: 10 },
      { topic: 'Linear Algebra', correct: 7, wrong: 2, unattempted: 1, total: 10 },
      { topic: 'Statistics', correct: 9, wrong: 1, unattempted: 0, total: 10 },
      { topic: 'Geometry', correct: 6, wrong: 3, unattempted: 1, total: 10 },
      { topic: 'Trigonometry', correct: 8, wrong: 1, unattempted: 1, total: 10 },
    ],
  },
  {
    id: 'result-2',
    examId: 'exam-old-2',
    examTitle: 'Physics Fundamentals',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    score: 72,
    totalMarks: 100,
    percentage: 72,
    status: 'pass',
    timeTaken: 55 * 60 + 18,
    attemptNumber: 1,
    topicBreakdown: [
      { topic: 'Mechanics', correct: 7, wrong: 3, unattempted: 0, total: 10 },
      { topic: 'Thermodynamics', correct: 8, wrong: 2, unattempted: 0, total: 10 },
      { topic: 'Optics', correct: 6, wrong: 3, unattempted: 1, total: 10 },
      { topic: 'Electromagnetism', correct: 7, wrong: 2, unattempted: 1, total: 10 },
      { topic: 'Modern Physics', correct: 8, wrong: 2, unattempted: 0, total: 10 },
    ],
  },
  {
    id: 'result-3',
    examId: 'exam-old-3',
    examTitle: 'Chemistry Basics',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    score: 68,
    totalMarks: 100,
    percentage: 68,
    status: 'fail',
    timeTaken: 28 * 60 + 45,
    attemptNumber: 1,
    topicBreakdown: [
      { topic: 'Organic Chemistry', correct: 5, wrong: 4, unattempted: 1, total: 10 },
      { topic: 'Inorganic Chemistry', correct: 7, wrong: 2, unattempted: 1, total: 10 },
      { topic: 'Physical Chemistry', correct: 6, wrong: 3, unattempted: 1, total: 10 },
      { topic: 'Biochemistry', correct: 8, wrong: 2, unattempted: 0, total: 10 },
      { topic: 'Analytical Chemistry', correct: 8, wrong: 1, unattempted: 1, total: 10 },
    ],
  },
]

// Mock questions for an exam
export const examQuestions: Question[] = [
  {
    id: 1,
    text: 'What is the derivative of f(x) = 3x² + 2x - 5 with respect to x?',
    options: [
      { label: 'A', text: '6x + 2' },
      { label: 'B', text: '3x² + 2' },
      { label: 'C', text: '6x² + 2x' },
      { label: 'D', text: '3x + 2' },
    ],
    correctAnswer: 'A',
    marks: 2,
    topic: 'Calculus',
    type: 'MCQ',
    difficulty: 2,
  },
  {
    id: 2,
    text: 'If A is a 3x3 matrix and det(A) = 5, what is det(2A)?',
    options: [
      { label: 'A', text: '10' },
      { label: 'B', text: '40' },
      { label: 'C', text: '20' },
      { label: 'D', text: '8' },
    ],
    correctAnswer: 'B',
    marks: 2,
    topic: 'Linear Algebra',
    type: 'MCQ',
    difficulty: 3,
  },
  {
    id: 3,
    text: 'The integral of sin(x)cos(x)dx equals:',
    options: [
      { label: 'A', text: 'sin²(x)/2 + C' },
      { label: 'B', text: '-cos²(x)/2 + C' },
      { label: 'C', text: 'sin(2x)/4 + C' },
      { label: 'D', text: 'All of the above' },
    ],
    correctAnswer: 'D',
    marks: 2,
    topic: 'Calculus',
    type: 'MCQ',
    difficulty: 2,
  },
  {
    id: 4,
    text: 'What is the probability of getting exactly 3 heads in 5 coin tosses?',
    options: [
      { label: 'A', text: '5/16' },
      { label: 'B', text: '10/32' },
      { label: 'C', text: '3/8' },
      { label: 'D', text: '1/4' },
    ],
    correctAnswer: 'B',
    marks: 2,
    topic: 'Statistics',
    type: 'MCQ',
    difficulty: 2,
  },
  {
    id: 5,
    text: 'In a right triangle, if one angle is 30°, what is the ratio of the opposite side to the hypotenuse?',
    options: [
      { label: 'A', text: '1/2' },
      { label: 'B', text: '√3/2' },
      { label: 'C', text: '1/√2' },
      { label: 'D', text: '√3' },
    ],
    correctAnswer: 'A',
    marks: 2,
    topic: 'Trigonometry',
    type: 'MCQ',
    difficulty: 1,
  },
]

// Generate 50 questions for the full exam
export function generateExamQuestions(count: number = 50): Question[] {
  const topics = ['Calculus', 'Linear Algebra', 'Statistics', 'Geometry', 'Trigonometry']
  const questions: Question[] = [...examQuestions]

  for (let i = examQuestions.length + 1; i <= count; i++) {
    const topic = topics[(i - 1) % topics.length]
    questions.push({
      id: i,
      text: `Sample question ${i} about ${topic}. This is a placeholder question that would contain the actual mathematical problem or concept to be tested.`,
      options: [
        { label: 'A', text: `Option A for question ${i}` },
        { label: 'B', text: `Option B for question ${i}` },
        { label: 'C', text: `Option C for question ${i}` },
        { label: 'D', text: `Option D for question ${i}` },
      ],
      correctAnswer: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)],
      marks: 2,
      topic,
      type: 'MCQ',
      difficulty: (Math.floor(Math.random() * 3) + 1) as 1 | 2 | 3,
    })
  }

  return questions
}

// Dashboard stats
export const dashboardStats = {
  upcoming: 3,
  completed: 12,
  avgScore: 78,
  certificates: 2,
}

// Admin stats
export const adminStats = {
  examsCreated: 12,
  activeNow: 3,
  completionRate: 89,
  avgScore: 74.5,
}

// Admin ongoing exams
export const ongoingExams = [
  {
    id: 'ongoing-1',
    title: 'Advanced Mathematics',
    candidates: 45,
    normal: 42,
    alerts: 3,
  },
  {
    id: 'ongoing-2',
    title: 'Physics Final',
    candidates: 32,
    normal: 31,
    alerts: 1,
  },
  {
    id: 'ongoing-3',
    title: 'Chemistry Quiz',
    candidates: 28,
    normal: 28,
    alerts: 0,
  },
]
