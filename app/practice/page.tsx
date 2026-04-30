'use client'

import { Header } from '@/components/cbt/header'
import { MobileNav } from '@/components/cbt/mobile-nav'
import { ExamCard } from '@/components/cbt/exam-card'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, Filter, GraduationCap, Clock, Zap, BookOpen } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Exam, Category } from '@/lib/types/database'

type ExamWithCategory = Exam & { category: Category | null }

export default function PracticePage() {
  const [exams, setExams] = useState<ExamWithCategory[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      
      const [examsRes, categoriesRes] = await Promise.all([
        supabase
          .from('exams')
          .select('*, category:categories(*)')
          .eq('is_practice', true)
          .eq('status', 'published')
          .order('title'),
        supabase
          .from('categories')
          .select('*')
          .order('name')
      ])

      if (examsRes.data) setExams(examsRes.data as ExamWithCategory[])
      if (categoriesRes.data) setCategories(categoriesRes.data as Category[])
      setLoading(false)
    }

    fetchData()
  }, [])

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || exam.category_id === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || exam.difficulty === selectedDifficulty
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const stats = {
    total: exams.length,
    easy: exams.filter(e => e.difficulty === 'easy').length,
    medium: exams.filter(e => e.difficulty === 'medium').length,
    hard: exams.filter(e => e.difficulty === 'hard').length,
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-4 sm:py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
              <GraduationCap className="h-6 w-6 text-success" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Practice Mode</h1>
              <p className="text-sm text-muted-foreground">
                Sharpen your skills with unlimited practice tests
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Tests</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-success" />
              <div>
                <p className="text-2xl font-bold">{stats.easy}</p>
                <p className="text-xs text-muted-foreground">Easy</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-warning" />
              <div>
                <p className="text-2xl font-bold">{stats.medium}</p>
                <p className="text-xs text-muted-foreground">Medium</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-destructive" />
              <div>
                <p className="text-2xl font-bold">{stats.hard}</p>
                <p className="text-xs text-muted-foreground">Hard</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Banner */}
        <Card className="mb-6 bg-gradient-to-r from-success/10 to-primary/10 border-success/20">
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                  <Clock className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="font-medium text-sm">Untimed Mode</p>
                  <p className="text-xs text-muted-foreground">Practice at your own pace</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                  <Zap className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="font-medium text-sm">Instant Feedback</p>
                  <p className="text-xs text-muted-foreground">See explanations immediately</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Unlimited Retakes</p>
                  <p className="text-xs text-muted-foreground">Practice as many times as you want</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search practice tests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredExams.length} practice test{filteredExams.length !== 1 ? 's' : ''} found
          </p>
          {(selectedCategory !== 'all' || selectedDifficulty !== 'all' || searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setSelectedDifficulty('all')
              }}
            >
              Clear filters
            </Button>
          )}
        </div>

        {/* Practice Tests Grid */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Card key={i} className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                </div>
              </Card>
            ))}
          </div>
        ) : filteredExams.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <GraduationCap className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-1">No practice tests found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your filters or search query
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setSelectedDifficulty('all')
              }}
            >
              Clear all filters
            </Button>
          </Card>
        )}
      </main>

      <MobileNav />
    </div>
  )
}
