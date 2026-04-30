'use client'

import { cn } from '@/lib/utils'
import { Check, X } from 'lucide-react'

interface OptionCardProps {
  label: string
  text: string
  isSelected: boolean
  isCorrect?: boolean
  isIncorrect?: boolean
  isDisabled?: boolean
  showResult?: boolean
  onClick: () => void
  className?: string
}

export function OptionCard({
  label,
  text,
  isSelected,
  isCorrect,
  isIncorrect,
  isDisabled,
  showResult,
  onClick,
  className,
}: OptionCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={cn(
        'group relative flex w-full items-start gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900',
        {
          // Default state
          'border-slate-600 bg-slate-800 text-white hover:border-blue-400 hover:translate-x-1':
            !isSelected && !showResult && !isDisabled,
          // Selected state
          'border-blue-500 bg-blue-900/50':
            isSelected && !showResult,
          // Correct state (review mode)
          'border-emerald-500 bg-emerald-900/30':
            showResult && isCorrect,
          // Incorrect state (review mode)
          'border-red-500 bg-red-900/30':
            showResult && isIncorrect,
          // Disabled
          'cursor-not-allowed opacity-50': isDisabled,
        },
        className
      )}
      aria-pressed={isSelected}
    >
      {/* Left accent bar for selected */}
      {isSelected && !showResult && (
        <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-blue-500" />
      )}
      {showResult && isCorrect && (
        <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-emerald-500" />
      )}
      {showResult && isIncorrect && (
        <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-red-500" />
      )}

      {/* Option label circle */}
      <div
        className={cn(
          'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
          {
            'border-slate-500 text-slate-400 group-hover:border-blue-400 group-hover:text-blue-400':
              !isSelected && !showResult,
            'border-blue-500 bg-blue-500 text-white':
              isSelected && !showResult,
            'border-emerald-500 bg-emerald-500 text-white':
              showResult && isCorrect,
            'border-red-500 bg-red-500 text-white':
              showResult && isIncorrect,
          }
        )}
      >
        {showResult && isCorrect ? (
          <Check className="h-4 w-4" />
        ) : showResult && isIncorrect ? (
          <X className="h-4 w-4" />
        ) : (
          label
        )}
      </div>

      {/* Option text */}
      <span className="flex-1 text-base leading-relaxed">{text}</span>

      {/* Selected indicator */}
      {isSelected && !showResult && (
        <Check className="h-5 w-5 flex-shrink-0 text-blue-400" />
      )}
    </button>
  )
}
