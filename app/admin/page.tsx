'use client'

import { StatCard } from '@/components/cbt/stat-card'
import { StatusBadge } from '@/components/cbt/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  FileText,
  Users,
  TrendingUp,
  BarChart3,
  Plus,
  Eye,
  MoreVertical,
  AlertTriangle,
} from 'lucide-react'
import Link from 'next/link'
import { adminStats, ongoingExams, upcomingExams } from '@/lib/mock-data'

export default function AdminDashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Welcome back, Administrator
          </p>
        </div>
        <Link href="/admin/exams/new">
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Create Exam
          </Button>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Exams Created"
          value={adminStats.examsCreated}
          icon={FileText}
          iconColor="text-blue-600"
        />
        <StatCard
          title="Active Now"
          value={adminStats.activeNow}
          icon={Users}
          iconColor="text-emerald-600"
        />
        <StatCard
          title="Completion Rate"
          value={`${adminStats.completionRate}%`}
          icon={TrendingUp}
          iconColor="text-amber-600"
        />
        <StatCard
          title="Avg Score"
          value={adminStats.avgScore}
          icon={BarChart3}
          iconColor="text-violet-600"
        />
      </div>

      {/* Live Monitoring */}
      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Ongoing Exams
          </CardTitle>
          <Link href="/admin/proctoring">
            <Button variant="outline" size="sm" className="gap-2">
              <Eye className="h-4 w-4" />
              View Proctoring
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {ongoingExams.length > 0 ? (
            <div className="space-y-4">
              {ongoingExams.map((exam) => (
                <div
                  key={exam.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div>
                    <h3 className="font-medium">{exam.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {exam.candidates} candidates
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="flex items-center gap-1 text-emerald-600">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        {exam.normal} normal
                      </span>
                      {exam.alerts > 0 && (
                        <span className="flex items-center gap-1 text-amber-600">
                          <AlertTriangle className="h-4 w-4" />
                          {exam.alerts} alert{exam.alerts > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Results
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
                      >
                        End Exam
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-muted-foreground">
              No ongoing exams at the moment
            </p>
          )}
        </CardContent>
      </Card>

      {/* Recent Exams Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Exams</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exam Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Candidates</TableHead>
                <TableHead>Avg Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingExams.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell className="font-medium">{exam.title}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {exam.scheduledAt.toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {Math.floor(Math.random() * 50 + 20)}
                  </TableCell>
                  <TableCell>
                    {Math.floor(Math.random() * 30 + 60)}%
                  </TableCell>
                  <TableCell>
                    <StatusBadge variant={exam.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
