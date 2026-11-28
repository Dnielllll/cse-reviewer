import { useState, useEffect, useCallback, useRef } from 'react'

function formatTime(seconds) {
  if (seconds <= 0) return '00:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function useExamTimer(deadlineAt, onExpire) {
  const calcTimeLeft = useCallback(() => {
    if (!deadlineAt) return 0
    const diff = Math.floor((new Date(deadlineAt) - Date.now()) / 1000)
    return Math.max(0, diff)
  }, [deadlineAt])

  const [timeLeft, setTimeLeft] = useState(calcTimeLeft)
  const [isExpired, setIsExpired] = useState(false)
  const onExpireRef = useRef(onExpire)
  onExpireRef.current = onExpire

  useEffect(() => {
    if (!deadlineAt) return

    const tick = () => {
      const remaining = calcTimeLeft()
      setTimeLeft(remaining)
      if (remaining <= 0 && !isExpired) {
        setIsExpired(true)
        onExpireRef.current?.()
      }
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [deadlineAt, calcTimeLeft, isExpired])

  return {
    timeLeft,
    isExpired,
    formattedTime: formatTime(timeLeft),
    isWarning: timeLeft > 0 && timeLeft <= 300, // < 5 min
  }
}

export default useExamTimer
