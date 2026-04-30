'use client'

import { createClient } from './client'
import type { ExamAttempt } from '@/lib/types/database'

export async function saveAnswer(attemptId: string, questionId: string, answer: string) {
  const supabase = createClient()
  
  // First get current answers
  const { data: attempt, error: fetchError } = await supabase
    .from('exam_attempts')
    .select('answers')
    .eq('id', attemptId)
    .single()

  if (fetchError) throw fetchError

  // Update with new answer
  const updatedAnswers = {
    ...(attempt?.answers || {}),
    [questionId]: answer
  }

  const { error } = await supabase
    .from('exam_attempts')
    .update({ answers: updatedAnswers })
    .eq('id', attemptId)

  if (error) throw error
}

export async function toggleFlagQuestion(attemptId: string, questionId: string) {
  const supabase = createClient()
  
  // First get current flagged questions
  const { data: attempt, error: fetchError } = await supabase
    .from('exam_attempts')
    .select('flagged_questions')
    .eq('id', attemptId)
    .single()

  if (fetchError) throw fetchError

  const currentFlagged = attempt?.flagged_questions || []
  const updatedFlagged = currentFlagged.includes(questionId)
    ? currentFlagged.filter((id: string) => id !== questionId)
    : [...currentFlagged, questionId]

  const { error } = await supabase
    .from('exam_attempts')
    .update({ flagged_questions: updatedFlagged })
    .eq('id', attemptId)

  if (error) throw error
  return updatedFlagged
}

export async function submitExam(
  attemptId: string, 
  answers: Record<string, string>,
  timeSpentSeconds: number
) {
  const supabase = createClient()

  // Get attempt with exam and questions
  const { data: attempt, error: attemptError } = await supabase
    .from('exam_attempts')
    .select(`
      *,
      exam:exams(*, questions:questions(*))
    `)
    .eq('id', attemptId)
    .single()

  if (attemptError) throw attemptError

  const questions = attempt.exam.questions
  let correctCount = 0

  // Calculate score
  questions.forEach((question: { id: string; correct_answer: string }) => {
    if (answers[question.id] === question.correct_answer) {
      correctCount++
    }
  })

  const totalQuestions = questions.length
  const percentage = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0
  const passed = percentage >= attempt.exam.passing_score

  // Update attempt
  const { data: updatedAttempt, error: updateError } = await supabase
    .from('exam_attempts')
    .update({
      answers,
      completed_at: new Date().toISOString(),
      score: correctCount,
      percentage: Math.round(percentage * 100) / 100,
      passed,
      time_spent_seconds: timeSpentSeconds,
      status: 'completed'
    })
    .eq('id', attemptId)
    .select()
    .single()

  if (updateError) throw updateError

  // Add to leaderboard
  await supabase
    .from('leaderboard_entries')
    .insert({
      exam_id: attempt.exam_id,
      candidate_name: attempt.candidate_name,
      score: correctCount,
      percentage: Math.round(percentage * 100) / 100,
      time_spent_seconds: timeSpentSeconds,
      attempt_id: attemptId
    })

  // Create certificate if passed
  if (passed) {
    const certificateNumber = `CBT-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    await supabase
      .from('certificates')
      .insert({
        attempt_id: attemptId,
        certificate_number: certificateNumber,
        candidate_name: attempt.candidate_name,
        exam_title: attempt.exam.title,
        score: correctCount,
        valid_until: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
      })
  }

  return {
    ...updatedAttempt,
    totalQuestions,
    correctCount,
    percentage,
    passed
  } as ExamAttempt & { totalQuestions: number; correctCount: number }
}

export async function getExamWithQuestions(examId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('exams')
    .select(`
      *,
      category:categories(*),
      questions:questions(*)
    `)
    .eq('id', examId)
    .single()

  if (error) throw error
  return data
}
