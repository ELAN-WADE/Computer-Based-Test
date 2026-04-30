import { Header } from '@/components/cbt/header'
import { ExamCard } from '@/components/cbt/exam-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { upcomingExams } from '@/lib/mock-data'

export default function ExamsPage() {
  const availableExams = upcomingExams.filter((e) => e.status === 'available')
  const scheduledExams = upcomingExams.filter((e) => e.status === 'scheduled')

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-h1 text-foreground">My Exams</h1>
          <p className="mt-1 text-muted-foreground">
            View and manage your upcoming exams
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All ({upcomingExams.length})</TabsTrigger>
            <TabsTrigger value="available">
              Available ({availableExams.length})
            </TabsTrigger>
            <TabsTrigger value="scheduled">
              Scheduled ({scheduledExams.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {upcomingExams.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="available">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {availableExams.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </div>
            {availableExams.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No exams currently available
              </div>
            )}
          </TabsContent>

          <TabsContent value="scheduled">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {scheduledExams.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </div>
            {scheduledExams.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No scheduled exams
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
