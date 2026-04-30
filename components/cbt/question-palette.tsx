'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { X, Flag } from 'lucide-react'
import type { PaletteQuestion } from '@/hooks/use-palette'

interface QuestionPaletteProps {
  questions: PaletteQuestion[]
  currentQuestion: number
  onQuestionSelect: (questionNumber: number) => void
  onClose?: () => void
  answeredCount: number
  flaggedCount: number
  unansweredCount: number
  className?: string
}

export function QuestionPalette({
  questions,
  currentQuestion,
  onQuestionSelect,
  onClose,
  answeredCount,
  flaggedCount,
  unansweredCount,
  className,
}: QuestionPaletteProps) {
  const getButtonStyles = (question: PaletteQuestion) => {
    const isCurrent = question.id === currentQuestion

    if (isCurrent) {
      return 'ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-800'
    }

    switch (question.status) {
      case 'answered':
        return 'bg-emerald-600 text-white hover:bg-emerald-700'
      case 'flagged':
        return 'bg-amber-500 text-white hover:bg-amber-600'
      case 'skipped':
        return 'bg-red-500 text-white hover:bg-red-600'
      case 'reviewed':
        return 'bg-violet-600 text-white hover:bg-violet-700'
      default:
        return 'bg-slate-600 text-white hover:bg-slate-500'
    }
  }

  return (
    <div
      className={cn(
        'flex h-full flex-col bg-slate-800 text-white',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-700 p-4">
        <h2 className="text-lg font-semibold">Question Navigation</h2>
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-slate-400 hover:bg-slate-700 hover:text-white"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        )}
      </div>

      {/* Legend */}
      <div className="border-b border-slate-700 p-4">
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-emerald-600" />
            <span>Answered</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-slate-600" />
            <span>Unanswered</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            <span>Flagged</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border-2 border-blue-400" />
            <span>Current</span>
          </div>
        </div>
      </div>

      {/* Question Grid */}
      <ScrollArea className="flex-1 p-4">
        <div className="grid grid-cols-5 gap-2">
          {questions.map((question) => (
            <button
              key={question.id}
              onClick={() => onQuestionSelect(question.id)}
              className={cn(
                'relative flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400',
                getButtonStyles(question)
              )}
              aria-label={`Go to question ${question.id}, ${question.status}`}
              aria-current={question.id === currentQuestion ? 'true' : undefined}
            >
              {question.id}
              {question.status === 'flagged' && (
                <Flag className="absolute -right-1 -top-1 h-3 w-3 text-amber-300" />
              )}
            </button>
          ))}
        </div>
      </ScrollArea>

      {/* Summary */}
      <div className="border-t border-slate-700 p-4">
        <div className="mb-4 text-sm text-slate-300">
          <span className="text-emerald-400">{answeredCount} Answered</span>
          {' | '}
          <span className="text-amber-400">{flaggedCount} Flagged</span>
          {' | '}
          <span className="text-slate-400">{unansweredCount} Remaining</span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            onClick={() => {
              const unanswered = questions.find((q) => !q.selectedAnswer)
              if (unanswered) onQuestionSelect(unanswered.id)
            }}
          >
            Jump to Unanswered
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            onClick={() => {
              const flagged = questions.find((q) => q.status === 'flagged')
              if (flagged) onQuestionSelect(flagged.id)
            }}
          >
            Review Flagged
          </Button>
        </div>
      </div>
    </div>
  )
}
