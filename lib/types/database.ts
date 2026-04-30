export type Category = {
  id: string
  name: string
  description: string | null
  icon: string
  color: string
  created_at: string
}

export type Exam = {
  id: string
  title: string
  description: string | null
  category_id: string | null
  duration_minutes: number
  total_questions: number
  passing_score: number
  is_practice: boolean
  is_timed: boolean
  difficulty: 'easy' | 'medium' | 'hard'
  instructions: string[] | null
  status: 'draft' | 'published' | 'archived'
  start_date: string | null
  end_date: string | null
  created_at: string
  updated_at: string
  category?: Category
}

export type Question = {
  id: string
  exam_id: string
  category_id: string | null
  question_text: string
  question_type: 'multiple_choice' | 'true_false' | 'fill_blank'
  options: string[]
  correct_answer: string
  explanation: string | null
  difficulty: 'easy' | 'medium' | 'hard'
  points: number
  order_index: number
  created_at: string
}

export type ExamAttempt = {
  id: string
  exam_id: string
  candidate_name: string
  candidate_email: string | null
  started_at: string
  completed_at: string | null
  answers: Record<string, string>
  flagged_questions: string[]
  score: number | null
  percentage: number | null
  passed: boolean | null
  time_spent_seconds: number | null
  status: 'in_progress' | 'completed' | 'abandoned'
  created_at: string
  exam?: Exam
}

export type StudyMaterial = {
  id: string
  exam_id: string | null
  category_id: string | null
  title: string
  description: string | null
  material_type: 'pdf' | 'video' | 'article' | 'link'
  url: string | null
  content: string | null
  duration_minutes: number | null
  order_index: number
  created_at: string
  category?: Category
  exam?: Exam
}

export type Certificate = {
  id: string
  attempt_id: string
  certificate_number: string
  candidate_name: string
  exam_title: string
  score: number
  issued_at: string
  valid_until: string | null
  pdf_url: string | null
  created_at: string
}

export type LeaderboardEntry = {
  id: string
  exam_id: string
  candidate_name: string
  score: number
  percentage: number
  time_spent_seconds: number | null
  attempt_id: string
  rank: number | null
  created_at: string
  exam?: Exam
}

// API Response types
export type ExamWithDetails = Exam & {
  category: Category | null
  questions_count: number
  materials_count: number
}

export type AttemptWithExam = ExamAttempt & {
  exam: Exam & { category: Category | null }
}

export type LeaderboardWithExam = LeaderboardEntry & {
  exam: Exam
}
