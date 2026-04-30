'use client'

import { useEffect, useCallback } from 'react'

interface ShortcutHandlers {
  onOptionSelect?: (optionIndex: number) => void
  onNext?: () => void
  onPrevious?: () => void
  onFlag?: () => void
  onPaletteToggle?: () => void
  onSubmit?: () => void
}

export function useKeyboardShortcuts({
  onOptionSelect,
  onNext,
  onPrevious,
  onFlag,
  onPaletteToggle,
  onSubmit,
}: ShortcutHandlers) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Don't trigger if typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      // Option selection: 1-4 or A-D
      if (['1', '2', '3', '4'].includes(event.key)) {
        event.preventDefault()
        onOptionSelect?.(parseInt(event.key) - 1)
        return
      }

      if (['a', 'b', 'c', 'd'].includes(event.key.toLowerCase())) {
        event.preventDefault()
        const index = event.key.toLowerCase().charCodeAt(0) - 97
        onOptionSelect?.(index)
        return
      }

      // Navigation: N for next, P for previous
      if (event.key.toLowerCase() === 'n' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault()
        onNext?.()
        return
      }

      if (event.key.toLowerCase() === 'p' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault()
        onPrevious?.()
        return
      }

      // Arrow keys for navigation
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext?.()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrevious?.()
        return
      }

      // F for flag
      if (event.key.toLowerCase() === 'f' && !event.ctrlKey && !event.metaKey) {
        event.preventDefault()
        onFlag?.()
        return
      }

      // Escape for palette toggle
      if (event.key === 'Escape') {
        event.preventDefault()
        onPaletteToggle?.()
        return
      }

      // Ctrl/Cmd + Enter for submit
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault()
        onSubmit?.()
        return
      }
    },
    [onOptionSelect, onNext, onPrevious, onFlag, onPaletteToggle, onSubmit]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}
