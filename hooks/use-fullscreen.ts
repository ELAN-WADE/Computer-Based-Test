'use client'

import { useState, useEffect, useCallback } from 'react'

interface UseFullscreenReturn {
  isFullscreen: boolean
  isSupported: boolean
  enterFullscreen: () => Promise<void>
  exitFullscreen: () => Promise<void>
  toggleFullscreen: () => Promise<void>
  fullscreenElement: Element | null
}

export function useFullscreen(
  elementRef?: React.RefObject<Element | null>
): UseFullscreenReturn {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const [fullscreenElement, setFullscreenElement] = useState<Element | null>(null)

  useEffect(() => {
    setIsSupported(
      typeof document !== 'undefined' &&
        (document.fullscreenEnabled ||
          (document as Document & { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled ||
          false)
    )
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreenEl =
        document.fullscreenElement ||
        (document as Document & { webkitFullscreenElement?: Element }).webkitFullscreenElement ||
        null

      setIsFullscreen(!!fullscreenEl)
      setFullscreenElement(fullscreenEl)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
    }
  }, [])

  const enterFullscreen = useCallback(async () => {
    if (!isSupported) return

    const element = elementRef?.current || document.documentElement

    try {
      if (element.requestFullscreen) {
        await element.requestFullscreen()
      } else if ((element as Element & { webkitRequestFullscreen?: () => Promise<void> }).webkitRequestFullscreen) {
        await (element as Element & { webkitRequestFullscreen: () => Promise<void> }).webkitRequestFullscreen()
      }
    } catch (error) {
      console.error('Failed to enter fullscreen:', error)
    }
  }, [isSupported, elementRef])

  const exitFullscreen = useCallback(async () => {
    if (!isSupported || !isFullscreen) return

    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen()
      } else if ((document as Document & { webkitExitFullscreen?: () => Promise<void> }).webkitExitFullscreen) {
        await (document as Document & { webkitExitFullscreen: () => Promise<void> }).webkitExitFullscreen()
      }
    } catch (error) {
      console.error('Failed to exit fullscreen:', error)
    }
  }, [isSupported, isFullscreen])

  const toggleFullscreen = useCallback(async () => {
    if (isFullscreen) {
      await exitFullscreen()
    } else {
      await enterFullscreen()
    }
  }, [isFullscreen, enterFullscreen, exitFullscreen])

  return {
    isFullscreen,
    isSupported,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
    fullscreenElement,
  }
}
