'use client'

import { Header } from '@/components/cbt/header'
import { MobileNav } from '@/components/cbt/mobile-nav'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { 
  Trophy, 
  Medal, 
  Clock, 
  TrendingUp,
  Crown,
  Award
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { LeaderboardEntry, Exam } from '@/lib/types/database'
import { cn } from '@/lib/utils'

type LeaderboardWithExam = LeaderboardEntry & { exam: Exam }

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const rankConfig = {
  1: { icon: Crown, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', borderColor: 'border-yellow-500/30' },
  2: { icon: Medal, color: 'text-slate-400', bgColor: 'bg-slate-400/10', borderColor: 'border-slate-400/30' },
  3: { icon: Award, color: 'text-amber-600', bgColor: 'bg-amber-600/10', borderColor: 'border-amber-600/30' },
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardWithExam[]>([])
  const [exams, setExams] = useState<Exam[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedExam, setSelectedExam] = useState<string>('all')

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      
      const [leaderboardRes, examsRes] = await Promise.all([
        supabase
          .from('leaderboard_entries')
          .select('*, exam:exams(*)')
          .order('percentage', { ascending: false })
          .order('time_spent_seconds', { ascending: true })
          .limit(100),
        supabase
          .from('exams')
          .select('*')
          .eq('status', 'published')
          .order('title')
      ])

      if (leaderboardRes.data) setEntries(leaderboardRes.data as LeaderboardWithExam[])
      if (examsRes.data) setExams(examsRes.data as Exam[])
      setLoading(false)
    }

    fetchData()
  }, [])

  const filteredEntries = entries.filter(entry => 
    selectedExam === 'all' || entry.exam_id === selectedExam
  )

  // Assign ranks to filtered entries
  const rankedEntries = filteredEntries.map((entry, index) => ({
    ...entry,
    displayRank: index + 1
  }))

  const topThree = rankedEntries.slice(0, 3)
  const restOfList = rankedEntries.slice(3)

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-4 sm:py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-6 sm:mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-warning/10">
              <Trophy className="h-8 w-8 text-warning" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Leaderboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Top performers across all exams
          </p>
        </div>

        {/* Filter */}
        <div className="flex justify-center mb-6">
          <Select value={selectedExam} onValueChange={setSelectedExam}>
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue placeholder="Filter by exam" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Exams</SelectItem>
              {exams.map(exam => (
                <SelectItem key={exam.id} value={exam.id}>{exam.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <Card key={i} className="p-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-5 w-32 mb-1" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                  <Skeleton className="h-6 w-16" />
                </div>
              </Card>
            ))}
          </div>
        ) : rankedEntries.length > 0 ? (
          <>
            {/* Top 3 Podium - Desktop */}
            <div className="hidden sm:flex justify-center items-end gap-4 mb-8">
              {/* 2nd Place */}
              {topThree[1] && (
                <div className="flex flex-col items-center">
                  <Avatar className="h-16 w-16 border-4 border-slate-300 mb-2">
                    <AvatarFallback className="bg-slate-100 text-slate-600 text-lg font-bold">
                      {getInitials(topThree[1].candidate_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-400/20 mb-2">
                    <span className="text-slate-500 font-bold">2</span>
                  </div>
                  <p className="font-semibold text-sm truncate max-w-[120px]">{topThree[1].candidate_name}</p>
                  <p className="text-2xl font-bold text-slate-500">{Math.round(topThree[1].percentage)}%</p>
                  <div className="h-24 w-28 bg-slate-100 rounded-t-lg mt-2" />
                </div>
              )}

              {/* 1st Place */}
              {topThree[0] && (
                <div className="flex flex-col items-center -mt-8">
                  <Crown className="h-8 w-8 text-yellow-500 mb-2" />
                  <Avatar className="h-20 w-20 border-4 border-yellow-400 mb-2">
                    <AvatarFallback className="bg-yellow-50 text-yellow-600 text-xl font-bold">
                      {getInitials(topThree[0].candidate_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-yellow-400/20 mb-2">
                    <span className="text-yellow-600 font-bold text-lg">1</span>
                  </div>
                  <p className="font-semibold truncate max-w-[120px]">{topThree[0].candidate_name}</p>
                  <p className="text-3xl font-bold text-yellow-500">{Math.round(topThree[0].percentage)}%</p>
                  <div className="h-32 w-32 bg-yellow-100 rounded-t-lg mt-2" />
                </div>
              )}

              {/* 3rd Place */}
              {topThree[2] && (
                <div className="flex flex-col items-center">
                  <Avatar className="h-16 w-16 border-4 border-amber-500 mb-2">
                    <AvatarFallback className="bg-amber-50 text-amber-600 text-lg font-bold">
                      {getInitials(topThree[2].candidate_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-amber-500/20 mb-2">
                    <span className="text-amber-600 font-bold">3</span>
                  </div>
                  <p className="font-semibold text-sm truncate max-w-[120px]">{topThree[2].candidate_name}</p>
                  <p className="text-2xl font-bold text-amber-600">{Math.round(topThree[2].percentage)}%</p>
                  <div className="h-20 w-28 bg-amber-100 rounded-t-lg mt-2" />
                </div>
              )}
            </div>

            {/* Top 3 Cards - Mobile */}
            <div className="sm:hidden space-y-3 mb-6">
              {topThree.map((entry) => {
                const config = rankConfig[entry.displayRank as 1 | 2 | 3] || { icon: Trophy, color: 'text-muted-foreground', bgColor: 'bg-muted', borderColor: 'border-border' }
                const RankIcon = config.icon

                return (
                  <Card key={entry.id} className={cn('border-2', config.borderColor)}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={cn('flex h-10 w-10 items-center justify-center rounded-full', config.bgColor)}>
                          <RankIcon className={cn('h-5 w-5', config.color)} />
                        </div>
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {getInitials(entry.candidate_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{entry.candidate_name}</p>
                          <p className="text-sm text-muted-foreground truncate">{entry.exam?.title}</p>
                        </div>
                        <div className="text-right">
                          <p className={cn('text-2xl font-bold', config.color)}>{Math.round(entry.percentage)}%</p>
                          {entry.time_spent_seconds && (
                            <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                              <Clock className="h-3 w-3" />
                              {formatTime(entry.time_spent_seconds)}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Rest of Leaderboard */}
            {restOfList.length > 0 && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Rankings</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {restOfList.map((entry) => (
                      <div key={entry.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
                          {entry.displayRank}
                        </div>
                        <Avatar className="h-10 w-10 shrink-0">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                            {getInitials(entry.candidate_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{entry.candidate_name}</p>
                          <p className="text-sm text-muted-foreground truncate">{entry.exam?.title}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-primary">{Math.round(entry.percentage)}%</p>
                          {entry.time_spent_seconds && (
                            <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                              <Clock className="h-3 w-3" />
                              {formatTime(entry.time_spent_seconds)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <Card className="p-12 text-center">
            <Trophy className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-1">No rankings yet</h3>
            <p className="text-sm text-muted-foreground">
              Complete an exam to appear on the leaderboard
            </p>
          </Card>
        )}
      </main>

      <MobileNav />
    </div>
  )
}
