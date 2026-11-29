import initialData from '../data/seedData.json'

// Keys for LocalStorage
const STORAGE_KEYS = {
  VERSION: 'cse_reviewer_version_v2',
  EDITIONS: 'cse_reviewer_editions',
  LEVELS: 'cse_reviewer_levels',
  SUBJECTS: 'cse_reviewer_subjects',
  TOPICS: 'cse_reviewer_topics',
  CONFIGS: 'cse_reviewer_configs',
  QUESTIONS: 'cse_reviewer_questions',
  CHOICES: 'cse_reviewer_choices',
  ATTEMPTS: 'cse_reviewer_attempts',
  HISTORY: 'cse_reviewer_history',
}

// Fisher-Yates array shuffle
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Order choices: Keep Error Recognition ("Part A", "Part B", etc.) in natural A-B-C-D order,
// and preserve natural A-B-C-D choice order from the reviewer document.
function orderChoices(choices) {
  if (!choices || choices.length === 0) return []
  const hasPartChoices = choices.some((c) => /^Part\s+[A-E]/i.test(c.choice_text?.trim() || ''))
  if (hasPartChoices) {
    return [...choices].sort((a, b) => (a.choice_text || '').localeCompare(b.choice_text || ''))
  }
  return [...choices].sort((a, b) => a.id - b.id)
}

// Load or initialize state from LocalStorage
function getStored(key, defaultValue) {
  try {
    const val = localStorage.getItem(key)
    return val ? JSON.parse(val) : defaultValue
  } catch (e) {
    return defaultValue
  }
}

function setStored(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch (e) {}
}

export const cseStore = {
  // ================= DATA INITIALIZATION =================
  init() {
    const isLatest = localStorage.getItem(STORAGE_KEYS.VERSION) === '5.1'
    if (!isLatest || !localStorage.getItem(STORAGE_KEYS.EDITIONS)) {
      setStored(STORAGE_KEYS.EDITIONS, initialData.editions)
      setStored(STORAGE_KEYS.LEVELS, initialData.levels)
      setStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)
      setStored(STORAGE_KEYS.TOPICS, initialData.topics)
      setStored(STORAGE_KEYS.CONFIGS, initialData.configs)
      setStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
      setStored(STORAGE_KEYS.CHOICES, initialData.choices)
      localStorage.removeItem(STORAGE_KEYS.ATTEMPTS)
      localStorage.setItem(STORAGE_KEYS.VERSION, '5.1')
    }
  },

  // ================= REVIEWERS =================
  getReviewers() {
    this.init()
    const editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    return editions.filter((e) => e.is_active !== 0)
  },

  getReviewerById(id) {
    this.init()
    const rid = parseInt(id, 10)
    const editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    const rev = editions.find((e) => e.id === rid)
    if (!rev) return null
    const levels = this.getLevelsByReviewer(rid)
    return { ...rev, levels }
  },

  getLevelsByReviewer(reviewerId) {
    this.init()
    const rid = parseInt(reviewerId, 10)
    const levels = getStored(STORAGE_KEYS.LEVELS, initialData.levels)
    return levels.filter((l) => l.reviewer_id === rid && l.is_active !== 0)
  },

  getSubjects(reviewerId, levelId) {
    this.init()
    const lid = parseInt(levelId, 10)
    const subjects = getStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)
    const topics = getStored(STORAGE_KEYS.TOPICS, initialData.topics)
    const configs = getStored(STORAGE_KEYS.CONFIGS, initialData.configs)

    return subjects
      .filter((s) => s.level_id === lid && s.is_active !== 0)
      .map((s) => {
        const cfg = configs.find((c) => c.subject_id === s.id)
        const subTopics = topics.filter((t) => t.subject_id === s.id && t.is_active !== 0)
        return {
          ...s,
          topics: subTopics,
          total_questions: cfg?.total_questions || 20,
          time_limit_minutes: cfg?.time_limit_minutes || 30,
          passing_percentage: cfg?.passing_percentage || 80.0,
        }
      })
  },

  // ================= EXAM RUNNER & ATTEMPTS =================
  startExam({ reviewerId, levelId, subjectId, isFullMock }) {
    this.init()
    const rid = parseInt(reviewerId, 10)
    const lid = parseInt(levelId, 10)
    const sid = subjectId ? parseInt(subjectId, 10) : null

    const editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    const levels = getStored(STORAGE_KEYS.LEVELS, initialData.levels)
    const subjects = getStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)
    const topics = getStored(STORAGE_KEYS.TOPICS, initialData.topics)
    const configs = getStored(STORAGE_KEYS.CONFIGS, initialData.configs)
    const allQuestions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    const allChoices = getStored(STORAGE_KEYS.CHOICES, initialData.choices)

    const rev = editions.find((e) => e.id === rid) || editions[0]
    const lvl = levels.find((l) => l.id === lid) || levels[0]
    const subj = sid ? subjects.find((s) => s.id === sid) : null

    // Determine target topics
    let targetTopicIds = []
    if (subj && !isFullMock) {
      targetTopicIds = topics.filter((t) => t.subject_id === subj.id).map((t) => t.id)
    } else {
      const levelSubjects = subjects.filter((s) => s.level_id === lid).map((s) => s.id)
      targetTopicIds = topics.filter((t) => levelSubjects.includes(t.subject_id)).map((t) => t.id)
    }

    if (targetTopicIds.length === 0) {
      targetTopicIds = topics.slice(0, 20).map((t) => t.id)
    }

    // Pull questions matching target topics
    let candidateQuestions = allQuestions.filter((q) => targetTopicIds.includes(q.topic_id))
    if (candidateQuestions.length === 0) {
      candidateQuestions = allQuestions.slice(0, 40)
    }

    // Determine question count & time limit based on reviewer edition and mode
    let questionCount = 20
    let timeLimitMinutes = 30

    if (isFullMock) {
      if (rid === 1) {
        questionCount = 40
        timeLimitMinutes = 40
      } else if (rid === 2 || rid === 3) {
        questionCount = 50
        timeLimitMinutes = 50
      }
    } else if (subj) {
      const cfg = configs.find((c) => c.subject_id === subj.id)
      questionCount = cfg?.total_questions || candidateQuestions.length
      timeLimitMinutes = cfg?.time_limit_minutes || 30
    }

    if (questionCount > candidateQuestions.length) {
      questionCount = candidateQuestions.length
    }

    const selectedQuestions = shuffle(candidateQuestions).slice(0, questionCount)

    // Format questions with choices (omit is_correct for examinee)
    const choicesByQuestion = {}
    for (const c of allChoices) {
      if (!choicesByQuestion[c.question_id]) choicesByQuestion[c.question_id] = []
      choicesByQuestion[c.question_id].push(c)
    }

    const examQuestions = selectedQuestions.map((q, idx) => {
      const qChoices = choicesByQuestion[q.id] || []
      const shuffledChoices = orderChoices(qChoices).map((c) => ({
        id: c.id,
        choice_text: c.choice_text,
      }))

      return {
        id: q.id,
        question_order: idx + 1,
        question_text: q.question_text,
        difficulty: q.difficulty,
        choices: shuffledChoices,
        selected_choice_id: null,
      }
    })

    const attemptId = 'att_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7)
    const deadlineAt = new Date(Date.now() + timeLimitMinutes * 60 * 1000).toISOString()

    const attemptData = {
      attemptId,
      id: attemptId,
      reviewer_title: rev.title,
      reviewer_id: rev.id,
      level_name: lvl.name,
      level_id: lvl.id,
      subject_name: isFullMock || !subj ? 'Comprehensive Mock Exam' : subj.name,
      subject_id: subj ? subj.id : null,
      total_questions: examQuestions.length,
      time_limit_minutes: timeLimitMinutes,
      passing_percentage: 80.0,
      started_at: new Date().toISOString(),
      deadline_at: deadlineAt,
      status: 'in_progress',
      questions: examQuestions,
    }

    // Save active attempt
    const attempts = getStored(STORAGE_KEYS.ATTEMPTS, {})
    attempts[attemptId] = attemptData
    setStored(STORAGE_KEYS.ATTEMPTS, attempts)

    return attemptData
  },

  getExam(attemptId) {
    this.init()
    const attempts = getStored(STORAGE_KEYS.ATTEMPTS, {})
    return attempts[attemptId] || null
  },

  saveAnswer(attemptId, questionId, choiceId) {
    const attempts = getStored(STORAGE_KEYS.ATTEMPTS, {})
    const attempt = attempts[attemptId]
    if (!attempt || attempt.status === 'submitted') return

    const q = attempt.questions.find((item) => item.id === questionId)
    if (q) {
      q.selected_choice_id = choiceId
      attempts[attemptId] = attempt
      setStored(STORAGE_KEYS.ATTEMPTS, attempts)
    }
  },

  submitExam(attemptId, finalAnswers = {}) {
    const attempts = getStored(STORAGE_KEYS.ATTEMPTS, {})
    const attempt = attempts[attemptId]
    if (!attempt) return null

    // Merge any answers passed directly
    if (finalAnswers && typeof finalAnswers === 'object') {
      for (const [qId, cId] of Object.entries(finalAnswers)) {
        const q = attempt.questions.find((item) => String(item.id) === String(qId))
        if (q) q.selected_choice_id = cId
      }
    }

    // Check correctness against choice database
    const allChoices = getStored(STORAGE_KEYS.CHOICES, initialData.choices)
    const choiceMap = {}
    for (const c of allChoices) choiceMap[c.id] = c

    let correctCount = 0
    let answeredCount = 0

    attempt.questions.forEach((q) => {
      if (q.selected_choice_id) {
        answeredCount++
        const ch = choiceMap[q.selected_choice_id]
        if (ch && ch.is_correct === 1) {
          correctCount++
          q.is_correct = true
        } else {
          q.is_correct = false
        }
      } else {
        q.is_correct = false
      }
    })

    const total = attempt.questions.length
    const unanswered = Math.max(0, total - answeredCount)
    const incorrect = Math.max(0, answeredCount - correctCount)
    const percentage = total > 0 ? (correctCount / total) * 100 : 0

    attempt.status = 'submitted'
    attempt.submitted_at = new Date().toISOString()
    attempt.correct_answers = correctCount
    attempt.incorrect_answers = incorrect
    attempt.unanswered = unanswered
    attempt.score_percentage = percentage

    attempts[attemptId] = attempt
    setStored(STORAGE_KEYS.ATTEMPTS, attempts)

    // Save to examination history
    const history = getStored(STORAGE_KEYS.HISTORY, [])
    history.unshift({
      id: attemptId,
      reviewer_title: attempt.reviewer_title,
      level_name: attempt.level_name,
      subject_name: attempt.subject_name,
      total_questions: total,
      correct_answers: correctCount,
      score_percentage: percentage,
      submitted_at: attempt.submitted_at,
    })
    setStored(STORAGE_KEYS.HISTORY, history)

    return attempt
  },

  getResults(attemptId) {
    const attempt = this.getExam(attemptId)
    if (!attempt) return null

    // Enrich with correct answers and explanations
    const allQuestions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    const allChoices = getStored(STORAGE_KEYS.CHOICES, initialData.choices)

    const qMap = {}
    for (const q of allQuestions) qMap[q.id] = q

    const choicesByQuestion = {}
    for (const c of allChoices) {
      if (!choicesByQuestion[c.question_id]) choicesByQuestion[c.question_id] = []
      choicesByQuestion[c.question_id].push(c)
    }

    const enrichedQuestions = attempt.questions.map((q) => {
      const orig = qMap[q.id] || {}
      const fullChoices = choicesByQuestion[q.id] || []
      return {
        ...q,
        explanation: orig.explanation || 'Official Civil Service Examination verified question and rationale.',
        choices: fullChoices.map((c) => ({
          id: c.id,
          choice_text: c.choice_text,
          is_correct: c.is_correct,
        })),
      }
    })

    return {
      ...attempt,
      questions: enrichedQuestions,
    }
  },

  // ================= HISTORY =================
  getHistory() {
    this.init()
    return getStored(STORAGE_KEYS.HISTORY, [])
  },

  clearHistory() {
    setStored(STORAGE_KEYS.HISTORY, [])
  },

  // ================= ADMIN HELPERS =================
  getStats() {
    this.init()
    const editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    const levels = getStored(STORAGE_KEYS.LEVELS, initialData.levels)
    const subjects = getStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)
    const topics = getStored(STORAGE_KEYS.TOPICS, initialData.topics)
    const questions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    const history = getStored(STORAGE_KEYS.HISTORY, [])

    return {
      editions: editions.length,
      levels: levels.length,
      subjects: subjects.length,
      topics: topics.length,
      questions: questions.length,
      attempts: history.length,
      submitted_attempts: history.length,
    }
  },

  getAllQuestions(page = 1, limit = 15, search = '') {
    this.init()
    let list = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    if (search.trim()) {
      const s = search.toLowerCase()
      list = list.filter((q) => q.question_text.toLowerCase().includes(s) || (q.explanation && q.explanation.toLowerCase().includes(s)))
    }
    const total = list.length
    const totalPages = Math.ceil(total / limit)
    const offset = (page - 1) * limit
    const paged = list.slice(offset, offset + limit)
    return { questions: paged, pagination: { total, totalPages, page } }
  },

  createQuestion({ topic_id, question_text, explanation, difficulty, choices }) {
    const questions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    const allChoices = getStored(STORAGE_KEYS.CHOICES, initialData.choices)

    const newQId = Date.now()
    const newQ = {
      id: newQId,
      topic_id: topic_id || 1,
      question_text,
      explanation,
      difficulty: difficulty || 'medium',
      is_active: 1,
    }
    questions.unshift(newQ)
    setStored(STORAGE_KEYS.QUESTIONS, questions)

    choices.forEach((ch, idx) => {
      allChoices.push({
        id: newQId * 10 + idx,
        question_id: newQId,
        choice_text: ch.choice_text,
        is_correct: ch.is_correct ? 1 : 0,
      })
    })
    setStored(STORAGE_KEYS.CHOICES, allChoices)
    return newQ
  },

  deleteQuestion(id) {
    let questions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    questions = questions.filter((q) => q.id !== id)
    setStored(STORAGE_KEYS.QUESTIONS, questions)
  },

  saveReviewer(revData, editId = null) {
    let editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    if (editId) {
      editions = editions.map((e) => (e.id === editId ? { ...e, ...revData } : e))
    } else {
      editions.push({ id: Date.now(), ...revData })
    }
    setStored(STORAGE_KEYS.EDITIONS, editions)
  },

  deleteReviewer(id) {
    let editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    editions = editions.filter((e) => e.id !== id)
    setStored(STORAGE_KEYS.EDITIONS, editions)
  },

  getConfigs() {
    this.init()
    const configs = getStored(STORAGE_KEYS.CONFIGS, initialData.configs)
    const editions = getStored(STORAGE_KEYS.EDITIONS, initialData.editions)
    const levels = getStored(STORAGE_KEYS.LEVELS, initialData.levels)
    const subjects = getStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)

    const revMap = {}
    for (const e of editions) revMap[e.id] = e
    const lvlMap = {}
    for (const l of levels) lvlMap[l.id] = l
    const subjMap = {}
    for (const s of subjects) subjMap[s.id] = s

    return configs.map((c) => ({
      ...c,
      reviewer_title: revMap[c.reviewer_id]?.title || 'Reviewer Edition',
      level_name: lvlMap[c.level_id]?.name || 'Level',
      subject_name: subjMap[c.subject_id]?.name || 'Comprehensive',
    }))
  },

  updateConfig(id, data) {
    let configs = getStored(STORAGE_KEYS.CONFIGS, initialData.configs)
    configs = configs.map((c) => (c.id === id ? { ...c, ...data } : c))
    setStored(STORAGE_KEYS.CONFIGS, configs)
  },

  // ================= PRACTICE / ALL-QUESTIONS HELPERS =================
  getQuestionsBySubject(levelId, subjectId) {
    this.init()
    const lid = parseInt(levelId, 10)
    const sid = parseInt(subjectId, 10)
    const subjects = getStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)
    const topics = getStored(STORAGE_KEYS.TOPICS, initialData.topics)
    const allQuestions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    const allChoices = getStored(STORAGE_KEYS.CHOICES, initialData.choices)

    const subj = subjects.find((s) => s.id === sid && s.level_id === lid)
    if (!subj) return []

    const topicIds = topics.filter((t) => t.subject_id === sid).map((t) => t.id)
    const questions = allQuestions.filter((q) => topicIds.includes(q.topic_id))

    const choicesByQuestion = {}
    for (const c of allChoices) {
      if (!choicesByQuestion[c.question_id]) choicesByQuestion[c.question_id] = []
      choicesByQuestion[c.question_id].push(c)
    }

    return questions.map((q) => ({
      ...q,
      choices: orderChoices(choicesByQuestion[q.id] || []),
    }))
  },

  getAllQuestionsByLevel(levelId) {
    this.init()
    const lid = parseInt(levelId, 10)
    const levels = getStored(STORAGE_KEYS.LEVELS, initialData.levels)
    const subjects = getStored(STORAGE_KEYS.SUBJECTS, initialData.subjects)
    const topics = getStored(STORAGE_KEYS.TOPICS, initialData.topics)
    const allQuestions = getStored(STORAGE_KEYS.QUESTIONS, initialData.questions)
    const allChoices = getStored(STORAGE_KEYS.CHOICES, initialData.choices)

    const currentLevel = levels.find((l) => l.id === lid)
    let questions = []

    if (currentLevel?.reviewer_id === 2) {
      // Reviewer 2: Return all 180 items based on the 180-item reviewer docx
      // (Topics 901: Verbal 40, 902: Numerical 35, 903: GenInfo 44, 904: Analytical 36, 908: Clerical 25 = 180 items)
      const r2TopicIds = [901, 902, 903, 904, 908]
      questions = allQuestions.filter((q) => r2TopicIds.includes(q.topic_id))
    } else {
      const subjectIds = subjects.filter((s) => s.level_id === lid).map((s) => s.id)
      const topicIds = topics.filter((t) => subjectIds.includes(t.subject_id)).map((t) => t.id)
      questions = allQuestions.filter((q) => topicIds.includes(q.topic_id))
    }

    const choicesByQuestion = {}
    for (const c of allChoices) {
      if (!choicesByQuestion[c.question_id]) choicesByQuestion[c.question_id] = []
      choicesByQuestion[c.question_id].push(c)
    }

    return questions.map((q) => ({
      ...q,
      choices: orderChoices(choicesByQuestion[q.id] || []),
    }))
  },
}
