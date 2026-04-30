'use client'

import { cn } from '@/lib/utils'
import { Clock } from 'lucide-react'

interface ExamTimerProps {
  formattedTime: string
  isWarning: boolean
  isCritical: boolean
  className?: string
}

export function ExamTimer({
  formattedTime,
  isWarning,
  isCritical,
  className,
}: ExamTimerProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 font-mono text-2xl font-semibold tracking-tight transition-colors duration-300',
        {
          'text-white': !isWarning && !isCritical,
          'text-amber-400': isWarning && !isCritical,
          'text-red-500 animate-timer-pulse': isCritical,
        },
        className
      )}
      role="timer"
      aria-live="polite"
      aria-atomic="true"
      aria-label={`Time remaining: ${formattedTime}`}
    >
      <Clock
        className={cn('h-5 w-5', {
          'text-white': !isWarning && !isCritical,
          'text-amber-400': isWarning && !isCritical,
          'text-red-500': isCritical,
        })}
        aria-hidden="true"
      />
      <span>{formattedTime}</span>
    </div>
  )
}
