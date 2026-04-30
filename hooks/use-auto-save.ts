'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

interface UseAutoSaveOptions<T> {
  data: T
  onSave: (data: T) => Promise<void> | void
  debounceMs?: number
  enabled?: boolean
}

interface UseAutoSaveReturn {
  isSaving: boolean
  lastSaved: Date | null
  error: Error | null
  saveNow: () => Promise<void>
  formattedLastSaved: string
}

export function useAutoSave<T>({
  data,
  onSave,
  debounceMs = 2000,
  enabled = true,
}: UseAutoSaveOptions<T>): UseAutoSaveReturn {
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const previousDataRef = useRef<string>('')

  const save = useCallback(async () => {
    if (!enabled) return

    setIsSaving(true)
    setError(null)

    try {
      await onSave(data)
      setLastSaved(new Date())
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Auto-save failed'))
    } finally {
      setIsSaving(false)
    }
  }, [data, onSave, enabled])

  const saveNow = useCallback(async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    await save()
  }, [save])

  useEffect(() => {
    if (!enabled) return

    const serializedData = JSON.stringify(data)

    // Only save if data has changed
    if (serializedData === previousDataRef.current) return

    previousDataRef.current = serializedData

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Set new debounced save
    timeoutRef.current = setTimeout(() => {
      save()
    }, debounceMs)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [data, debounceMs, enabled, save])

  const formatLastSaved = useCallback((): string => {
    if (!lastSaved) return 'Not saved yet'

    const now = new Date()
    const diffMs = now.getTime() - lastSaved.getTime()
    const diffSecs = Math.floor(diffMs / 1000)

    if (diffSecs < 5) return 'Just now'
    if (diffSecs < 60) return `${diffSecs}s ago`

    const diffMins = Math.floor(diffSecs / 60)
    if (diffMins < 60) return `${diffMins}m ago`

    return lastSaved.toLocaleTimeString()
  }, [lastSaved])

  return {
    isSaving,
    lastSaved,
    error,
    saveNow,
    formattedLastSaved: formatLastSaved(),
  }
}
