'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, X, Loader2, Camera, Mic, Wifi, Monitor, Globe } from 'lucide-react'

interface SystemCheckItem {
  id: string
  label: string
  icon: React.ReactNode
  status: 'pending' | 'checking' | 'passed' | 'failed'
  detail?: string
}

interface SystemCheckProps {
  onComplete: (allPassed: boolean) => void
  className?: string
}

export function SystemCheck({ onComplete, className }: SystemCheckProps) {
  const [checks, setChecks] = useState<SystemCheckItem[]>([
    {
      id: 'camera',
      label: 'Camera',
      icon: <Camera className="h-6 w-6" />,
      status: 'pending',
    },
    {
      id: 'microphone',
      label: 'Microphone',
      icon: <Mic className="h-6 w-6" />,
      status: 'pending',
    },
    {
      id: 'internet',
      label: 'Internet',
      icon: <Wifi className="h-6 w-6" />,
      status: 'pending',
    },
  ])

  const [browserInfo, setBrowserInfo] = useState({ browser: '', screen: '' })
  const [isRetesting, setIsRetesting] = useState(false)

  const runChecks = async () => {
    setIsRetesting(true)

    // Reset all to checking
    setChecks((prev) =>
      prev.map((check) => ({ ...check, status: 'checking' as const }))
    )

    // Simulate camera check
    await new Promise((resolve) => setTimeout(resolve, 800))
    setChecks((prev) =>
      prev.map((check) =>
        check.id === 'camera'
          ? { ...check, status: 'passed', detail: 'Working' }
          : check
      )
    )

    // Simulate microphone check
    await new Promise((resolve) => setTimeout(resolve, 600))
    setChecks((prev) =>
      prev.map((check) =>
        check.id === 'microphone'
          ? { ...check, status: 'passed', detail: 'Working' }
          : check
      )
    )

    // Simulate internet check
    await new Promise((resolve) => setTimeout(resolve, 500))
    setChecks((prev) =>
      prev.map((check) =>
        check.id === 'internet'
          ? { ...check, status: 'passed', detail: '45 Mbps' }
          : check
      )
    )

    setIsRetesting(false)
  }

  useEffect(() => {
    // Get browser info
    const userAgent = navigator.userAgent
    let browserName = 'Unknown'
    if (userAgent.includes('Chrome')) browserName = 'Chrome'
    else if (userAgent.includes('Firefox')) browserName = 'Firefox'
    else if (userAgent.includes('Safari')) browserName = 'Safari'
    else if (userAgent.includes('Edge')) browserName = 'Edge'

    setBrowserInfo({
      browser: browserName,
      screen: `${window.screen.width}x${window.screen.height}`,
    })

    // Run initial checks
    runChecks()
  }, [])

  useEffect(() => {
    const allPassed = checks.every((check) => check.status === 'passed')
    const allComplete = checks.every(
      (check) => check.status === 'passed' || check.status === 'failed'
    )
    if (allComplete) {
      onComplete(allPassed)
    }
  }, [checks, onComplete])

  const getStatusIcon = (status: SystemCheckItem['status']) => {
    switch (status) {
      case 'checking':
        return <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
      case 'passed':
        return <Check className="h-5 w-5 text-emerald-600" />
      case 'failed':
        return <X className="h-5 w-5 text-red-600" />
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
    }
  }

  return (
    <div className={cn('space-y-6', className)}>
      <div className="grid gap-4 sm:grid-cols-3">
        {checks.map((check) => (
          <Card
            key={check.id}
            className={cn(
              'transition-all',
              check.status === 'passed' && 'border-emerald-200 bg-emerald-50/50',
              check.status === 'failed' && 'border-red-200 bg-red-50/50'
            )}
          >
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div
                className={cn(
                  'mb-3 flex h-12 w-12 items-center justify-center rounded-full',
                  check.status === 'passed' && 'bg-emerald-100 text-emerald-600',
                  check.status === 'failed' && 'bg-red-100 text-red-600',
                  (check.status === 'pending' || check.status === 'checking') &&
                    'bg-gray-100 text-gray-500'
                )}
              >
                {check.icon}
              </div>
              <p className="mb-2 font-medium">{check.label}</p>
              <div className="flex items-center gap-1.5">
                {getStatusIcon(check.status)}
                <span
                  className={cn(
                    'text-sm',
                    check.status === 'passed' && 'text-emerald-600',
                    check.status === 'failed' && 'text-red-600',
                    (check.status === 'pending' || check.status === 'checking') &&
                      'text-gray-500'
                  )}
                >
                  {check.status === 'checking'
                    ? 'Checking...'
                    : check.detail || check.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Globe className="h-4 w-4" />
          <span>Browser: {browserInfo.browser}</span>
          <Check className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="flex items-center gap-1.5">
          <Monitor className="h-4 w-4" />
          <span>Screen: {browserInfo.screen}</span>
          <Check className="h-4 w-4 text-emerald-600" />
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          variant="outline"
          onClick={runChecks}
          disabled={isRetesting}
          className="gap-2"
        >
          {isRetesting && <Loader2 className="h-4 w-4 animate-spin" />}
          Retest
        </Button>
      </div>
    </div>
  )
}
