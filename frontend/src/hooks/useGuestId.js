import { useState, useEffect, useCallback } from 'react'

const GUEST_ID_KEY = 'cse_guest_id'

function generateGuestId() {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 10)
  return `guest_${timestamp}_${random}`
}

export function useGuestId() {
  const [guestId, setGuestId] = useState(() => {
    const stored = localStorage.getItem(GUEST_ID_KEY)
    if (stored) return stored
    const newId = generateGuestId()
    localStorage.setItem(GUEST_ID_KEY, newId)
    return newId
  })

  const resetGuestId = useCallback(() => {
    const newId = generateGuestId()
    localStorage.setItem(GUEST_ID_KEY, newId)
    setGuestId(newId)
    return newId
  }, [])

  return { guestId, resetGuestId }
}

export default useGuestId
