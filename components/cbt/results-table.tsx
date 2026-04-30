'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'
import { ChevronDown, RotateCcw } from 'lucide-react'
import type { ExamResult } from '@/lib/mock-data'
import Link from 'next/link'

interface ResultsTableProps {
  results: ExamResult[]
  className?: string
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function ResultsTable({ results, className }: ResultsTableProps) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 rounded-full bg-gray-100 p-4">
          <svg
            className="h-8 w-8 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-900">No exams completed yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Your completed exams will appear here
        </p>
      </div>
    )
  }

  return (
    <div className={className}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Exam Name</TableHead>
            <TableHead className="hidden sm:table-cell">Date</TableHead>
            <TableHead className="text-right">Score</TableHead>
            <TableHead className="hidden md:table-cell">Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {results.map((result) => (
            <TableRow key={result.id}>
              <TableCell className="font-medium">{result.examTitle}</TableCell>
              <TableCell className="hidden sm:table-cell text-muted-foreground">
                {formatDate(result.date)}
              </TableCell>
              <TableCell className="text-right">
                <span
                  className={
                    result.status === 'pass'
                      ? 'text-emerald-600 font-semibold'
                      : 'text-red-600 font-semibold'
                  }
                >
                  {result.percentage}%
                </span>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <StatusBadge variant={result.status} />
              </TableCell>
              <TableCell className="text-right">
                {result.status === 'pass' ? (
                  <Link href={`/results/${result.id}`}>
                    <Button variant="ghost" size="sm" className="gap-1">
                      View
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </Link>
                ) : (
                  <Button variant="ghost" size="sm" className="gap-1 text-blue-600">
                    <RotateCcw className="h-4 w-4" />
                    Retake
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
