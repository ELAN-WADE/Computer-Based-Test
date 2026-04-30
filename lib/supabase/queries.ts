import { createClient } from './server'
import type { 
  Exam, 
  Question, 
  ExamAttempt, 
  Category, 
  StudyMaterial, 
  LeaderboardEntry,
  Certificate 
} from '@/lib/types/database'

// Categories
export async function getCategories() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')
  
  if (error) throw error
  return data as Category[]
}

// Exams
export async function getExams(filters?: { 
  category_id?: string
  is_practice?: boolean
  difficulty?: string
  status?: string 
}) {
  const supabase = await createClient()
  let query = supabase
    .from('exams')
    .select(`
      *,
      category:categories(*)
    `)
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (filters?.category_id) {
    query = query.eq('category_id', filters.category_id)
  }
  if (filters?.is_practice !== undefined) {
    query = query.eq('is_practice', filters.is_practice)
  }
  if (filters?.difficulty) {
    query = query.eq('difficulty', filters.difficulty)
  }

  const { data, error } = await query
  if (error) throw error
  return data as (Exam & { category: Category | null })[]
}

export async function getExamById(examId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exams')
    .select(`
      *,
      category:categories(*)
    `)
    .eq('id', examId)
    .single()

  if (error) throw error
  return data as Exam & { category: Category | null }
}

export async function getExamQuestions(examId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('exam_id', examId)
    .order('order_index')

  if (error) throw error
  return data as Question[]
}

// Attempts
export async function createExamAttempt(attemptData: {
  exam_id: string
  candidate_name: string
  candidate_email?: string
}) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exam_attempts')
    .insert({
      exam_id: attemptData.exam_id,
      candidate_name: attemptData.candidate_name,
      candidate_email: attemptData.candidate_email || null,
      status: 'in_progress',
      answers: {},
      flagged_questions: []
    })
    .select()
    .single()

  if (error) throw error
  return data as ExamAttempt
}

export async function updateExamAttempt(attemptId: string, updateData: Partial<ExamAttempt>) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exam_attempts')
    .update(updateData)
    .eq('id', attemptId)
    .select()
    .single()

  if (error) throw error
  return data as ExamAttempt
}

export async function getAttemptById(attemptId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exam_attempts')
    .select(`
      *,
      exam:exams(*, category:categories(*))
    `)
    .eq('id', attemptId)
    .single()

  if (error) throw error
  return data as ExamAttempt & { exam: Exam & { category: Category | null } }
}

export async function getAttemptsByCandidate(candidateName: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exam_attempts')
    .select(`
      *,
      exam:exams(*, category:categories(*))
    `)
    .eq('candidate_name', candidateName)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as (ExamAttempt & { exam: Exam & { category: Category | null } })[]
}

// Study Materials
export async function getStudyMaterials(filters?: { 
  exam_id?: string
  category_id?: string
  material_type?: string 
}) {
  const supabase = await createClient()
  let query = supabase
    .from('study_materials')
    .select(`
      *,
      category:categories(*),
      exam:exams(*)
    `)
    .order('order_index')

  if (filters?.exam_id) {
    query = query.eq('exam_id', filters.exam_id)
  }
  if (filters?.category_id) {
    query = query.eq('category_id', filters.category_id)
  }
  if (filters?.material_type) {
    query = query.eq('material_type', filters.material_type)
  }

  const { data, error } = await query
  if (error) throw error
  return data as (StudyMaterial & { category: Category | null; exam: Exam | null })[]
}

// Leaderboard
export async function getLeaderboard(examId?: string, limit = 10) {
  const supabase = await createClient()
  let query = supabase
    .from('leaderboard_entries')
    .select(`
      *,
      exam:exams(*)
    `)
    .order('percentage', { ascending: false })
    .order('time_spent_seconds', { ascending: true })
    .limit(limit)

  if (examId) {
    query = query.eq('exam_id', examId)
  }

  const { data, error } = await query
  if (error) throw error
  return data as (LeaderboardEntry & { exam: Exam })[]
}

export async function addToLeaderboard(entry: {
  exam_id: string
  candidate_name: string
  score: number
  percentage: number
  time_spent_seconds: number
  attempt_id: string
}) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('leaderboard_entries')
    .insert(entry)
    .select()
    .single()

  if (error) throw error
  return data as LeaderboardEntry
}

// Certificates
export async function createCertificate(certificateData: {
  attempt_id: string
  candidate_name: string
  exam_title: string
  score: number
}) {
  const supabase = await createClient()
  const certificateNumber = `CBT-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
  
  const { data, error } = await supabase
    .from('certificates')
    .insert({
      ...certificateData,
      certificate_number: certificateNumber,
      valid_until: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() // 1 year
    })
    .select()
    .single()

  if (error) throw error
  return data as Certificate
}

export async function getCertificateByAttempt(attemptId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('attempt_id', attemptId)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  return data as Certificate | null
}

export async function getCertificatesByCandidate(candidateName: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('candidate_name', candidateName)
    .order('issued_at', { ascending: false })

  if (error) throw error
  return data as Certificate[]
}
