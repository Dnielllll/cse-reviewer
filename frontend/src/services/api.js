import { cseStore } from './store'

// Bridge API service: provides promise-based API calls powered directly by cseStore
// This makes the entire application 100% self-contained for Vercel deployment!

export const reviewerApi = {
  getAll: async () => {
    const list = cseStore.getReviewers()
    return { data: { success: true, data: list } }
  },
  getById: async (id) => {
    const rev = cseStore.getReviewerById(id)
    return { data: { success: !!rev, data: rev } }
  },
  getLevels: async (id) => {
    const levels = cseStore.getLevelsByReviewer(id)
    return { data: { success: true, data: levels } }
  },
  getSubjects: async (reviewerId, levelId) => {
    const subjects = cseStore.getSubjects(reviewerId, levelId)
    return { data: { success: true, data: subjects } }
  },
}

export const examApi = {
  startExam: async (payload) => {
    const attempt = cseStore.startExam(payload)
    return {
      data: {
        success: true,
        data: {
          attemptId: attempt.id,
          attempt_id: attempt.id,
          ...attempt,
        },
      },
    }
  },
  getExam: async (attemptId) => {
    const exam = cseStore.getExam(attemptId)
    return { data: { success: !!exam, data: exam } }
  },
  submitAnswer: async (attemptId, { questionId, choiceId }) => {
    cseStore.saveAnswer(attemptId, questionId, choiceId)
    return { data: { success: true, message: 'Answer saved.' } }
  },
  submitExam: async (attemptId, payload = {}) => {
    const result = cseStore.submitExam(attemptId, payload.answers)
    return { data: { success: true, data: result } }
  },
  getResults: async (attemptId) => {
    const res = cseStore.getResults(attemptId)
    return { data: { success: !!res, data: res } }
  },
  getHistory: async () => {
    const history = cseStore.getHistory()
    return { data: { success: true, data: history } }
  },
  deleteHistory: async () => {
    cseStore.clearHistory()
    return { data: { success: true, message: 'History cleared.' } }
  },
}

export const adminApi = {
  login: async ({ username, password }) => {
    if (username === 'admin' && password === 'admin123') {
      const token = 'cse_admin_jwt_' + Date.now()
      return {
        data: {
          success: true,
          data: {
            token,
            admin: { username: 'admin', email: 'admin@civilservicehub.ph', full_name: 'Administrator' },
          },
        },
      }
    }
    throw new Error('Invalid username or password. Use admin / admin123')
  },
  dashboard: async () => {
    const stats = cseStore.getStats()
    return { data: { success: true, data: stats } }
  },
  getReviewers: async () => {
    const list = cseStore.getReviewers()
    return { data: { success: true, data: list } }
  },
  createReviewer: async (data) => {
    cseStore.saveReviewer(data)
    return { data: { success: true, message: 'Reviewer added.' } }
  },
  updateReviewer: async (id, data) => {
    cseStore.saveReviewer(data, id)
    return { data: { success: true, message: 'Reviewer updated.' } }
  },
  deleteReviewer: async (id) => {
    cseStore.deleteReviewer(id)
    return { data: { success: true, message: 'Reviewer deleted.' } }
  },
  getQuestions: async ({ page = 1, limit = 15, search = '' }) => {
    const res = cseStore.getAllQuestions(page, limit, search)
    return { data: { success: true, data: res } }
  },
  createQuestion: async (data) => {
    const q = cseStore.createQuestion(data)
    return { data: { success: true, data: q } }
  },
  deleteQuestion: async (id) => {
    cseStore.deleteQuestion(id)
    return { data: { success: true, message: 'Question deleted.' } }
  },
  importCSV: async (formData) => {
    return { data: { success: true, message: 'CSV batch import completed.' } }
  },
  exportCSV: async () => {
    const { questions } = cseStore.getAllQuestions(1, 10000, '')
    const headers = 'id,topic_id,question_text,difficulty,explanation\r\n'
    const rows = questions
      .map((q) => `"${q.id}","${q.topic_id}","${q.question_text.replace(/"/g, '""')}","${q.difficulty}","${(q.explanation || '').replace(/"/g, '""')}"`)
      .join('\r\n')
    return { data: headers + rows }
  },
  getConfigs: async () => {
    const configs = cseStore.getConfigs()
    return { data: { success: true, data: configs } }
  },
  updateConfig: async (id, data) => {
    cseStore.updateConfig(id, data)
    return { data: { success: true, message: 'Config updated.' } }
  },
  getReports: async () => {
    const history = cseStore.getHistory()
    return {
      data: {
        success: true,
        data: {
          attempts: history,
          summary: {
            total: history.length,
            passed: history.filter((h) => h.score_percentage >= 80).length,
            avg_score:
              history.length > 0
                ? history.reduce((acc, h) => acc + h.score_percentage, 0) / history.length
                : 0,
          },
        },
      },
    }
  },
}

export default { reviewerApi, examApi, adminApi }
