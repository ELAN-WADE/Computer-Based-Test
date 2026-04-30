'use client'

import { Header } from '@/components/cbt/header'
import { MobileNav } from '@/components/cbt/mobile-nav'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { 
  Search, 
  FileText, 
  Video, 
  Link as LinkIcon, 
  BookOpen, 
  Clock,
  ExternalLink,
  Play,
  Download
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { StudyMaterial, Category, Exam } from '@/lib/types/database'

type MaterialWithRelations = StudyMaterial & { category: Category | null; exam: Exam | null }

const materialTypeConfig = {
  pdf: { icon: FileText, color: 'text-destructive', bgColor: 'bg-destructive/10', label: 'PDF' },
  video: { icon: Video, color: 'text-primary', bgColor: 'bg-primary/10', label: 'Video' },
  article: { icon: BookOpen, color: 'text-success', bgColor: 'bg-success/10', label: 'Article' },
  link: { icon: LinkIcon, color: 'text-warning', bgColor: 'bg-warning/10', label: 'Link' },
}

export default function MaterialsPage() {
  const [materials, setMaterials] = useState<MaterialWithRelations[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedType, setSelectedType] = useState<string>('all')

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      
      const [materialsRes, categoriesRes] = await Promise.all([
        supabase
          .from('study_materials')
          .select('*, category:categories(*), exam:exams(*)')
          .order('order_index'),
        supabase
          .from('categories')
          .select('*')
          .order('name')
      ])

      if (materialsRes.data) setMaterials(materialsRes.data as MaterialWithRelations[])
      if (categoriesRes.data) setCategories(categoriesRes.data as Category[])
      setLoading(false)
    }

    fetchData()
  }, [])

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      material.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || material.category_id === selectedCategory
    const matchesType = selectedType === 'all' || material.material_type === selectedType
    return matchesSearch && matchesCategory && matchesType
  })

  const stats = {
    total: materials.length,
    videos: materials.filter(m => m.material_type === 'video').length,
    pdfs: materials.filter(m => m.material_type === 'pdf').length,
    articles: materials.filter(m => m.material_type === 'article').length,
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-4 sm:py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Study Materials</h1>
              <p className="text-sm text-muted-foreground">
                Resources to help you prepare for your exams
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Video className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{stats.videos}</p>
                <p className="text-xs text-muted-foreground">Videos</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold">{stats.pdfs}</p>
                <p className="text-xs text-muted-foreground">PDFs</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold">{stats.articles}</p>
                <p className="text-xs text-muted-foreground">Articles</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search materials..."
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
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="video">Videos</SelectItem>
              <SelectItem value="pdf">PDFs</SelectItem>
              <SelectItem value="article">Articles</SelectItem>
              <SelectItem value="link">Links</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Materials Grid */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Card key={i} className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <Skeleton className="h-8 w-24" />
              </Card>
            ))}
          </div>
        ) : filteredMaterials.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMaterials.map((material) => {
              const typeConfig = materialTypeConfig[material.material_type] || materialTypeConfig.article
              const TypeIcon = typeConfig.icon

              return (
                <Card key={material.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${typeConfig.bgColor}`}>
                        <TypeIcon className={`h-5 w-5 ${typeConfig.color}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <CardTitle className="text-base font-semibold line-clamp-2">
                          {material.title}
                        </CardTitle>
                        {material.category && (
                          <p className="text-sm text-muted-foreground mt-0.5">
                            {material.category.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {material.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {material.description}
                      </p>
                    )}
                    
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <Badge variant="outline" className={typeConfig.color}>
                        {typeConfig.label}
                      </Badge>
                      {material.duration_minutes && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {material.duration_minutes} min
                        </span>
                      )}
                      {material.exam && (
                        <span className="truncate">
                          {material.exam.title}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2">
                      {material.url && (
                        <a href={material.url} target="_blank" rel="noopener noreferrer" className="flex-1">
                          <Button className="w-full gap-2" size="sm">
                            {material.material_type === 'video' ? (
                              <>
                                <Play className="h-4 w-4" />
                                Watch
                              </>
                            ) : material.material_type === 'pdf' ? (
                              <>
                                <Download className="h-4 w-4" />
                                Download
                              </>
                            ) : (
                              <>
                                <ExternalLink className="h-4 w-4" />
                                Open
                              </>
                            )}
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-1">No materials found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your filters or search query
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setSelectedType('all')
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
