'use client'

import { cn } from '@/lib/utils'

type BadgeVariant = 'answered' | 'unanswered' | 'flagged' | 'current' | 'reviewed' | 'skipped' | 'pass' | 'fail' | 'available' | 'scheduled' | 'in-progress' | 'completed'

interface StatusBadgeProps {
  variant: BadgeVariant
  label?: string
  showDot?: boolean
  className?: string
}

const variantStyles: Record<BadgeVariant, { dot: string; bg: string; text: string; defaultLabel: string }> = {
  answered: {
    dot: 'bg-emerald-600',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    defaultLabel: 'Completed',
  },
  unanswered: {
    dot: 'bg-gray-400',
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    defaultLabel: 'Pending',
  },
  flagged: {
    dot: 'bg-amber-600',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    defaultLabel: 'For Review',
  },
  current: {
    dot: 'bg-blue-600',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    defaultLabel: 'Active',
  },
  reviewed: {
    dot: 'bg-violet-600',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    defaultLabel: 'Reviewed',
  },
  skipped: {
    dot: 'bg-red-500',
    bg: 'bg-red-50',
    text: 'text-red-700',
    defaultLabel: 'Skipped',
  },
  pass: {
    dot: 'bg-emerald-600',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    defaultLabel: 'PASS',
  },
  fail: {
    dot: 'bg-red-600',
    bg: 'bg-red-50',
    text: 'text-red-700',
    defaultLabel: 'FAIL',
  },
  available: {
    dot: 'bg-blue-600',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    defaultLabel: 'Available',
  },
  scheduled: {
    dot: 'bg-gray-400',
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    defaultLabel: 'Scheduled',
  },
  'in-progress': {
    dot: 'bg-emerald-600',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    defaultLabel: 'In Progress',
  },
  completed: {
    dot: 'bg-gray-600',
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    defaultLabel: 'Completed',
  },
}

export function StatusBadge({
  variant,
  label,
  showDot = true,
  className,
}: StatusBadgeProps) {
  const styles = variantStyles[variant]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide',
        styles.bg,
        styles.text,
        className
      )}
    >
      {showDot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full', styles.dot)}
          aria-hidden="true"
        />
      )}
      {label || styles.defaultLabel}
    </span>
  )
}
