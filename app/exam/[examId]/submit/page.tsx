'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { AlertTriangle, CheckCircle, Flag, Clock, ArrowLeft } from 'lucide-react'
import { upcomingExams } from '@/lib/mock-data'

// Mock submission data - in real app this would come from state/context
const mockSubmissionData = {
  answered: 42,
  flagged: 5,
  skipped: 3,
  total: 50,
  timeRemaining: '12:45',
  flaggedQuestions: [
    { id: 14, topic: 'Calculus - Integration by parts' },
    { id: 18, topic: 'Linear Algebra - Matrix multiplication' },
    { id: 23, topic: 'Derivatives - Chain rule' },
    { id: 31, topic: 'Statistics - Probability distributions' },
    { id: 45, topic: 'Geometry - Vector operations' },
  ],
}

export default function SubmitPage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.examId as string

  const exam = upcomingExams.find((e) => e.id === examId) || upcomingExams[0]

  const [reviewedFlagged, setReviewedFlagged] = useState(false)
  const [understandSubmission, setUnderstandSubmission] = useState(false)
  const [confirmText, setConfirmText] = useState('')

  const canSubmit =
    reviewedFlagged && understandSubmission && confirmText === 'SUBMIT'

  const handleFinalSubmit = () => {
    // Navigate to results page
    router.push(`/exam/${examId}/results`)
  }

  const handleReturnToExam = () => {
    router.push(`/exam/${examId}/take`)
  }

  return (
    <div className="exam-mode min-h-screen bg-slate-900 p-4">
      <div className="fixed inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto max-w-2xl pt-8">
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white">
              Submit Exam?
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Exam Summary */}
            <div className="rounded-lg bg-slate-700/50 p-4">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                <CheckCircle className="h-5 w-5 text-blue-400" />
                Exam Summary
              </h3>

              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-slate-800 p-4 text-center">
                  <p className="text-3xl font-bold text-emerald-400">
                    {mockSubmissionData.answered}
                  </p>
                  <p className="text-sm text-slate-400">Answered</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4 text-center">
                  <p className="text-3xl font-bold text-amber-400">
                    {mockSubmissionData.flagged}
                  </p>
                  <p className="text-sm text-slate-400">Flagged</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4 text-center">
                  <p className="text-3xl font-bold text-red-400">
                    {mockSubmissionData.skipped}
                  </p>
                  <p className="text-sm text-slate-400">Skipped</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-slate-300">
                <Clock className="h-4 w-4" />
                <span>Time remaining: {mockSubmissionData.timeRemaining}</span>
              </div>
            </div>

            {/* Flagged Questions Warning */}
            {mockSubmissionData.flagged > 0 && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
                <h4 className="mb-3 flex items-center gap-2 font-medium text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                  Flagged Questions:
                </h4>
                <ul className="space-y-2">
                  {mockSubmissionData.flaggedQuestions.map((q) => (
                    <li
                      key={q.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-slate-300">
                        Q{q.id}: {q.topic}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => router.push(`/exam/${examId}/take`)}
                        className="h-auto px-2 py-1 text-xs text-blue-400 hover:bg-blue-500/20 hover:text-blue-300"
                      >
                        Go to Q{q.id}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Confirmation Checkboxes */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="review-flagged"
                  checked={reviewedFlagged}
                  onCheckedChange={(checked) =>
                    setReviewedFlagged(checked === true)
                  }
                  className="mt-0.5 border-slate-500 data-[state=checked]:bg-blue-600"
                />
                <Label
                  htmlFor="review-flagged"
                  className="cursor-pointer text-sm text-slate-300"
                >
                  I have reviewed all flagged questions
                </Label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="understand-submission"
                  checked={understandSubmission}
                  onCheckedChange={(checked) =>
                    setUnderstandSubmission(checked === true)
                  }
                  className="mt-0.5 border-slate-500 data-[state=checked]:bg-blue-600"
                />
                <Label
                  htmlFor="understand-submission"
                  className="cursor-pointer text-sm text-slate-300"
                >
                  I understand I cannot change answers after submission
                </Label>
              </div>
            </div>

            {/* Type to Confirm */}
            <div className="space-y-2">
              <Label
                htmlFor="confirm-text"
                className="text-sm text-slate-300"
              >
                Type <span className="font-mono font-bold text-white">SUBMIT</span> to confirm:
              </Label>
              <Input
                id="confirm-text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
                placeholder="Type SUBMIT"
                className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={handleReturnToExam}
                className="flex-1 gap-2 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Return to Exam
              </Button>
              <Button
                onClick={handleFinalSubmit}
                disabled={!canSubmit}
                className="flex-1 bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                <Flag className="mr-2 h-4 w-4" />
                Final Submit
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
