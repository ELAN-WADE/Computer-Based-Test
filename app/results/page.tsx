import { Header } from '@/components/cbt/header'
import { ResultsTable } from '@/components/cbt/results-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { examResults } from '@/lib/mock-data'

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-h1 text-foreground">My Results</h1>
          <p className="mt-1 text-muted-foreground">
            View your exam results and performance history
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ResultsTable results={examResults} />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
