import { useState, useEffect, useRef } from 'react'
import { adminApi } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import Modal from '../../components/Modal'
import { Search, Trash2, Plus, ChevronLeft, ChevronRight, FileText } from '../../components/ui/Icons'

export default function AdminQuestions() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalCount, setTotalCount] = useState(0)

  // Modal
  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    topic_id: 1,
    question_text: '',
    explanation: '',
    difficulty: 'medium',
    choices: [
      { choice_text: '', is_correct: 1 },
      { choice_text: '', is_correct: 0 },
      { choice_text: '', is_correct: 0 },
      { choice_text: '', is_correct: 0 },
    ],
  })

  const fileInputRef = useRef(null)

  const fetchQuestions = (p = 1, q = search) => {
    setLoading(true)
    adminApi.getQuestions({ page: p, limit: 15, search: q })
      .then((res) => {
        if (res.data?.success) {
          setQuestions(res.data.data.questions || [])
          setTotalPages(res.data.data.pagination?.totalPages || 1)
          setTotalCount(res.data.data.pagination?.total || 0)
          setPage(p)
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchQuestions(1, '')
  }, [])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    fetchQuestions(1, search)
  }

  const handleOpenAdd = () => {
    setForm({
      topic_id: 1,
      question_text: '',
      explanation: '',
      difficulty: 'medium',
      choices: [
        { choice_text: '', is_correct: 1 },
        { choice_text: '', is_correct: 0 },
        { choice_text: '', is_correct: 0 },
        { choice_text: '', is_correct: 0 },
      ],
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.question_text.trim()) {
      alert('Please enter question text.')
      return
    }
    if (form.choices.some((c) => !c.choice_text.trim())) {
      alert('Please fill out all four options.')
      return
    }

    setSaving(true)
    try {
      await adminApi.createQuestion(form)
      setModalOpen(false)
      fetchQuestions(page, search)
    } catch (err) {
      console.error(err)
      alert('Failed to save question.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this question?')) return
    await adminApi.deleteQuestion(id)
    fetchQuestions(page, search)
  }

  const handleCSVExport = async () => {
    const res = await adminApi.exportCSV()
    const blob = new Blob([res.data], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'cse_questions_export.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-questions-view">
      <div className="view-header">
        <div>
          <h2>Question Bank Management</h2>
          <p>Browse, search, and manage <strong>{totalCount}</strong> multiple-choice questions.</p>
        </div>

        <div className="view-actions">
          <button className="btn btn-secondary" onClick={handleCSVExport}>
            <span>Export CSV</span>
          </button>
          <button className="btn btn-primary" onClick={handleOpenAdd}>
            <span>+ Add Question</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="search-row-box">
        <Search width="16" height="16" className="text-muted" />
        <input
          type="text"
          className="search-inner-input"
          placeholder="Search question statements, keywords, or topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn-primary btn-sm">Search</button>
        {search && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => { setSearch(''); fetchQuestions(1, ''); }}
          >
            Clear
          </button>
        )}
      </form>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="table-wrapper-card">
            <table className="shadcn-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>ID</th>
                  <th>Question & Explanation</th>
                  <th>Difficulty</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q) => (
                  <tr key={q.id}>
                    <td>
                      <span className="badge badge-default">#{q.id}</span>
                    </td>
                    <td>
                      <div className="q-stmt">{q.question_text}</div>
                      <div className="q-exp-sub">
                        {q.explanation || 'Official verified rationale.'}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-default">{q.difficulty || 'medium'}</span>
                    </td>
                    <td>
                      <button className="btn btn-danger-outline btn-sm" onClick={() => handleDelete(q.id)}>
                        <Trash2 width="13" height="13" />
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination-controls">
            <span>Page {page} of {totalPages} ({totalCount} total items)</span>
            <div className="p-buttons">
              <button
                className="btn btn-outline btn-sm"
                onClick={() => fetchQuestions(page - 1)}
                disabled={page <= 1}
              >
                <ChevronLeft width="14" height="14" />
                <span>Prev</span>
              </button>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => fetchQuestions(page + 1)}
                disabled={page >= totalPages}
              >
                <span>Next</span>
                <ChevronRight width="14" height="14" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add Question Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Add New Question"
        >
          <form onSubmit={handleSave} className="modal-dialog-form">
            <div className="form-group">
              <label>Question Statement</label>
              <textarea
                className="input-field"
                rows="3"
                placeholder="Enter question text..."
                value={form.question_text}
                onChange={(e) => setForm({ ...form, question_text: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Four Answer Choices (Select the radio button for the correct choice):</label>
              {form.choices.map((c, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx]
                return (
                  <div key={idx} className="choice-row-input">
                    <input
                      type="radio"
                      name="correct_choice"
                      checked={c.is_correct === 1}
                      onChange={() => {
                        const newChoices = form.choices.map((ch, i) => ({
                          ...ch,
                          is_correct: i === idx ? 1 : 0,
                        }))
                        setForm({ ...form, choices: newChoices })
                      }}
                    />
                    <span className="letter-lbl">{letter}.</span>
                    <input
                      type="text"
                      className="input-field"
                      placeholder={`Choice ${letter} text`}
                      value={c.choice_text}
                      onChange={(e) => {
                        const newChoices = [...form.choices]
                        newChoices[idx].choice_text = e.target.value
                        setForm({ ...form, choices: newChoices })
                      }}
                      required
                    />
                  </div>
                )
              })}
            </div>

            <div className="form-group">
              <label>Answer Explanation & Solution</label>
              <textarea
                className="input-field"
                rows="3"
                placeholder="Explain why this choice is correct..."
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
              />
            </div>

            <div className="modal-actions-bar">
              <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Question'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      <style>{`
        .admin-questions-view {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .view-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .view-header h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
        }
        .view-header p {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
        .view-actions {
          display: flex;
          gap: 10px;
        }
        .search-row-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 10px 16px;
        }
        .search-inner-input {
          border: none;
          background: transparent;
          font-size: 0.875rem;
          outline: none;
          flex-grow: 1;
        }
        .table-wrapper-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow-x: auto;
          box-shadow: var(--shadow-sm);
        }
        .shadcn-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .shadcn-table th {
          background: var(--color-background);
          padding: 12px 18px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-text-muted);
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--color-border);
        }
        .shadcn-table td {
          padding: 16px 18px;
          border-bottom: 1px solid var(--color-border);
          font-size: 0.875rem;
          vertical-align: middle;
        }
        .q-stmt {
          font-weight: 600;
          color: var(--color-primary);
          line-height: 1.45;
          margin-bottom: 4px;
        }
        .q-exp-sub {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .pagination-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8125rem;
          color: var(--color-text-muted);
          padding-top: 8px;
        }
        .p-buttons {
          display: flex;
          gap: 8px;
        }
        .modal-dialog-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .choice-row-input {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .letter-lbl {
          font-weight: 700;
          font-size: 0.875rem;
          width: 18px;
        }
        .modal-actions-bar {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 8px;
        }
      `}</style>
    </div>
  )
}
