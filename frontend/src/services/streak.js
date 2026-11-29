const STREAK_KEY = 'cse_study_streak'

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getYesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return getLocalDateStr(d)
}

export function getStreak() {
  try {
    const raw = localStorage.getItem(STREAK_KEY)
    if (!raw) {
      return { currentStreak: 0, longestStreak: 0, lastStudyDate: null, studiedToday: false }
    }
    const data = JSON.parse(raw)
    const today = getLocalDateStr()
    const yesterday = getYesterdayStr()
    const isActive = data.lastStudyDate === today || data.lastStudyDate === yesterday
    return {
      currentStreak: isActive ? (data.currentStreak || 0) : 0,
      longestStreak: data.longestStreak || 0,
      lastStudyDate: data.lastStudyDate || null,
      studiedToday: data.lastStudyDate === today,
    }
  } catch {
    return { currentStreak: 0, longestStreak: 0, lastStudyDate: null, studiedToday: false }
  }
}

export function recordStudyActivity() {
  try {
    const today = getLocalDateStr()
    const yesterday = getYesterdayStr()
    const raw = localStorage.getItem(STREAK_KEY)
    const prev = raw ? JSON.parse(raw) : {}

    if (prev.lastStudyDate === today) {
      return getStreak()
    }

    const nextStreak = prev.lastStudyDate === yesterday ? (prev.currentStreak || 0) + 1 : 1
    const longestStreak = Math.max(nextStreak, prev.longestStreak || 0)
    const updated = {
      currentStreak: nextStreak,
      longestStreak,
      lastStudyDate: today,
    }
    localStorage.setItem(STREAK_KEY, JSON.stringify(updated))
    return { ...updated, studiedToday: true }
  } catch {
    return { currentStreak: 1, longestStreak: 1, lastStudyDate: getLocalDateStr(), studiedToday: true }
  }
}
