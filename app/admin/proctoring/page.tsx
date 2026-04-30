'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AlertTriangle, Video, Mic, Monitor, Eye, RefreshCw } from 'lucide-react'
import { ongoingExams } from '@/lib/mock-data'

// Mock candidate data
const candidates = [
  {
    id: 1,
    name: 'Alice Johnson',
    status: 'normal',
    progress: 32,
    alerts: 0,
    lastActivity: '2 sec ago',
  },
  {
    id: 2,
    name: 'Bob Smith',
    status: 'alert',
    progress: 28,
    alerts: 2,
    lastActivity: '5 sec ago',
    alertReason: 'Multiple tab switches detected',
  },
  {
    id: 3,
    name: 'Carol White',
    status: 'normal',
    progress: 35,
    alerts: 0,
    lastActivity: '1 sec ago',
  },
  {
    id: 4,
    name: 'David Brown',
    status: 'warning',
    progress: 20,
    alerts: 1,
    lastActivity: '10 sec ago',
    alertReason: 'Face not detected briefly',
  },
  {
    id: 5,
    name: 'Emma Davis',
    status: 'normal',
    progress: 40,
    alerts: 0,
    lastActivity: '3 sec ago',
  },
  {
    id: 6,
    name: 'Frank Wilson',
    status: 'normal',
    progress: 25,
    alerts: 0,
    lastActivity: '2 sec ago',
  },
]

export default function ProctoringPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-foreground">Proctoring Monitor</h1>
          <p className="mt-1 text-muted-foreground">
            Live monitoring of ongoing exams
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* Exam Selector */}
      <Card className="mb-6">
        <CardContent className="flex items-center gap-4 p-4">
          <Select defaultValue={ongoingExams[0]?.id}>
            <SelectTrigger className="w-[300px]">
              <SelectValue placeholder="Select exam to monitor" />
            </SelectTrigger>
            <SelectContent>
              {ongoingExams.map((exam) => (
                <SelectItem key={exam.id} value={exam.id}>
                  {exam.title} ({exam.candidates} candidates)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-muted-foreground">
                {candidates.filter((c) => c.status === 'normal').length} Normal
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-muted-foreground">
                {candidates.filter((c) => c.status === 'warning').length} Warning
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-muted-foreground">
                {candidates.filter((c) => c.status === 'alert').length} Alert
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Candidate Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {candidates.map((candidate) => (
          <Card
            key={candidate.id}
            className={`${
              candidate.status === 'alert'
                ? 'border-red-300 bg-red-50'
                : candidate.status === 'warning'
                ? 'border-amber-300 bg-amber-50'
                : ''
            }`}
          >
            <CardContent className="p-4">
              {/* Candidate Header */}
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {candidate.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{candidate.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Active: {candidate.lastActivity}
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={`${
                    candidate.status === 'alert'
                      ? 'border-red-500 text-red-600'
                      : candidate.status === 'warning'
                      ? 'border-amber-500 text-amber-600'
                      : 'border-emerald-500 text-emerald-600'
                  }`}
                >
                  {candidate.status === 'alert'
                    ? 'Alert'
                    : candidate.status === 'warning'
                    ? 'Warning'
                    : 'Normal'}
                </Badge>
              </div>

              {/* Video Placeholder */}
              <div className="mb-4 flex aspect-video items-center justify-center rounded-lg bg-slate-800">
                <Video className="h-8 w-8 text-slate-600" />
              </div>

              {/* Status Indicators */}
              <div className="mb-4 flex justify-center gap-4">
                <div className="flex items-center gap-1 text-xs">
                  <Video className="h-4 w-4 text-emerald-500" />
                  <span className="text-muted-foreground">Camera</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <Mic className="h-4 w-4 text-emerald-500" />
                  <span className="text-muted-foreground">Audio</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <Monitor className="h-4 w-4 text-emerald-500" />
                  <span className="text-muted-foreground">Screen</span>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{candidate.progress}/50</span>
              </div>
              <div className="mb-4 h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full bg-blue-600 transition-all"
                  style={{ width: `${(candidate.progress / 50) * 100}%` }}
                />
              </div>

              {/* Alert Reason */}
              {candidate.alertReason && (
                <div className="flex items-start gap-2 rounded-lg bg-red-100 p-2 text-xs text-red-700">
                  <AlertTriangle className="mt-0.5 h-3 w-3 flex-shrink-0" />
                  <span>{candidate.alertReason}</span>
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-1">
                  <Eye className="h-4 w-4" />
                  View
                </Button>
                {candidate.status !== 'normal' && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 hover:bg-red-50"
                  >
                    Warn
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
