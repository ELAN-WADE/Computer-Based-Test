'use client'

import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'
import { Progress } from '@/components/ui/progress'
import { BookOpen, Clock, FileQuestion, CalendarDays } from 'lucide-react'
import type { Exam } from '@/lib/mock-data'
import Link from 'next/link'

interface ExamCardProps {
  exam: Exam
  className?: string
}

function formatScheduledTime(date: Date): string {
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 0) return 'Started'
  if (diffMins < 60) return `${diffMins} min remaining`
  if (diffHours < 24) return `${diffHours}h ${diffMins % 60}m remaining`
  if (diffDays === 1) return 'Tomorrow'
  return `In ${diffDays} days`
}

function formatDateTime(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function ExamCard({ exam, className }: ExamCardProps) {
  const now = new Date()
  const isAvailable = exam.status === 'available'
  const isScheduled = exam.status === 'scheduled'
  const timeUntilStart = exam.scheduledAt.getTime() - now.getTime()
  const progressPercent = isAvailable
    ? Math.max(0, Math.min(100, (timeUntilStart / (60 * 60 * 1000)) * 100))
    : 0

  return (
    <Card
      className={cn(
        'relative overflow-hidden transition-all duration-200',
        {
          'border-blue-300 shadow-md shadow-blue-100': isAvailable,
          'border-gray-200': isScheduled,
          'border-l-4 border-l-emerald-500': exam.status === 'in-progress',
        },
        className
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-lg',
                isAvailable ? 'bg-blue-100' : 'bg-gray-100'
              )}
            >
              <BookOpen
                className={cn(
                  'h-5 w-5',
                  isAvailable ? 'text-blue-600' : 'text-gray-500'
                )}
              />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{exam.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{exam.subject}</p>
            </div>
          </div>
          <StatusBadge variant={exam.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{exam.duration} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FileQuestion className="h-4 w-4" />
            <span>{exam.totalQuestions} Questions</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" />
            <span>{formatDateTime(exam.scheduledAt)}</span>
          </div>
        </div>

        {isAvailable && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Time until start</span>
              <span className="font-medium text-blue-600">
                {formatScheduledTime(exam.scheduledAt)}
              </span>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>
        )}

        {isScheduled && (
          <p className="text-sm text-muted-foreground">
            Scheduled: {formatDateTime(exam.scheduledAt)}
          </p>
        )}

        <div className="flex justify-end pt-2">
          {isAvailable ? (
            <Link href={`/exam/${exam.id}/instructions`}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Start Exam
              </Button>
            </Link>
          ) : (
            <Button variant="outline" disabled>
              {isScheduled ? 'Not Available Yet' : 'View Details'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
