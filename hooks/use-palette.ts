'use client'

import { useState, useCallback, useMemo } from 'react'
import type { QuestionStatus } from '@/lib/mock-data'

export interface PaletteQuestion {
  id: number
  status: QuestionStatus
  selectedAnswer: string | null
}

interface UsePaletteOptions {
  totalQuestions: number
  initialCurrentQuestion?: number
}

interface UsePaletteReturn {
  currentQuestion: number
  questions: PaletteQuestion[]
  answeredCount: number
  flaggedCount: number
  unansweredCount: number
  skippedCount: number
  goToQuestion: (questionNumber: number) => void
  nextQuestion: () => void
  previousQuestion: () => void
  setAnswer: (questionId: number, answer: string | null) => void
  toggleFlag: (questionId: number) => void
  markAsSkipped: (questionId: number) => void
  markAsReviewed: (questionId: number) => void
  clearAnswer: (questionId: number) => void
  getQuestionStatus: (questionId: number) => QuestionStatus
  getFlaggedQuestions: () => PaletteQuestion[]
  getUnansweredQuestions: () => PaletteQuestion[]
}

export function usePalette({
  totalQuestions,
  initialCurrentQuestion = 1,
}: UsePaletteOptions): UsePaletteReturn {
  const [currentQuestion, setCurrentQuestion] = useState(initialCurrentQuestion)
  const [questions, setQuestions] = useState<PaletteQuestion[]>(() =>
    Array.from({ length: totalQuestions }, (_, i) => ({
      id: i + 1,
      status: 'unanswered' as QuestionStatus,
      selectedAnswer: null,
    }))
  )

  const goToQuestion = useCallback(
    (questionNumber: number) => {
      if (questionNumber >= 1 && questionNumber <= totalQuestions) {
        setCurrentQuestion(questionNumber)
      }
    },
    [totalQuestions]
  )

  const nextQuestion = useCallback(() => {
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion((prev) => prev + 1)
    }
  }, [currentQuestion, totalQuestions])

  const previousQuestion = useCallback(() => {
    if (currentQuestion > 1) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }, [currentQuestion])

  const setAnswer = useCallback((questionId: number, answer: string | null) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          const newStatus: QuestionStatus = answer
            ? q.status === 'flagged'
              ? 'flagged'
              : 'answered'
            : q.status === 'flagged'
            ? 'flagged'
            : 'unanswered'
          return { ...q, selectedAnswer: answer, status: newStatus }
        }
        return q
      })
    )
  }, [])

  const toggleFlag = useCallback((questionId: number) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          if (q.status === 'flagged') {
            // Unflag: go back to answered/unanswered based on selection
            return {
              ...q,
              status: q.selectedAnswer ? 'answered' : 'unanswered',
            }
          } else {
            return { ...q, status: 'flagged' }
          }
        }
        return q
      })
    )
  }, [])

  const markAsSkipped = useCallback((questionId: number) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId && !q.selectedAnswer
          ? { ...q, status: 'skipped' }
          : q
      )
    )
  }, [])

  const markAsReviewed = useCallback((questionId: number) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId ? { ...q, status: 'reviewed' } : q
      )
    )
  }, [])

  const clearAnswer = useCallback((questionId: number) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              selectedAnswer: null,
              status: q.status === 'flagged' ? 'flagged' : 'unanswered',
            }
          : q
      )
    )
  }, [])

  const getQuestionStatus = useCallback(
    (questionId: number): QuestionStatus => {
      const question = questions.find((q) => q.id === questionId)
      return question?.status || 'unanswered'
    },
    [questions]
  )

  const getFlaggedQuestions = useCallback(
    () => questions.filter((q) => q.status === 'flagged'),
    [questions]
  )

  const getUnansweredQuestions = useCallback(
    () => questions.filter((q) => !q.selectedAnswer),
    [questions]
  )

  const counts = useMemo(() => {
    let answered = 0
    let flagged = 0
    let unanswered = 0
    let skipped = 0

    questions.forEach((q) => {
      if (q.status === 'flagged') flagged++
      if (q.selectedAnswer) answered++
      else if (q.status === 'skipped') skipped++
      else if (q.status === 'unanswered') unanswered++
    })

    return { answered, flagged, unanswered, skipped }
  }, [questions])

  return {
    currentQuestion,
    questions,
    answeredCount: counts.answered,
    flaggedCount: counts.flagged,
    unansweredCount: counts.unanswered,
    skippedCount: counts.skipped,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    setAnswer,
    toggleFlag,
    markAsSkipped,
    markAsReviewed,
    clearAnswer,
    getQuestionStatus,
    getFlaggedQuestions,
    getUnansweredQuestions,
  }
}
