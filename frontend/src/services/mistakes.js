const MISTAKES_KEY = 'cse_mistake_ids'

export function getMistakeIds() {
  try {
    return JSON.parse(localStorage.getItem(MISTAKES_KEY) || '[]')
  } catch {
    return []
  }
}

export function recordMistake(questionId) {
  if (!questionId) return getMistakeIds()
  const ids = getMistakeIds()
  if (!ids.includes(questionId)) {
    const updated = [...ids, questionId]
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(updated))
    return updated
  }
  return ids
}

export function resolveMistake(questionId) {
  if (!questionId) return getMistakeIds()
  const ids = getMistakeIds()
  if (ids.includes(questionId)) {
    const updated = ids.filter((id) => id !== questionId)
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(updated))
    return updated
  }
  return ids
}
