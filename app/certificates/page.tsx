'use client'

import { Header } from '@/components/cbt/header'
import { MobileNav } from '@/components/cbt/mobile-nav'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Award, 
  Download, 
  Share2, 
  Calendar,
  CheckCircle,
  FileText
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Certificate } from '@/lib/types/database'
import { cn } from '@/lib/utils'

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      
      const { data } = await supabase
        .from('certificates')
        .select('*')
        .order('issued_at', { ascending: false })

      if (data) setCertificates(data as Certificate[])
      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-4 sm:py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">My Certificates</h1>
              <p className="text-sm text-muted-foreground">
                Your earned certifications and achievements
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{certificates.length}</p>
                <p className="text-xs text-muted-foreground">Total Certificates</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold">
                  {certificates.filter(c => !c.valid_until || new Date(c.valid_until) > new Date()).length}
                </p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Certificates List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Card key={i} className="p-6">
                <div className="flex gap-4">
                  <Skeleton className="h-16 w-16 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-6 w-48 mb-2" />
                    <Skeleton className="h-4 w-32 mb-4" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : certificates.length > 0 ? (
          <div className="space-y-4">
            {certificates.map((cert) => {
              const isValid = !cert.valid_until || new Date(cert.valid_until) > new Date()
              
              return (
                <Card key={cert.id} className={cn(
                  'overflow-hidden transition-all hover:shadow-md',
                  !isValid && 'opacity-60'
                )}>
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Certificate Icon */}
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
                        <Award className="h-8 w-8 text-primary" />
                      </div>

                      {/* Certificate Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{cert.exam_title}</h3>
                            <p className="text-sm text-muted-foreground">
                              Awarded to {cert.candidate_name}
                            </p>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={cn(
                              isValid 
                                ? 'bg-success/10 text-success border-success/20' 
                                : 'bg-muted text-muted-foreground'
                            )}
                          >
                            {isValid ? 'Valid' : 'Expired'}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            {cert.certificate_number}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Issued: {formatDate(cert.issued_at)}
                          </span>
                          {cert.valid_until && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Expires: {formatDate(cert.valid_until)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-sm mb-4">
                          <span className="text-muted-foreground">Score:</span>
                          <span className="font-semibold text-primary">{cert.score} points</span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Button size="sm" className="gap-2">
                            <Download className="h-4 w-4" />
                            Download PDF
                          </Button>
                          <Button size="sm" variant="outline" className="gap-2">
                            <Share2 className="h-4 w-4" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <Award className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-2">No certificates yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Pass an exam to earn your first certificate
            </p>
            <Button asChild>
              <a href="/exams">Browse Exams</a>
            </Button>
          </Card>
        )}
      </main>

      <MobileNav />
    </div>
  )
}
