'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/cbt/header'
import { ProgressRing } from '@/components/cbt/progress-ring'
import { StatusBadge } from '@/components/cbt/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import {
  Download,
  RotateCcw,
  Clock,
  Target,
  CheckCircle,
  XCircle,
  MinusCircle,
} from 'lucide-react'
import { upcomingExams, examResults, generateExamQuestions } from '@/lib/mock-data'

export default function ResultsPage() {
  const params = useParams()
  const examId = params.examId as string

  const exam = upcomingExams.find((e) => e.id === examId) || upcomingExams[0]
  const result = examResults[0] // Use first mock result

  const [animatedScore, setAnimatedScore] = useState(0)
  const [showResults, setShowResults] = useState(false)

  // Animate score count up
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowResults(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!showResults) return

    const duration = 2000
    const steps = 60
    const increment = result.percentage / steps
    let current = 0

    const interval = setInterval(() => {
      current += increment
      if (current >= result.percentage) {
        setAnimatedScore(result.percentage)
        clearInterval(interval)
      } else {
        setAnimatedScore(Math.round(current))
      }
    }, duration / steps)

    return () => clearInterval(interval)
  }, [showResults, result.percentage])

  const questions = generateExamQuestions(exam.totalQuestions)

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Score Reveal Section */}
        <Card className="mb-8 overflow-hidden">
          <div
            className={`bg-gradient-to-b ${
              result.status === 'pass'
                ? 'from-emerald-50 to-white'
                : 'from-red-50 to-white'
            } p-8 text-center`}
          >
            <h1 className="mb-6 text-h2 text-foreground">Your Result</h1>

            <div className="mb-6 flex justify-center">
              <ProgressRing
                percentage={showResults ? result.percentage : 0}
                size={160}
                strokeWidth={12}
              >
                <div className="text-center">
                  <p className="text-display font-bold">{animatedScore}%</p>
                  <StatusBadge
                    variant={result.status}
                    className="mt-1"
                  />
                </div>
              </ProgressRing>
            </div>

            <p className="text-lg text-muted-foreground">
              {result.score} / {result.totalMarks} marks
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>
                  Time: {formatTime(result.timeTaken)} / {exam.duration}:00
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span>
                  Attempt: {result.attemptNumber} of {exam.allowedAttempts}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Performance Breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-h2">Performance Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.topicBreakdown.map((topic) => {
                const percentage = (topic.correct / topic.total) * 100
                return (
                  <div key={topic.topic} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{topic.topic}</span>
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <span className="flex items-center gap-1 text-emerald-600">
                          <CheckCircle className="h-4 w-4" />
                          {topic.correct}
                        </span>
                        <span className="flex items-center gap-1 text-red-600">
                          <XCircle className="h-4 w-4" />
                          {topic.wrong}
                        </span>
                        <span className="flex items-center gap-1 text-gray-400">
                          <MinusCircle className="h-4 w-4" />
                          {topic.unattempted}
                        </span>
                      </div>
                    </div>
                    <Progress
                      value={percentage}
                      className="h-2"
                    />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mb-8 flex flex-wrap gap-3">
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Download className="h-4 w-4" />
            Download Certificate
          </Button>
          <Button variant="outline" className="gap-2">
            Review Answers
          </Button>
          {result.status === 'fail' && (
            <Button variant="outline" className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Retake Exam
            </Button>
          )}
        </div>

        {/* Question Review */}
        <Card>
          <CardHeader>
            <CardTitle className="text-h2">Question Review</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {questions.slice(0, 10).map((question, index) => {
                // Simulate some wrong answers
                const isCorrect = index % 3 !== 2
                const userAnswer = isCorrect
                  ? question.correctAnswer
                  : question.options[0].label

                return (
                  <AccordionItem key={question.id} value={`q-${question.id}`}>
                    <AccordionTrigger className="text-left hover:no-underline">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                            isCorrect
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <XCircle className="h-4 w-4" />
                          )}
                        </span>
                        <span className="font-medium">Q{question.id}.</span>
                        <span className="text-muted-foreground line-clamp-1">
                          {question.text}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pl-9 pt-2">
                        <p className="text-foreground">{question.text}</p>

                        <div className="space-y-2">
                          {question.options.map((option) => {
                            const isUserAnswer = option.label === userAnswer
                            const isCorrectAnswer =
                              option.label === question.correctAnswer

                            return (
                              <div
                                key={option.label}
                                className={`flex items-start gap-3 rounded-lg border p-3 ${
                                  isCorrectAnswer
                                    ? 'border-emerald-300 bg-emerald-50'
                                    : isUserAnswer && !isCorrect
                                    ? 'border-red-300 bg-red-50'
                                    : 'border-gray-200'
                                }`}
                              >
                                <span
                                  className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                                    isCorrectAnswer
                                      ? 'bg-emerald-600 text-white'
                                      : isUserAnswer && !isCorrect
                                      ? 'bg-red-600 text-white'
                                      : 'bg-gray-100 text-gray-600'
                                  }`}
                                >
                                  {isCorrectAnswer ? (
                                    <CheckCircle className="h-4 w-4" />
                                  ) : isUserAnswer && !isCorrect ? (
                                    <XCircle className="h-4 w-4" />
                                  ) : (
                                    option.label
                                  )}
                                </span>
                                <span
                                  className={
                                    isCorrectAnswer
                                      ? 'text-emerald-800'
                                      : isUserAnswer && !isCorrect
                                      ? 'text-red-800'
                                      : ''
                                  }
                                >
                                  {option.text}
                                </span>
                              </div>
                            )
                          })}
                        </div>

                        {!isCorrect && (
                          <div className="rounded-lg bg-blue-50 p-4">
                            <p className="text-sm font-medium text-blue-800">
                              Explanation:
                            </p>
                            <p className="mt-1 text-sm text-blue-700">
                              The correct answer is {question.correctAnswer} because this follows the standard mathematical principle for this type of problem.
                            </p>
                          </div>
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )
              })}
            </Accordion>

            <div className="mt-6 text-center">
              <Link href="/dashboard">
                <Button variant="outline">Back to Dashboard</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
