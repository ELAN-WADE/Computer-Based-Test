'use client'

import { useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Header } from '@/components/cbt/header'
import { Stepper } from '@/components/cbt/stepper'
import { SystemCheck } from '@/components/cbt/system-check'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Clock, FileQuestion, Award, AlertTriangle, Camera, Upload } from 'lucide-react'
import { upcomingExams } from '@/lib/mock-data'

const steps = [
  { id: 1, label: 'Read Rules' },
  { id: 2, label: 'System Check' },
  { id: 3, label: 'Identity Verify' },
  { id: 4, label: 'Start Exam' },
]

export default function InstructionsPage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.examId as string

  const exam = upcomingExams.find((e) => e.id === examId) || upcomingExams[0]

  const [currentStep, setCurrentStep] = useState(1)
  const [hasReadInstructions, setHasReadInstructions] = useState(false)
  const [systemCheckPassed, setSystemCheckPassed] = useState(false)
  const [identityVerified, setIdentityVerified] = useState(false)
  const [idUploaded, setIdUploaded] = useState(false)
  const [photoTaken, setPhotoTaken] = useState(false)

  const handleSystemCheckComplete = useCallback((allPassed: boolean) => {
    setSystemCheckPassed(allPassed)
  }, [])

  const handleProceed = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1)
    } else {
      router.push(`/exam/${examId}/take`)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return hasReadInstructions
      case 2:
        return systemCheckPassed
      case 3:
        return idUploaded && photoTaken
      case 4:
        return identityVerified
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stepper */}
        <Stepper steps={steps} currentStep={currentStep} className="mb-8" />

        {/* Step Content */}
        <Card className="mb-6">
          {/* Step 1: Instructions */}
          {currentStep === 1 && (
            <>
              <CardHeader>
                <CardTitle className="text-h2">
                  EXAM: {exam.title}
                </CardTitle>
                <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>Duration: {exam.duration} minutes</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FileQuestion className="h-4 w-4" />
                    <span>Questions: {exam.totalQuestions}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="h-4 w-4" />
                    <span>Total Marks: {exam.totalMarks}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert className="border-amber-200 bg-amber-50">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <AlertDescription className="ml-2">
                    <span className="font-semibold text-amber-800">
                      IMPORTANT INSTRUCTIONS
                    </span>
                  </AlertDescription>
                </Alert>

                <ul className="space-y-3 text-sm text-foreground">
                  {exam.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600" />
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 pt-4">
                  <Checkbox
                    id="read-instructions"
                    checked={hasReadInstructions}
                    onCheckedChange={(checked) =>
                      setHasReadInstructions(checked === true)
                    }
                  />
                  <Label
                    htmlFor="read-instructions"
                    className="text-sm font-medium cursor-pointer"
                  >
                    I have read and understood all instructions
                  </Label>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 2: System Check */}
          {currentStep === 2 && (
            <>
              <CardHeader>
                <CardTitle className="text-h2">System Verification</CardTitle>
                <p className="text-sm text-muted-foreground">
                  We need to verify your system meets the requirements for this exam
                </p>
              </CardHeader>
              <CardContent>
                <SystemCheck onComplete={handleSystemCheckComplete} />
              </CardContent>
            </>
          )}

          {/* Step 3: Identity Verification */}
          {currentStep === 3 && (
            <>
              <CardHeader>
                <CardTitle className="text-h2">Verify Your Identity</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Upload your ID and take a live photo for verification
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* ID Upload */}
                  <Card
                    className={`cursor-pointer transition-all hover:border-blue-300 ${
                      idUploaded ? 'border-emerald-300 bg-emerald-50/50' : ''
                    }`}
                    onClick={() => setIdUploaded(true)}
                  >
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <div
                        className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                          idUploaded
                            ? 'bg-emerald-100 text-emerald-600'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Upload className="h-8 w-8" />
                      </div>
                      <p className="font-medium">
                        {idUploaded ? 'ID Uploaded' : 'Upload ID'}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {idUploaded
                          ? 'Click to change'
                          : 'Drag ID here or click to browse'}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Live Photo */}
                  <Card
                    className={`cursor-pointer transition-all hover:border-blue-300 ${
                      photoTaken ? 'border-emerald-300 bg-emerald-50/50' : ''
                    }`}
                    onClick={() => setPhotoTaken(true)}
                  >
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <div
                        className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                          photoTaken
                            ? 'bg-emerald-100 text-emerald-600'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Camera className="h-8 w-8" />
                      </div>
                      <p className="font-medium">
                        {photoTaken ? 'Photo Captured' : 'Take Photo'}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {photoTaken
                          ? 'Click to retake'
                          : 'Click to capture your photo'}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 4: Ready to Start */}
          {currentStep === 4 && (
            <>
              <CardHeader>
                <CardTitle className="text-h2">Ready to Start</CardTitle>
                <p className="text-sm text-muted-foreground">
                  You are all set! Review the details and start your exam.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg border bg-blue-50 p-6">
                  <h3 className="mb-4 font-semibold text-blue-900">
                    Exam Summary
                  </h3>
                  <dl className="grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-muted-foreground">Exam</dt>
                      <dd className="font-medium">{exam.title}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Duration</dt>
                      <dd className="font-medium">{exam.duration} minutes</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Questions</dt>
                      <dd className="font-medium">{exam.totalQuestions}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Total Marks</dt>
                      <dd className="font-medium">{exam.totalMarks}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Passing Score</dt>
                      <dd className="font-medium">{exam.passingScore}%</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Negative Marking</dt>
                      <dd className="font-medium">
                        {exam.negativeMarking ? 'Yes' : 'No'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="verify-identity"
                    checked={identityVerified}
                    onCheckedChange={(checked) =>
                      setIdentityVerified(checked === true)
                    }
                  />
                  <Label
                    htmlFor="verify-identity"
                    className="text-sm font-medium cursor-pointer"
                  >
                    I confirm that I am the registered candidate and will not use
                    any unfair means during the exam
                  </Label>
                </div>
              </CardContent>
            </>
          )}
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            Back
          </Button>
          <Button
            onClick={handleProceed}
            disabled={!canProceed()}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {currentStep === 4 ? 'Start Exam' : 'Proceed'}
          </Button>
        </div>
      </main>
    </div>
  )
}
