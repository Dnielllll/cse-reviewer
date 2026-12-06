import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { examApi } from '../services/api'
import { recordStudyActivity } from '../services/streak'
import LoadingSpinner from '../components/LoadingSpinner'
import Modal from '../components/Modal'
import QuestionPrompt from '../components/QuestionPrompt'
import { Clock, CheckCircle2, ChevronRight, ChevronLeft, AlertCircle } from '../components/ui/Icons'

export default function ExamInterface() {
  const { attemptId } = useParams()
  const navigate = useNavigate()

  const [examData, setExamData] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [error, setError] = useState(null)

  const timerRef = useRef(null)

  // Auto submit when time runs out or user confirms
  const handleSubmitExam = useCallback(async (isAuto = false) => {
    if (submitting) return
    setSubmitting(true)
    recordStudyActivity()
    clearInterval(timerRef.current)

    try {
      await examApi.submitExam(attemptId, {
        answers: selectedAnswers,
        isAutoSubmitted: isAuto,
      })
      navigate(`/results/${attemptId}`)
    } catch (err) {
      console.error('Submit error:', err)
      navigate(`/results/${attemptId}`)
    }
  }, [attemptId, selectedAnswers, submitting, navigate])

  // Load attempt data
  useEffect(() => {
    examApi.getExam(attemptId)
      .then((res) => {
        if (res.data?.success && res.data.data) {
          const data = res.data.data
          if (data.status === 'submitted') {
            navigate(`/results/${attemptId}`)
            return
          }
          setExamData(data)

          // Pre-populate answers
          const initialAnswers = {}
          if (data.questions) {
            data.questions.forEach((q) => {
              if (q.selected_choice_id) {
                initialAnswers[q.id] = q.selected_choice_id
              }
            })
          }
          setSelectedAnswers(initialAnswers)

          // Set timer
          if (data.deadline_at) {
            const diffSeconds = Math.max(0, Math.floor((new Date(data.deadline_at).getTime() - Date.now()) / 1000))
            setTimeLeft(diffSeconds)
          } else {
            setTimeLeft(30 * 60)
          }
        } else {
          setError('Failed to load examination questions.')
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Error retrieving examination data.')
      })
      .finally(() => setLoading(false))
  }, [attemptId, navigate])

  // Countdown timer
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || submitting) return

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          handleSubmitExam(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timerRef.current)
  }, [timeLeft, submitting, handleSubmitExam])

  // Warn on tab close/refresh or browser back during active exam, and auto-submit if confirmed
  useEffect(() => {
    if (!examData || submitting) return

    const handleBeforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }

    window.history.pushState({ examGuard: true }, '')
    const handlePopState = () => {
      const confirmed = window.confirm(
        'Are you sure you want to exit the examination? Your current answers will be auto-submitted.'
      )
      if (confirmed) {
        handleSubmitExam(true)
      } else {
        window.history.pushState({ examGuard: true }, '')
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [examData, submitting, handleSubmitExam])

  const handleSelectChoice = (questionId, choiceId) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: choiceId,
    }))

    // Save answer to store
    examApi.submitAnswer(attemptId, {
      questionId,
      choiceId,
    }).catch((err) => console.error(err))
  }

  if (loading) {
    return <div className="container" style={{ padding: '80px 0' }}><LoadingSpinner /></div>
  }

  if (error || !examData || !examData.questions || examData.questions.length === 0) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div className="alert alert-error">{error || 'Unable to load examination.'}</div>
        <button className="btn btn-primary" onClick={() => navigate('/reviewers')} style={{ marginTop: '20px' }}>
          Back to Reviewers
        </button>
      </div>
    )
  }

  const questions = examData.questions
  const currentQ = questions[currentIndex]
  const totalQuestions = questions.length
  const answeredCount = Object.keys(selectedAnswers).length
  const unansweredCount = totalQuestions - answeredCount

  const formatTime = (secs) => {
    if (secs === null) return '--:--'
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const isLowTime = timeLeft !== null && timeLeft < 300 // < 5 mins

  return (
    <div className="exam-runner-page">
      {/* Top Header Bar */}
      <header className="exam-topbar">
        <div className="container topbar-content">
          <div className="exam-meta-group">
            <span className="exam-tag">{examData.reviewer_title}</span>
            <span className="exam-scope">{examData.level_name} • {examData.subject_name}</span>
          </div>

          <div className="topbar-actions-group">
            {/* Center Timer Pill */}
            <div className={`timer-capsule ${isLowTime ? 'warning' : ''}`}>
              <Clock width="16" height="16" />
              <span className="timer-digits">{formatTime(timeLeft)}</span>
            </div>

            <button
              className="btn btn-danger-outline btn-sm finish-exam-btn"
              onClick={() => setShowSubmitModal(true)}
              disabled={submitting}
            >
              Finish Examination
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Exam Runner */}
      <main className="container runner-layout">
        {/* Left Column: Active Question */}
        <section className="question-col">
          <div className="question-panel">
            <div className="question-meta-bar">
              <span className="badge badge-default">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span className="answer-status-pill">
                {selectedAnswers[currentQ.id] ? (
                  <span className="text-success font-semibold">Answered</span>
                ) : (
                  <span className="text-muted">Unanswered</span>
                )}
              </span>
            </div>

            <QuestionPrompt text={currentQ.question_text} className="question-prompt" as="h2" />

            {/* Multiple Choice Options */}
            <div className="choices-group">
              {currentQ.choices?.map((c, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx] || ''
                const isSelected = selectedAnswers[currentQ.id] === c.id
                return (
                  <div
                    key={c.id}
                    className={`choice-tile ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelectChoice(currentQ.id, c.id)}
                  >
                    <div className="choice-indicator">{letter}</div>
                    <div className="choice-content">{c.choice_text}</div>
                    <div className="choice-circle">
                      <div className={`circle-dot ${isSelected ? 'checked' : ''}`} />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom Question Controls */}
            <div className="question-bottom-controls">
              <button
                className="btn btn-outline"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
              >
                <span>← Previous</span>
              </button>

              <span className="progress-fraction">
                Item {currentIndex + 1} of {totalQuestions}
              </span>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  className="btn btn-primary"
                  onClick={() => setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                >
                  <span>Next Question →</span>
                </button>
              ) : (
                <button
                  className="btn btn-primary finish-exam-btn"
                  onClick={() => setShowSubmitModal(true)}
                >
                  <span>Review & Submit →</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right Column: Question Palette */}
        <aside className="palette-col">
          <div className="palette-panel">
            <h3 className="palette-title">Question Palette</h3>
            
            <div className="palette-status-row">
              <div className="status-chip">
                <span className="legend-dot answered" />
                <span>{answeredCount} Answered</span>
              </div>
              <div className="status-chip">
                <span className="legend-dot unanswered" />
                <span>{unansweredCount} Unanswered</span>
              </div>
            </div>

            <div className="palette-number-grid">
              {questions.map((q, idx) => {
                const isAnswered = !!selectedAnswers[q.id]
                const isCurrent = idx === currentIndex
                return (
                  <button
                    key={q.id}
                    className={`num-btn ${isAnswered ? 'is-answered' : ''} ${isCurrent ? 'is-current' : ''}`}
                    onClick={() => setCurrentIndex(idx)}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>

            <div className="palette-footer">
              <button
                className="btn btn-primary btn-block"
                onClick={() => setShowSubmitModal(true)}
                disabled={submitting}
              >
                Submit Examination
              </button>
            </div>
          </div>
        </aside>
      </main>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <Modal
          isOpen={showSubmitModal}
          onClose={() => setShowSubmitModal(false)}
          title="Confirm Examination Submission"
        >
          <div className="modal-dialog-body">
            <p className="dialog-text">
              Are you sure you are ready to conclude and score your examination?
            </p>
            <div className="modal-overview-grid">
              <div className="overview-item">
                <span className="val">{totalQuestions}</span>
                <span className="lbl">Total Items</span>
              </div>
              <div className="overview-item">
                <span className="val text-success">{answeredCount}</span>
                <span className="lbl">Answered</span>
              </div>
              <div className="overview-item">
                <span className="val text-warning">{unansweredCount}</span>
                <span className="lbl">Remaining</span>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="unanswered-notice">
                <AlertCircle width="16" height="16" />
                <span>You have <strong>{unansweredCount}</strong> unanswered questions. Unanswered items receive zero points.</span>
              </div>
            )}

            <div className="dialog-action-buttons">
              <button
                className="btn btn-outline"
                onClick={() => setShowSubmitModal(false)}
                disabled={submitting}
              >
                Return to Exam
              </button>
              <button
                className="btn btn-primary"
                onClick={() => handleSubmitExam(false)}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Yes, Submit Final Answers'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      <style>{`
        .exam-runner-page {
          position: relative;
          min-height: 100vh;
          background: #EEF4FF url('/assets/exam-bg.jpg') center top / cover no-repeat fixed;
          padding-bottom: 60px;
          isolation: isolate;
        }
        .exam-topbar {
          background-color: #ffffff;
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 90;
        }
        .topbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .exam-meta-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .topbar-actions-group {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .exam-tag {
          background: #EFF6FF;
          color: var(--color-secondary);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          border: 1px solid #BFDBFE;
        }
        .exam-scope {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-main);
        }
        .timer-capsule {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #0B1F4D;
          color: #ffffff;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.05em;
          box-shadow: var(--shadow-sm);
        }
        .timer-capsule.warning {
          background: #DC2626;
          animation: pulse 1s infinite alternate;
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          100% { transform: scale(1.03); }
        }
        .runner-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 24px;
          margin-top: 24px;
        }
        .question-panel {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 36px;
          box-shadow: var(--shadow-sm);
        }
        .question-meta-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .answer-status-pill {
          font-size: 0.8125rem;
        }
        .question-prompt {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-primary);
          line-height: 1.55;
          margin-bottom: 28px;
        }
        .choices-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 36px;
        }
        .choice-tile {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          border: 1.5px solid var(--color-border);
          border-radius: var(--radius-md);
          background: #ffffff;
          cursor: pointer;
          transition: all var(--transition);
        }
        .choice-tile:hover {
          border-color: #93C5FD;
          background-color: #F8FAFC;
        }
        .choice-tile.active {
          border-color: var(--color-secondary);
          background-color: #EFF6FF;
        }
        .choice-indicator {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--color-background);
          color: var(--color-text-main);
          font-weight: 700;
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--color-border);
          flex-shrink: 0;
        }
        .choice-tile.active .choice-indicator {
          background: var(--color-secondary);
          color: #ffffff;
          border-color: var(--color-secondary);
        }
        .choice-content {
          font-size: 0.9375rem;
          color: var(--color-text-main);
          line-height: 1.5;
          flex: 1;
          min-width: 0;
        }
        .choice-circle {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid var(--color-border);
          position: relative;
          flex-shrink: 0;
        }
        .choice-tile.active .choice-circle {
          border-color: var(--color-secondary);
        }
        .circle-dot.checked {
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--color-secondary);
          top: 3px;
          left: 3px;
        }
        .question-bottom-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--color-border);
          padding-top: 24px;
        }
        .progress-fraction {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--color-text-muted);
        }
        .palette-panel {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 88px;
        }
        .palette-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 12px;
        }
        .palette-status-row {
          display: flex;
          gap: 16px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-text-muted);
          margin-bottom: 18px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--color-border);
        }
        .status-chip {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .legend-dot.answered { background: var(--color-success); }
        .legend-dot.unanswered { background: var(--color-border); }

        .palette-number-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          max-height: 280px;
          overflow-y: auto;
          margin-bottom: 20px;
          padding-right: 4px;
        }
        .num-btn {
          height: 38px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          background: var(--color-background);
          color: var(--color-text-main);
          font-size: 0.8125rem;
          font-weight: 600;
          transition: all var(--transition);
        }
        .num-btn:hover {
          border-color: var(--color-secondary);
        }
        .num-btn.is-answered {
          background: #ECFDF5;
          border-color: #A7F3D0;
          color: #065F46;
        }
        .num-btn.is-current {
          background: var(--color-secondary) !important;
          border-color: var(--color-secondary) !important;
          color: #ffffff !important;
          box-shadow: 0 2px 6px rgba(37, 99, 235, 0.35);
        }
        .palette-footer {
          border-top: 1px solid var(--color-border);
          padding-top: 16px;
        }
        .modal-dialog-body {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .dialog-text {
          font-size: 0.9375rem;
          color: var(--color-text-main);
          text-align: center;
        }
        .modal-overview-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          background: var(--color-background);
          padding: 16px;
          border-radius: var(--radius-md);
          text-align: center;
        }
        .overview-item .val {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
        }
        .overview-item .lbl {
          font-size: 0.6875rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }
        .unanswered-notice {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--color-warning-subtle);
          border: 1px solid #FDE68A;
          color: var(--color-warning-text);
          padding: 12px;
          border-radius: var(--radius-sm);
          font-size: 0.8125rem;
        }
        .dialog-action-buttons {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 8px;
        }
        @media (max-width: 680px) {
          .dialog-action-buttons {
            flex-direction: column-reverse;
          }
          .dialog-action-buttons .btn {
            width: 100%;
            justify-content: center;
          }
        }
        @media (max-width: 860px) {
          .runner-layout { grid-template-columns: 1fr; }
          .palette-panel { position: static; }
        }

        @media (max-width: 680px) {
          .topbar-content {
            height: auto;
            padding: 10px 14px;
            flex-direction: column;
            gap: 10px;
          }
          .exam-meta-group {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
            width: 100%;
          }
          .exam-tag {
            font-size: 0.72rem;
            white-space: normal;
            border-radius: 6px;
            padding: 3px 8px;
            line-height: 1.3;
          }
          .exam-scope {
            font-size: 0.75rem;
            color: var(--color-text-muted);
          }
          .topbar-actions-group {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            padding-top: 8px;
            border-top: 1px solid var(--color-border);
          }
          .timer-capsule {
            font-size: 0.875rem;
            padding: 5px 12px;
          }
          .finish-exam-btn {
            padding: 6px 12px;
            font-size: 0.8125rem;
          }
          .question-panel {
            padding: 20px 16px;
          }
          .question-prompt {
            font-size: 1.1rem;
            line-height: 1.5;
            margin-bottom: 20px;
          }
          .choice-tile {
            padding: 12px 14px;
            gap: 12px;
          }
          .choice-content {
            font-size: 0.875rem;
          }
          .question-bottom-controls {
            flex-wrap: wrap;
            gap: 10px;
          }
          .question-bottom-controls .btn {
            flex: 1;
            text-align: center;
            justify-content: center;
          }
          .progress-fraction {
            width: 100%;
            text-align: center;
            order: -1;
            margin-bottom: 4px;
          }
        }
      `}</style>
    </div>
  )
}
