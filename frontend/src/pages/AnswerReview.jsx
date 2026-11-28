import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { examApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import QuestionPrompt from '../components/QuestionPrompt'
import { ChevronLeft, CheckCircle2, XCircle, Lightbulb, RotateCcw } from '../components/ui/Icons'

export default function AnswerReview() {
  const { attemptId } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all') // 'all', 'correct', 'incorrect'

  useEffect(() => {
    examApi.getResults(attemptId)
      .then((res) => {
        if (res.data?.success && res.data.data) {
          setData(res.data.data)
        } else {
          setError('Failed to load answer review.')
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Error loading review questions.')
      })
      .finally(() => setLoading(false))
  }, [attemptId])

  if (loading) {
    return <div className="container" style={{ padding: '80px 0' }}><LoadingSpinner /></div>
  }

  if (error || !data) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div className="alert alert-error">{error || 'Review data not found.'}</div>
        <button className="btn btn-primary" onClick={() => navigate('/reviewers')} style={{ marginTop: '20px' }}>
          Back to Reviewers
        </button>
      </div>
    )
  }

  const { questions = [], reviewer_title, level_name, subject_name } = data

  const filteredQuestions = questions.filter((q) => {
    if (filter === 'correct') return q.is_correct === true
    if (filter === 'incorrect') return !q.is_correct
    return true
  })

  return (
    <div className="review-page container">
      {/* Breadcrumb Navigation */}
      <div className="breadcrumb-nav">
        <Link to={`/results/${attemptId}`} className="breadcrumb-link">
          <span>← Back to Results</span>
        </Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">Answer Review & Explanations</span>
      </div>

      {/* Header and Filter Row */}
      <div className="review-header-bar">
        <div>
          <span className="badge badge-default">Official Solution Key</span>
          <h1 className="review-title">Answer Review & Rationales</h1>
          <p className="review-subtitle">{reviewer_title} • {level_name} • {subject_name}</p>
        </div>

        {/* Filter Pills */}
        <div className="filter-pill-group">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Items ({questions.length})
          </button>
          <button
            className={`filter-btn ${filter === 'correct' ? 'active' : ''}`}
            onClick={() => setFilter('correct')}
          >
            Correct ({questions.filter((q) => q.is_correct).length})
          </button>
          <button
            className={`filter-btn ${filter === 'incorrect' ? 'active' : ''}`}
            onClick={() => setFilter('incorrect')}
          >
            Missed ({questions.filter((q) => !q.is_correct).length})
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="review-questions-stack">
        {filteredQuestions.map((q, idx) => {
          const isCorrect = q.is_correct === true
          const isUnanswered = !q.selected_choice_id

          return (
            <div key={q.id || idx} className={`review-item-card ${isCorrect ? 'correct-border' : 'incorrect-border'}`}>
              <div className="item-meta-row">
                <span className="item-order">Question {q.question_order || idx + 1} of {questions.length}</span>
                <span className={`status-badge ${isCorrect ? 'badge-correct' : 'badge-wrong'}`}>
                  {isCorrect ? (
                    <>
                      <CheckCircle2 width="14" height="14" />
                      <span>Correct Answer</span>
                    </>
                  ) : isUnanswered ? (
                    <>
                      <span>○ Unanswered</span>
                    </>
                  ) : (
                    <>
                      <XCircle width="14" height="14" />
                      <span>Incorrect Choice</span>
                    </>
                  )}
                </span>
              </div>

              <QuestionPrompt text={q.question_text} className="item-question-text" as="h3" />

              {/* Choices List */}
              <div className="item-choices-stack">
                {q.choices?.map((c, cIdx) => {
                  const letter = ['A', 'B', 'C', 'D'][cIdx]
                  const isUserSelection = q.selected_choice_id === c.id
                  const isCorrectChoice = c.is_correct === 1 || c.is_correct === true

                  let choiceStyle = 'review-choice-row'
                  if (isCorrectChoice) choiceStyle += ' is-correct-answer'
                  if (isUserSelection && !isCorrectChoice) choiceStyle += ' is-user-miss'

                  return (
                    <div key={c.id} className={choiceStyle}>
                      <span className="choice-key">{letter}</span>
                      <span className="choice-body">{c.choice_text}</span>

                      {isCorrectChoice && (
                        <span className="choice-chip chip-correct">Correct Answer</span>
                      )}
                      {isUserSelection && !isCorrectChoice && (
                        <span className="choice-chip chip-wrong">Your Answer</span>
                      )}
                      {isUserSelection && isCorrectChoice && (
                        <span className="choice-chip chip-matched">Your Answer (Correct)</span>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Verified Explanation */}
              <div className="explanation-callout">
                <div className="callout-head">
                  <Lightbulb width="17" height="17" className="text-secondary" />
                  <h4>Verified Rationale & Solution:</h4>
                </div>
                <p className="callout-body">{q.explanation}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="review-footer-bar">
        <Link to={`/results/${attemptId}`} className="btn btn-outline btn-lg">
          <span>← Back to Score Overview</span>
        </Link>
        <Link to="/reviewers" className="btn btn-primary btn-lg">
          <span>Take Another Reviewer Exam →</span>
        </Link>
      </div>

      <style>{`
        .review-page {
          padding-top: 36px;
          padding-bottom: 80px;
        }
        .breadcrumb-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8125rem;
          margin-bottom: 24px;
        }
        .breadcrumb-link {
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--color-secondary);
          font-weight: 600;
        }
        .breadcrumb-sep {
          color: var(--color-text-light);
        }
        .breadcrumb-current {
          color: var(--color-text-muted);
        }
        .review-header-bar {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 32px;
          gap: 20px;
          flex-wrap: wrap;
        }
        .review-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-top: 6px;
        }
        .review-subtitle {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
        .filter-pill-group {
          display: flex;
          background: #ffffff;
          padding: 4px;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          gap: 4px;
        }
        .filter-btn {
          border: none;
          background: transparent;
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          color: var(--color-text-muted);
          transition: all var(--transition);
        }
        .filter-btn:hover {
          color: var(--color-text-main);
        }
        .filter-btn.active {
          background: var(--color-primary);
          color: #ffffff;
        }
        .review-questions-stack {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 40px;
        }
        .review-item-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 32px;
          box-shadow: var(--shadow-sm);
        }
        .review-item-card.correct-border {
          border-left: 5px solid var(--color-success);
        }
        .review-item-card.incorrect-border {
          border-left: 5px solid var(--color-danger);
        }
        .item-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .item-order {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-text-muted);
        }
        .status-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
        }
        .badge-correct {
          background: #ECFDF5;
          color: #065F46;
          border: 1px solid #A7F3D0;
        }
        .badge-wrong {
          background: #FEF2F2;
          color: #991B1B;
          border: 1px solid #FECACA;
        }
        .item-question-text {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--color-primary);
          line-height: 1.55;
          margin-bottom: 22px;
        }
        .item-choices-stack {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
        }
        .review-choice-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          background: var(--color-background);
        }
        .review-choice-row.is-correct-answer {
          border-color: #86EFAC;
          background: #F0FDF4;
        }
        .review-choice-row.is-user-miss {
          border-color: #FCA5A5;
          background: #FEF2F2;
        }
        .choice-key {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #ffffff;
          border: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-primary);
          flex-shrink: 0;
        }
        .choice-body {
          font-size: 0.9375rem;
          color: var(--color-text-main);
          flex-grow: 1;
        }
        .choice-chip {
          font-size: 0.6875rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }
        .chip-correct {
          background: #DCFCE7;
          color: #166534;
        }
        .chip-wrong {
          background: #FEE2E2;
          color: #991B1B;
        }
        .chip-matched {
          background: var(--color-success);
          color: #ffffff;
        }
        .explanation-callout {
          background: #F8FAFC;
          border: 1px dashed #CBD5E1;
          border-radius: var(--radius-md);
          padding: 20px;
        }
        .callout-head {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }
        .callout-head h4 {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-primary);
        }
        .callout-body {
          font-size: 0.875rem;
          color: var(--color-text-main);
          line-height: 1.6;
        }
        .review-footer-bar {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid var(--color-border);
          padding-top: 24px;
          gap: 14px;
          flex-wrap: wrap;
        }

        @media (max-width: 640px) {
          .review-page {
            padding-top: 20px;
            padding-bottom: 40px;
          }
          .review-title {
            font-size: 1.5rem;
          }
          .review-footer-bar {
            flex-direction: column;
            width: 100%;
          }
          .review-footer-bar .btn {
            width: 100%;
            text-align: center;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  )
}
