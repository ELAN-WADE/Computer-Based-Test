'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ExamTimer } from '@/components/cbt/exam-timer'
import { QuestionPalette } from '@/components/cbt/question-palette'
import { OptionCard } from '@/components/cbt/option-card'
import { useExamTimer } from '@/hooks/use-exam-timer'
import { usePalette } from '@/hooks/use-palette'
import { useAutoSave } from '@/hooks/use-auto-save'
import { useFullscreen } from '@/hooks/use-fullscreen'
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts'
import { upcomingExams, generateExamQuestions } from '@/lib/mock-data'
import {
  Menu,
  HelpCircle,
  Maximize,
  Minimize,
  Flag,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react'

export default function ExamTakePage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.examId as string

  const exam = upcomingExams.find((e) => e.id === examId) || upcomingExams[0]
  const [questions] = useState(() => generateExamQuestions(exam.totalQuestions))
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [showFinishWarning, setShowFinishWarning] = useState(false)

  // Timer hook
  const {
    formattedTime,
    isWarning,
    isCritical,
    start: startTimer,
    timeRemaining,
  } = useExamTimer({
    initialTime: exam.duration * 60,
    onTimeUp: () => {
      router.push(`/exam/${examId}/submit`)
    },
    onWarning: () => {
      // Could show a toast notification here
    },
  })

  // Palette hook
  const {
    currentQuestion,
    questions: paletteQuestions,
    answeredCount,
    flaggedCount,
    unansweredCount,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    setAnswer,
    toggleFlag,
    clearAnswer,
  } = usePalette({
    totalQuestions: exam.totalQuestions,
  })

  // Auto-save hook
  const { formattedLastSaved, isSaving } = useAutoSave({
    data: paletteQuestions,
    onSave: async () => {
      // Simulate saving to backend
      await new Promise((resolve) => setTimeout(resolve, 500))
    },
    debounceMs: 3000,
  })

  // Fullscreen hook
  const { isFullscreen, toggleFullscreen, isSupported } = useFullscreen()

  // Get current question data
  const currentQuestionData = questions[currentQuestion - 1]
  const currentPaletteQuestion = paletteQuestions[currentQuestion - 1]

  // Handle option selection
  const handleOptionSelect = useCallback(
    (optionIndex: number) => {
      const option = currentQuestionData.options[optionIndex]
      if (option) {
        setAnswer(currentQuestion, option.label)
      }
    },
    [currentQuestion, currentQuestionData, setAnswer]
  )

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onOptionSelect: handleOptionSelect,
    onNext: nextQuestion,
    onPrevious: previousQuestion,
    onFlag: () => toggleFlag(currentQuestion),
    onPaletteToggle: () => setPaletteOpen((prev) => !prev),
    onSubmit: () => setShowFinishWarning(true),
  })

  // Start timer on mount
  useEffect(() => {
    startTimer()
  }, [startTimer])

  // Handle finish exam
  const handleFinishExam = () => {
    router.push(`/exam/${examId}/submit`)
  }

  // Check if can show finish button (after 15 min elapsed for example)
  const elapsedTime = exam.duration * 60 - timeRemaining
  const canFinish = elapsedTime >= 60 // Allow finish after 1 minute for demo

  return (
    <div className="exam-mode flex min-h-screen flex-col bg-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-slate-700 bg-slate-900 px-4">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <Sheet open={paletteOpen} onOpenChange={setPaletteOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Question palette</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0 border-slate-700">
              <QuestionPalette
                questions={paletteQuestions}
                currentQuestion={currentQuestion}
                onQuestionSelect={(num) => {
                  goToQuestion(num)
                  setPaletteOpen(false)
                }}
                onClose={() => setPaletteOpen(false)}
                answeredCount={answeredCount}
                flaggedCount={flaggedCount}
                unansweredCount={unansweredCount}
              />
            </SheetContent>
          </Sheet>

          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-white">{exam.title}</h1>
            <p className="text-xs text-slate-400">MCQ</p>
          </div>
        </div>

        {/* Center - Timer */}
        <ExamTimer
          formattedTime={formattedTime}
          isWarning={isWarning}
          isCritical={isCritical}
        />

        {/* Right section */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="hidden text-slate-400 hover:bg-slate-800 hover:text-white sm:flex"
          >
            <HelpCircle className="h-5 w-5" />
            <span className="sr-only">Help</span>
          </Button>

          {isSupported && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="hidden text-slate-400 hover:bg-slate-800 hover:text-white sm:flex"
            >
              {isFullscreen ? (
                <Minimize className="h-5 w-5" />
              ) : (
                <Maximize className="h-5 w-5" />
              )}
              <span className="sr-only">
                {isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              </span>
            </Button>
          )}

          <Button
            onClick={() => setShowFinishWarning(true)}
            disabled={!canFinish}
            className={cn(
              'bg-red-600 text-white hover:bg-red-700',
              !canFinish && 'cursor-not-allowed opacity-50'
            )}
          >
            Finish Exam
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center px-4 py-8">
        <div className="w-full max-w-3xl">
          {/* Question Header */}
          <div className="mb-6 flex items-center justify-between">
            <span className="text-lg font-semibold text-white">
              Question {currentQuestion} of {exam.totalQuestions}
            </span>
            <span className="rounded-full bg-slate-700 px-3 py-1 text-sm text-slate-300">
              {currentQuestionData.marks} marks
            </span>
          </div>

          {/* Question Text */}
          <div className="mb-8 rounded-xl bg-slate-800 p-6">
            <p className="text-lg leading-relaxed text-white">
              {currentQuestionData.text}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestionData.options.map((option, index) => (
              <OptionCard
                key={option.label}
                label={option.label}
                text={option.text}
                isSelected={currentPaletteQuestion?.selectedAnswer === option.label}
                onClick={() => handleOptionSelect(index)}
              />
            ))}
          </div>

          {/* Question Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={() => clearAnswer(currentQuestion)}
              disabled={!currentPaletteQuestion?.selectedAnswer}
              className="gap-2 border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <Trash2 className="h-4 w-4" />
              Clear Response
            </Button>

            <Button
              variant="outline"
              onClick={() => toggleFlag(currentQuestion)}
              className={cn(
                'gap-2 border-slate-600',
                currentPaletteQuestion?.status === 'flagged'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-400 hover:bg-amber-500/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Flag className="h-4 w-4" />
              {currentPaletteQuestion?.status === 'flagged'
                ? 'Unflag'
                : 'Flag for Review'}
            </Button>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <footer className="sticky bottom-0 border-t border-slate-700 bg-slate-800 px-4 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Button
            variant="outline"
            onClick={previousQuestion}
            disabled={currentQuestion === 1}
            className="gap-2 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span className="hidden sm:inline">
              Question List (Press Esc)
            </span>
            <span className="flex items-center gap-1.5">
              {isSaving ? (
                <>
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Auto-saved {formattedLastSaved}
                </>
              )}
            </span>
          </div>

          <Button
            onClick={nextQuestion}
            disabled={currentQuestion === exam.totalQuestions}
            className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </footer>

      {/* Finish Warning Modal */}
      {showFinishWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-xl bg-slate-800 p-6">
            <h2 className="mb-4 text-xl font-bold text-white">
              Are you sure you want to finish?
            </h2>
            <p className="mb-6 text-slate-300">
              You have answered {answeredCount} out of {exam.totalQuestions}{' '}
              questions. {flaggedCount > 0 && `${flaggedCount} questions are flagged for review.`}
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowFinishWarning(false)}
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Continue Exam
              </Button>
              <Button
                onClick={handleFinishExam}
                className="flex-1 bg-red-600 text-white hover:bg-red-700"
              >
                Finish Exam
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
