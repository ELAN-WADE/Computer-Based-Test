'use client'

import { Header } from '@/components/cbt/header'
import { StatCard } from '@/components/cbt/stat-card'
import { ExamCard } from '@/components/cbt/exam-card'
import { ResultsTable } from '@/components/cbt/results-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CalendarDays, CheckCircle, BarChart3, Award, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import {
  currentUser,
  upcomingExams,
  examResults,
  dashboardStats,
} from '@/lib/mock-data'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-h1 text-foreground">
            Welcome back, {currentUser.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-muted-foreground">
            You have {upcomingExams.filter((e) => e.status === 'available').length}{' '}
            exam{upcomingExams.filter((e) => e.status === 'available').length !== 1 ? 's' : ''}{' '}
            available to take
          </p>
        </div>

        {/* Stats Row */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            title="Upcoming"
            value={dashboardStats.upcoming}
            subtitle="exams"
            icon={CalendarDays}
            iconColor="text-blue-600"
          />
          <StatCard
            title="Completed"
            value={dashboardStats.completed}
            subtitle="exams"
            icon={CheckCircle}
            iconColor="text-emerald-600"
          />
          <StatCard
            title="Avg Score"
            value={`${dashboardStats.avgScore}%`}
            icon={BarChart3}
            iconColor="text-amber-600"
          />
          <StatCard
            title="Certificates"
            value={dashboardStats.certificates}
            subtitle="earned"
            icon={Award}
            iconColor="text-violet-600"
          />
        </div>

        {/* Upcoming Exams Section */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-h2 text-foreground">Upcoming Exams</h2>
            <Link href="/exams">
              <Button variant="ghost" className="gap-1 text-blue-600">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcomingExams.slice(0, 3).map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        </section>

        {/* Recent Results Section */}
        <section>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-h2">Recent Results</CardTitle>
              <Link href="/results">
                <Button variant="ghost" className="gap-1 text-blue-600">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <ResultsTable results={examResults.slice(0, 5)} />
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
