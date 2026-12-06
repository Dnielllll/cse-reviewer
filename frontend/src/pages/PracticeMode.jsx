import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { cseStore } from '../services/store'
import { recordStudyActivity } from '../services/streak'
import QuestionPrompt from '../components/QuestionPrompt'
import { 
  CheckCircle2, XCircle, Lightbulb, ChevronRight, ChevronLeft, 
  BookOpen, Award, Bookmark, Copy, Edit3, RotateCcw, EyeOff 
} from '../components/ui/Icons'

export default function PracticeMode() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const isBookmarkedMode = searchParams.get('bookmarked') === '1'
  const hasLevelParam = Boolean(searchParams.get('levelId')) || isBookmarkedMode
  const reviewerId = searchParams.get('reviewerId') || '1'
  const levelId    = searchParams.get('levelId')    || '1'
  const subjectId  = searchParams.get('subjectId')  || null

  const backTarget = searchParams.get('from') === 'practice'
    ? '/practice'
    : `/reviewers/${reviewerId}/levels/${levelId}/subjects`
  const backLabel = searchParams.get('from') === 'practice'
    ? 'Back to Practice Setup'
    : 'Back to Subjects'

  const handleExitPractice = () => {
    const hasProgress = current > 0 || revealed || score > 0
    if (hasProgress && !window.confirm('Are you sure you want to exit Practice Mode? Your current progress will be lost.')) {
      return
    }
    navigate(backTarget)
  }

  // Setup selector state when visiting /practice directly without params
  const [setupReviewerId, setSetupReviewerId] = useState('3')
  const [setupLevelId, setSetupLevelId] = useState('')
  const [setupSubjectId, setSetupSubjectId] = useState('')

  const reviewers = useMemo(() => {
    cseStore.init()
    return cseStore.getReviewers()
  }, [])

  const setupLevels = useMemo(() => {
    if (!setupReviewerId) return []
    return cseStore.getLevelsByReviewer(setupReviewerId)
  }, [setupReviewerId])

  useEffect(() => {
    if (setupLevels.length > 0 && !setupLevels.some((l) => String(l.id) === String(setupLevelId))) {
      setSetupLevelId(String(setupLevels[0].id))
      setSetupSubjectId('')
    }
  }, [setupLevels, setupLevelId])

  const setupSubjects = useMemo(() => {
    if (!setupReviewerId || !setupLevelId) return []
    return cseStore.getSubjects(setupReviewerId, setupLevelId)
  }, [setupReviewerId, setupLevelId])

  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)   // choiceId or null
  const [revealed, setRevealed] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [subjectName, setSubjectName] = useState('Practice')
  const [loading, setLoading] = useState(true)

  // Interactive tool states
  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cse_bookmarked_questions') || '[]')
    } catch {
      return []
    }
  })
  const [eliminatedChoices, setEliminatedChoices] = useState({}) // { [choiceId]: boolean }
  const [scratchpadOpen, setScratchpadOpen] = useState(false)
  const [scratchpadText, setScratchpadText] = useState(() => {
    return localStorage.getItem('cse_scratchpad_note') || ''
  })
  const [copyFeedback, setCopyFeedback] = useState(false)
  const [missedQuestions, setMissedQuestions] = useState([])

  useEffect(() => {
    if (!hasLevelParam) {
      setLoading(false)
      return
    }
    cseStore.init()
    let qs = []
    if (isBookmarkedMode) {
      const allQs = JSON.parse(localStorage.getItem('cse_reviewer_questions') || '[]')
      const allChoices = JSON.parse(localStorage.getItem('cse_reviewer_choices') || '[]')
      const savedIds = JSON.parse(localStorage.getItem('cse_bookmarked_questions') || '[]')
      qs = allQs
        .filter((q) => savedIds.includes(q.id))
        .map((q) => ({
          ...q,
          choices: allChoices.filter((c) => c.question_id === q.id),
        }))
      setSubjectName('Bookmarked Questions')
    } else if (subjectId) {
      qs = cseStore.getQuestionsBySubject(levelId, subjectId)
      const subjects = JSON.parse(localStorage.getItem('cse_reviewer_subjects') || '[]')
      const subj = subjects.find((s) => String(s.id) === String(subjectId))
      if (subj) setSubjectName(subj.name)
    } else {
      qs = cseStore.getAllQuestionsByLevel(levelId)
      setSubjectName('All Subjects')
    }
    setQuestions(qs)
    setLoading(false)
  }, [hasLevelParam, isBookmarkedMode, levelId, subjectId])

  const question = questions[current]
  const totalQ   = questions.length
  const progress = totalQ > 0 ? Math.round(((current + (revealed ? 1 : 0)) / totalQ) * 100) : 0
  const isBookmarked = question && bookmarkedIds.includes(question.id)

  function toggleBookmark() {
    if (!question) return
    let updated
    if (bookmarkedIds.includes(question.id)) {
      updated = bookmarkedIds.filter((id) => id !== question.id)
    } else {
      updated = [...bookmarkedIds, question.id]
    }
    setBookmarkedIds(updated)
    localStorage.setItem('cse_bookmarked_questions', JSON.stringify(updated))
  }

  function toggleEliminate(e, choiceId) {
    e.stopPropagation() // Do not select the choice
    if (revealed) return
    setEliminatedChoices((prev) => ({
      ...prev,
      [choiceId]: !prev[choiceId],
    }))
  }

  function handleScratchpadChange(e) {
    const val = e.target.value
    setScratchpadText(val)
    localStorage.setItem('cse_scratchpad_note', val)
  }

  function handleCopyExplanation() {
    if (!question?.explanation) return
    const textToCopy = `Question: ${question.question_text}\n\nExplanation:\n${question.explanation}\n\nCorrect Answer: ${correctChoice?.choice_text || ''}`
    navigator.clipboard.writeText(textToCopy)
    setCopyFeedback(true)
    setTimeout(() => setCopyFeedback(false), 2000)
  }

  function handleSelectChoice(choiceId) {
    if (revealed) return
    recordStudyActivity()
    setSelected(choiceId)
    setRevealed(true)

    const correctChoice = question.choices.find((c) => c.is_correct === 1)
    if (correctChoice && choiceId === correctChoice.id) {
      setScore((s) => s + 1)
    } else if (question) {
      setMissedQuestions((prev) => [...prev, question])
    }
  }

  function handleNext() {
    if (current + 1 >= totalQ) {
      setFinished(true)
    } else {
      setCurrent((c) => c + 1)
      setSelected(null)
      setRevealed(false)
      setEliminatedChoices({})
    }
  }

  function handleRestart() {
    setCurrent(0)
    setSelected(null)
    setRevealed(false)
    setScore(0)
    setFinished(false)
    setEliminatedChoices({})
    setMissedQuestions([])
    if (subjectId) {
      setQuestions(cseStore.getQuestionsBySubject(levelId, subjectId))
    } else {
      setQuestions(cseStore.getAllQuestionsByLevel(levelId))
    }
  }

  function handleRetakeMissed() {
    if (missedQuestions.length === 0) return
    setQuestions(missedQuestions)
    setCurrent(0)
    setSelected(null)
    setRevealed(false)
    setScore(0)
    setFinished(false)
    setEliminatedChoices({})
    setMissedQuestions([])
  }

  if (!hasLevelParam) {
    const startPractice = () => {
      const params = new URLSearchParams({
        reviewerId: setupReviewerId,
        levelId: setupLevelId,
        from: 'practice',
      })
      if (setupSubjectId) params.set('subjectId', setupSubjectId)
      navigate(`/practice?${params.toString()}`)
    }

    return (
      <div className="pm-page" style={{ minHeight: 'calc(100vh - 64px)', padding: '48px 20px' }}>
        <div className="container" style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
          }}>
            <div style={{ marginBottom: '24px' }}>
              <span style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#2563EB',
                background: '#EFF6FF',
                padding: '5px 12px',
                borderRadius: '9999px',
                marginBottom: '10px',
              }}>
                Practice Mode Setup
              </span>
              <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: '0 0 6px' }}>
                Choose What to Practice
              </h1>
              <p style={{ fontSize: '0.92rem', color: '#64748B', margin: 0 }}>
                Select your reviewer edition, examination level (Professional or Sub-Professional), and subject area.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  1. Reviewer Edition
                </label>
                <select
                  value={setupReviewerId}
                  onChange={(e) => {
                    setSetupReviewerId(e.target.value)
                    setSetupLevelId('')
                    setSetupSubjectId('')
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: '#0F172A',
                    background: '#F8FAFC',
                  }}
                >
                  {reviewers.map((r) => (
                    <option key={r.id} value={r.id}>{r.title || r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  2. Examination Level (Prof or Sub-Prof)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(setupLevels.length, 1)}, 1fr)`, gap: '10px' }}>
                  {setupLevels.map((lvl) => {
                    const active = String(lvl.id) === String(setupLevelId)
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => {
                          setSetupLevelId(String(lvl.id))
                          setSetupSubjectId('')
                        }}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: active ? '2px solid #2563EB' : '1.5px solid #CBD5E1',
                          background: active ? '#EFF6FF' : '#ffffff',
                          color: active ? '#1D4ED8' : '#334155',
                          fontWeight: 700,
                          fontSize: '0.92rem',
                          cursor: 'pointer',
                        }}
                      >
                        {lvl.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  3. Subject Area
                </label>
                <select
                  value={setupSubjectId}
                  onChange={(e) => setSetupSubjectId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: '#0F172A',
                    background: '#F8FAFC',
                  }}
                >
                  <option value="">All Subjects (Mixed Practice)</option>
                  {setupSubjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <Link to="/" className="btn btn-outline" style={{ flex: 1, textAlign: 'center', justifyContent: 'center' }}>
                  ← Back Home
                </Link>
                <button
                  type="button"
                  onClick={startPractice}
                  disabled={!setupLevelId}
                  className="btn btn-primary"
                  style={{ flex: 2, justifyContent: 'center' }}
                >
                  Start Practice →
                </button>
              </div>

              {bookmarkedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigate('/practice?bookmarked=1&from=practice')}
                  className="btn btn-outline"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    borderColor: '#F59E0B',
                    color: '#B45309',
                    background: '#FFFBEB',
                  }}
                >
                  <Bookmark width="16" height="16" />
                  <span>Practice Bookmarked Questions ({bookmarkedIds.length})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="pm-center">
        <div className="pm-spinner" />
        <p>Loading questions…</p>
      </div>
    )
  }

  if (totalQ === 0) {
    return (
      <div className="pm-center">
        <p>No questions found for this subject.</p>
        <Link to={backTarget} className="btn btn-secondary">
          {backLabel}
        </Link>
      </div>
    )
  }

  /* ───── FINISHED SCREEN ───── */
  if (finished) {
    const pct = Math.round((score / totalQ) * 100)
    const passed = pct >= 80
    return (
      <div className="pm-page container">
        <div className="pm-result-card">
          <div className={`pm-result-icon ${passed ? 'pass' : 'fail'}`}>
            <Award width="48" height="48" />
          </div>
          <h1 className="pm-result-title">{passed ? 'Great Job!' : 'Keep Practicing!'}</h1>
          <p className="pm-result-sub">Practice session complete — {subjectName}</p>

          <div className="pm-score-circle">
            <span className="pm-score-pct">{pct}%</span>
            <span className="pm-score-label">{score} / {totalQ} Correct</span>
          </div>

          <div className="pm-result-actions">
            {missedQuestions.length > 0 && (
              <button className="btn btn-warning pm-retake-btn" onClick={handleRetakeMissed}>
                <RotateCcw width="16" height="16" />
                <span>Retake Missed Questions ({missedQuestions.length})</span>
              </button>
            )}
            <button className="btn btn-primary" onClick={handleRestart}>
              Practice All Again
            </button>
            <Link
              to={backTarget}
              className="btn btn-secondary"
            >
              {backLabel}
            </Link>
          </div>
        </div>
        <style>{resultStyles}</style>
      </div>
    )
  }

  /* ───── QUESTION SCREEN ───── */
  const correctChoice = question?.choices?.find((c) => c.is_correct === 1)

  return (
    <div className="pm-page container">
      {/* Header */}
      <div className="pm-header">
        <button
          type="button"
          onClick={handleExitPractice}
          className="pm-back-link"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <ChevronLeft width="16" height="16" />
          <span>{backLabel}</span>
        </button>
        <div className="pm-header-actions">
          <button 
            type="button" 
            className={`pm-tool-btn ${scratchpadOpen ? 'active' : ''}`}
            onClick={() => setScratchpadOpen(!scratchpadOpen)}
            title="Open Scratchpad / Notes"
          >
            <Edit3 width="15" height="15" />
            <span>Scratchpad</span>
          </button>

          <div className="pm-mode-badge">
            <BookOpen width="13" height="13" />
            <span>Practice Mode</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="pm-progress-wrap">
        <div className="pm-progress-info">
          <span className="pm-subject-label">{subjectName}</span>
          <span className="pm-qcount">Question {current + 1} of {totalQ}</span>
        </div>
        <div className="pm-progress-bar">
          <div className="pm-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="pm-score-pill">Score: {score} / {current + (revealed ? 1 : 0)}</div>
      </div>

      {/* Scratchpad Drawer */}
      {scratchpadOpen && (
        <div className="pm-scratchpad-card">
          <div className="pm-scratchpad-head">
            <div className="pm-scratchpad-title">
              <Edit3 width="15" height="15" />
              <span>Study Scratchpad & Notes</span>
            </div>
            <button 
              type="button" 
              className="pm-scratchpad-close"
              onClick={() => setScratchpadOpen(false)}
            >
              &times;
            </button>
          </div>
          <textarea
            className="pm-scratchpad-input"
            placeholder="Type your calculations, formulas, or notes here... (auto-saved)"
            value={scratchpadText}
            onChange={handleScratchpadChange}
            rows="4"
          />
        </div>
      )}

      {/* Question Card */}
      <div className="pm-question-card">
        <div className="pm-q-top-row">
          <div className="pm-q-num">Question {current + 1}</div>
          <button 
            type="button" 
            className={`pm-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
            onClick={toggleBookmark}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark this question"}
          >
            <Bookmark width="16" height="16" fill={isBookmarked ? "currentColor" : "none"} />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
        </div>

        <QuestionPrompt text={question.question_text} className="pm-q-text" as="p" />

        {/* Choices */}
        <div className="pm-choices">
          {question.choices.map((choice) => {
            const isSelected = selected === choice.id
            const isCorrect  = choice.is_correct === 1
            const isEliminated = !!eliminatedChoices[choice.id]
            let chipClass = 'pm-choice'
            if (revealed) {
              if (isCorrect)        chipClass += ' correct'
              else if (isSelected)  chipClass += ' wrong'
              else                  chipClass += ' dimmed'
            } else {
              chipClass += ' idle'
              if (isEliminated) chipClass += ' eliminated'
            }

            return (
              <div key={choice.id} className="pm-choice-wrapper">
                <button
                  type="button"
                  className={chipClass}
                  onClick={() => handleSelectChoice(choice.id)}
                  disabled={revealed}
                >
                  <span className="pm-choice-indicator">
                    {revealed && isCorrect  && <CheckCircle2 width="18" height="18" />}
                    {revealed && !isCorrect && isSelected && <XCircle width="18" height="18" />}
                    {(!revealed || (!isCorrect && !isSelected)) && (
                      <span className="pm-choice-dot" />
                    )}
                  </span>
                  <span className={`pm-choice-text ${isEliminated && !revealed ? 'strikethrough' : ''}`}>
                    {choice.choice_text}
                  </span>
                </button>

                {!revealed && (
                  <button
                    type="button"
                    className={`pm-eliminate-btn ${isEliminated ? 'active' : ''}`}
                    onClick={(e) => toggleEliminate(e, choice.id)}
                    title={isEliminated ? "Restore choice" : "Eliminate choice (Strikethrough)"}
                  >
                    <EyeOff width="14" height="14" />
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Explanation (shown after answer) */}
        {revealed && (
          <div className="pm-explanation">
            <div className="pm-exp-top-bar">
              <div className="pm-exp-header">
                <Lightbulb width="16" height="16" />
                <span>Explanation</span>
              </div>
              <button 
                type="button" 
                className="pm-copy-btn"
                onClick={handleCopyExplanation}
                title="Copy explanation"
              >
                <Copy width="14" height="14" />
                <span>{copyFeedback ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <p className="pm-exp-text">
              {question.explanation}
            </p>
            <div className="pm-correct-banner">
              <CheckCircle2 width="15" height="15" />
              <span>Correct Answer: <strong>{correctChoice?.choice_text}</strong></span>
            </div>
          </div>
        )}

        {/* Next Button */}
        {revealed && (
          <div className="pm-next-row">
            <button className="btn btn-primary pm-next-btn" onClick={handleNext}>
              <span>{current + 1 >= totalQ ? 'See Results →' : 'Next Question →'}</span>
            </button>
          </div>
        )}
      </div>

      <style>{pageStyles}</style>
      <style>{resultStyles}</style>
    </div>
  )
}

const pageStyles = `
  .pm-page {
    padding-top: 32px;
    padding-bottom: 80px;
    max-width: 760px;
  }
  .pm-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 50vh;
    gap: 20px;
  }
  .pm-spinner {
    width: 40px; height: 40px;
    border: 3px solid #E2E8F0;
    border-top-color: #2563EB;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .pm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    flex-wrap: wrap;
    gap: 12px;
  }
  .pm-header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .pm-back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-muted);
    transition: color 0.15s;
  }
  .pm-back-link:hover { color: var(--color-primary); }
  .pm-mode-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #EFF6FF;
    border: 1px solid #BFDBFE;
    color: var(--color-secondary);
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 0.8125rem;
    font-weight: 700;
  }
  .pm-tool-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #F8FAFC;
    border: 1px solid var(--color-border);
    color: var(--color-text);
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 0.8125rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
  }
  .pm-tool-btn:hover {
    background: #F1F5F9;
    border-color: #CBD5E1;
  }
  .pm-tool-btn.active {
    background: #FEF3C7;
    border-color: #FCD34D;
    color: #92400E;
  }

  .pm-progress-wrap {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    padding: 14px 20px;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .pm-progress-info {
    display: flex;
    flex-direction: column;
    min-width: 140px;
  }
  .pm-subject-label {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-secondary);
  }
  .pm-qcount {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-muted);
  }
  .pm-progress-bar {
    flex: 1;
    height: 8px;
    background: var(--color-border);
    border-radius: 4px;
    overflow: hidden;
  }
  .pm-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--color-secondary), #3B82F6);
    border-radius: 4px;
    transition: width 0.3s ease;
  }
  .pm-score-pill {
    font-size: 0.8125rem;
    font-weight: 700;
    color: #15803D;
    background: #DCFCE7;
    border: 1px solid #86EFAC;
    border-radius: 20px;
    padding: 4px 12px;
    white-space: nowrap;
  }

  /* Scratchpad Card */
  .pm-scratchpad-card {
    background: #FFFBEB;
    border: 1px solid #FDE68A;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 20px;
    box-shadow: 0 4px 16px rgba(245, 158, 11, 0.08);
  }
  .pm-scratchpad-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .pm-scratchpad-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8125rem;
    font-weight: 700;
    color: #92400E;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .pm-scratchpad-close {
    background: transparent;
    border: none;
    font-size: 1.25rem;
    color: #92400E;
    cursor: pointer;
    line-height: 1;
  }
  .pm-scratchpad-input {
    width: 100%;
    background: #ffffff;
    border: 1px solid #FCD34D;
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 0.875rem;
    color: #78350F;
    resize: vertical;
    outline: none;
    font-family: inherit;
  }
  .pm-scratchpad-input:focus {
    border-color: #F59E0B;
    box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
  }

  .pm-question-card {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 16px;
    padding: 32px 36px;
    box-shadow: 0 2px 16px rgba(0,0,0,0.05);
  }
  .pm-q-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .pm-q-num {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #EF4444;
  }
  .pm-bookmark-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text-muted);
    cursor: pointer;
    transition: all 0.15s;
  }
  .pm-bookmark-btn:hover {
    background: #F8FAFC;
    color: var(--color-primary);
  }
  .pm-bookmark-btn.bookmarked {
    background: #FEF3C7;
    border-color: #FCD34D;
    color: #B45309;
  }

  .pm-q-text {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--color-primary);
    line-height: 1.6;
    margin-bottom: 28px;
  }

  .pm-choices {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 28px;
  }
  .pm-choice-wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .pm-choice {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    border-radius: 10px;
    border: 1.5px solid var(--color-border);
    background: #ffffff;
    cursor: pointer;
    text-align: left;
    font-size: 0.9375rem;
    font-weight: 500;
    color: var(--color-text);
    transition: border-color 0.15s, background 0.15s, opacity 0.15s;
  }
  .pm-choice.idle:hover {
    border-color: var(--color-secondary);
    background: #F8FAFC;
  }
  .pm-choice.eliminated {
    opacity: 0.45;
    background: #F8FAFC;
  }
  .pm-choice.correct {
    border-color: #16A34A;
    background: #F0FDF4;
    color: #15803D;
    cursor: default;
  }
  .pm-choice.wrong {
    border-color: #DC2626;
    background: #FEF2F2;
    color: #DC2626;
    cursor: default;
  }
  .pm-choice.dimmed {
    opacity: 0.45;
    cursor: default;
  }
  .pm-eliminate-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    border: 1px dashed #CBD5E1;
    background: #F8FAFC;
    color: #94A3B8;
    cursor: pointer;
    transition: all 0.15s;
    flex-shrink: 0;
  }
  .pm-eliminate-btn:hover {
    background: #FEF2F2;
    border-color: #F87171;
    color: #DC2626;
  }
  .pm-eliminate-btn.active {
    background: #FEF2F2;
    border-color: #DC2626;
    border-style: solid;
    color: #DC2626;
  }
  .strikethrough {
    text-decoration: line-through;
    color: #94A3B8;
  }

  .pm-choice-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }
  .pm-choice-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid currentColor;
    display: block;
  }
  .pm-choice-text { flex: 1; line-height: 1.4; }

  .pm-explanation {
    background: #FFFBEB;
    border: 1px solid #FDE68A;
    border-radius: 10px;
    padding: 20px 24px;
    margin-bottom: 24px;
  }
  .pm-exp-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 10px;
  }
  .pm-exp-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8125rem;
    font-weight: 700;
    color: #92400E;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .pm-copy-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: #FEF3C7;
    border: 1px solid #FCD34D;
    border-radius: 6px;
    padding: 3px 10px;
    font-size: 0.75rem;
    font-weight: 600;
    color: #92400E;
    cursor: pointer;
    transition: all 0.15s;
  }
  .pm-copy-btn:hover {
    background: #FDE68A;
  }
  .pm-exp-text {
    font-size: 0.9rem;
    color: #78350F;
    line-height: 1.65;
    margin-bottom: 14px;
  }
  .pm-correct-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #DCFCE7;
    border: 1px solid #86EFAC;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 0.875rem;
    color: #15803D;
  }
  .pm-correct-banner strong { font-weight: 700; }

  .pm-next-row {
    display: flex;
    justify-content: flex-end;
  }
  .pm-next-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 28px;
  }
`

const resultStyles = `
  .pm-result-card {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 20px;
    padding: 56px 40px;
    text-align: center;
    box-shadow: 0 4px 32px rgba(0,0,0,0.07);
    max-width: 480px;
    margin: 48px auto;
  }
  .pm-result-icon {
    width: 80px; height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
  }
  .pm-result-icon.pass { background: #DCFCE7; color: #16A34A; }
  .pm-result-icon.fail { background: #FEF2F2; color: #DC2626; }
  .pm-result-title {
    font-size: 2rem;
    font-weight: 800;
    color: var(--color-primary);
    margin-bottom: 6px;
  }
  .pm-result-sub {
    font-size: 0.9rem;
    color: var(--color-text-muted);
    margin-bottom: 32px;
  }
  .pm-score-circle {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #EFF6FF;
    border: 2px solid #BFDBFE;
    border-radius: 50%;
    width: 140px; height: 140px;
    justify-content: center;
    margin: 0 auto 32px;
  }
  .pm-score-pct {
    font-size: 2.25rem;
    font-weight: 900;
    color: var(--color-secondary);
    line-height: 1;
  }
  .pm-score-label {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    font-weight: 600;
    margin-top: 4px;
  }
  .pm-result-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }
  .pm-result-actions .btn { min-width: 240px; justify-content: center; }
  .pm-retake-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #F59E0B;
    border-color: #D97706;
    color: #ffffff;
  }
  .pm-retake-btn:hover {
    background: #D97706;
  }

  @media (max-width: 640px) {
    .pm-page { padding-top: 16px; padding-bottom: 72px; }
    .pm-header { margin-bottom: 14px; }
    .pm-progress-wrap {
      flex-wrap: wrap;
      padding: 12px 14px;
      gap: 10px;
      margin-bottom: 16px;
    }
    .pm-progress-info { min-width: 0; flex: 1; }
    .pm-progress-bar { order: 3; flex: 1 0 100%; }
    .pm-question-card { padding: 18px 16px; border-radius: 14px; }
    .pm-q-text { font-size: 1rem; margin-bottom: 18px; }
    .pm-choice { padding: 12px 14px; font-size: 0.875rem; gap: 10px; }
    .pm-explanation { padding: 16px; }
    .pm-next-btn { width: 100%; justify-content: center; }
    .pm-result-card { padding: 32px 20px; margin: 20px auto; }
    .pm-result-actions .btn { min-width: 0; width: 100%; }
  }
`
