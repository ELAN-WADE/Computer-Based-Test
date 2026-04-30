'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

interface UseExamTimerOptions {
  initialTime: number // in seconds
  onTimeUp?: () => void
  onWarning?: (timeRemaining: number) => void
  warningThreshold?: number // in seconds, default 5 minutes
  criticalThreshold?: number // in seconds, default 1 minute
}

interface UseExamTimerReturn {
  timeRemaining: number
  isRunning: boolean
  isPaused: boolean
  isWarning: boolean
  isCritical: boolean
  formattedTime: string
  start: () => void
  pause: () => void
  resume: () => void
  reset: (newTime?: number) => void
  percentageRemaining: number
}

export function useExamTimer({
  initialTime,
  onTimeUp,
  onWarning,
  warningThreshold = 10 * 60, // 10 minutes
  criticalThreshold = 5 * 60, // 5 minutes
}: UseExamTimerOptions): UseExamTimerReturn {
  const [timeRemaining, setTimeRemaining] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const warningFiredRef = useRef(false)

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }, [])

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    if (isRunning) return
    setIsRunning(true)
    setIsPaused(false)
  }, [isRunning])

  const pause = useCallback(() => {
    if (!isRunning || isPaused) return
    setIsPaused(true)
    clearTimer()
  }, [isRunning, isPaused, clearTimer])

  const resume = useCallback(() => {
    if (!isPaused) return
    setIsPaused(false)
  }, [isPaused])

  const reset = useCallback((newTime?: number) => {
    clearTimer()
    setTimeRemaining(newTime ?? initialTime)
    setIsRunning(false)
    setIsPaused(false)
    warningFiredRef.current = false
  }, [initialTime, clearTimer])

  useEffect(() => {
    if (isRunning && !isPaused && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          const newTime = prev - 1

          // Fire warning callback once when reaching threshold
          if (!warningFiredRef.current && newTime <= warningThreshold && onWarning) {
            warningFiredRef.current = true
            onWarning(newTime)
          }

          if (newTime <= 0) {
            clearTimer()
            setIsRunning(false)
            onTimeUp?.()
            return 0
          }

          return newTime
        })
      }, 1000)
    }

    return () => clearTimer()
  }, [isRunning, isPaused, timeRemaining, onTimeUp, onWarning, warningThreshold, clearTimer])

  const isWarning = timeRemaining <= warningThreshold && timeRemaining > criticalThreshold
  const isCritical = timeRemaining <= criticalThreshold
  const percentageRemaining = (timeRemaining / initialTime) * 100

  return {
    timeRemaining,
    isRunning,
    isPaused,
    isWarning,
    isCritical,
    formattedTime: formatTime(timeRemaining),
    start,
    pause,
    resume,
    reset,
    percentageRemaining,
  }
}
