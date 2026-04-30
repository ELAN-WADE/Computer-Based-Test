'use client'

import { Header } from '@/components/cbt/header'
import { MobileNav } from '@/components/cbt/mobile-nav'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Mail, 
  Award, 
  BookOpen,
  Trophy,
  Clock,
  CheckCircle,
  TrendingUp,
  Calendar,
  Settings,
  LogOut
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { ExamAttempt, Exam, Category, Certificate } from '@/lib/types/database'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type AttemptWithExam = ExamAttempt & { exam: Exam & { category: Category | null } }

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}m ${secs}s`
}

export default function ProfilePage() {
  const [attempts, setAttempts] = useState<AttemptWithExam[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const candidateName = 'Guest User'
  const candidateEmail = 'guest@example.com'

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      
      const [attemptsRes, certsRes] = await Promise.all([
        supabase
          .from('exam_attempts')
          .select('*, exam:exams(*, category:categories(*))')
          .eq('status', 'completed')
          .order('completed_at', { ascending: false }),
        supabase
          .from('certificates')
          .select('*')
          .order('issued_at', { ascending: false })
      ])

      if (attemptsRes.data) setAttempts(attemptsRes.data as AttemptWithExam[])
      if (certsRes.data) setCertificates(certsRes.data as Certificate[])
      setLoading(false)
    }

    fetchData()
  }, [])

  const initials = candidateName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const stats = {
    totalExams: attempts.length,
    passed: attempts.filter(a => a.passed).length,
    avgScore: attempts.length > 0 
      ? Math.round(attempts.reduce((acc, a) => acc + (a.percentage || 0), 0) / attempts.length)
      : 0,
    totalTime: attempts.reduce((acc, a) => acc + (a.time_spent_seconds || 0), 0),
    certificates: certificates.length,
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header candidateName={candidateName} candidateEmail={candidateEmail} />

      <main className="mx-auto max-w-4xl px-4 py-4 sm:py-8 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl sm:text-3xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold mb-1">{candidateName}</h1>
                <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="h-4 w-4" />
                  {candidateEmail}
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {stats.totalExams} Exams Taken
                  </Badge>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                    {stats.certificates} Certificates
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{stats.totalExams}</p>
                <p className="text-xs text-muted-foreground">Exams Taken</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold">{stats.passed}</p>
                <p className="text-xs text-muted-foreground">Passed</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">{stats.avgScore}%</p>
                <p className="text-xs text-muted-foreground">Avg Score</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-info" />
              <div>
                <p className="text-2xl font-bold">{stats.certificates}</p>
                <p className="text-xs text-muted-foreground">Certificates</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs for Activity */}
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="mb-6 w-full sm:w-auto grid grid-cols-2 sm:flex">
            <TabsTrigger value="history">Exam History</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Exam History</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex items-center gap-4 p-3 border rounded-lg">
                        <Skeleton className="h-10 w-10 rounded" />
                        <div className="flex-1">
                          <Skeleton className="h-5 w-40 mb-1" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                        <Skeleton className="h-6 w-16" />
                      </div>
                    ))}
                  </div>
                ) : attempts.length > 0 ? (
                  <div className="space-y-3">
                    {attempts.map((attempt) => (
                      <div 
                        key={attempt.id} 
                        className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                          attempt.passed ? 'bg-success/10' : 'bg-destructive/10'
                        )}>
                          {attempt.passed ? (
                            <CheckCircle className="h-5 w-5 text-success" />
                          ) : (
                            <BookOpen className="h-5 w-5 text-destructive" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{attempt.exam?.title || 'Unknown Exam'}</p>
                          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(attempt.completed_at || attempt.created_at)}
                            </span>
                            {attempt.time_spent_seconds && (
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatTime(attempt.time_spent_seconds)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className={cn(
                            'text-lg font-bold',
                            attempt.passed ? 'text-success' : 'text-destructive'
                          )}>
                            {Math.round(attempt.percentage || 0)}%
                          </p>
                          <Badge 
                            variant="outline" 
                            className={cn(
                              'text-xs',
                              attempt.passed 
                                ? 'bg-success/10 text-success border-success/20'
                                : 'bg-destructive/10 text-destructive border-destructive/20'
                            )}
                          >
                            {attempt.passed ? 'Passed' : 'Failed'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground">No exam history yet</p>
                    <Button asChild className="mt-4">
                      <Link href="/exams">Browse Exams</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificates">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Certificates</CardTitle>
                <Link href="/certificates">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="flex items-center gap-4 p-3 border rounded-lg">
                        <Skeleton className="h-12 w-12 rounded" />
                        <div className="flex-1">
                          <Skeleton className="h-5 w-40 mb-1" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : certificates.length > 0 ? (
                  <div className="space-y-3">
                    {certificates.slice(0, 5).map((cert) => (
                      <div 
                        key={cert.id} 
                        className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Award className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{cert.exam_title}</p>
                          <p className="text-sm text-muted-foreground">
                            Issued {formatDate(cert.issued_at)}
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                          Valid
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground">No certificates yet</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Pass an exam to earn a certificate
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <MobileNav />
    </div>
  )
}
