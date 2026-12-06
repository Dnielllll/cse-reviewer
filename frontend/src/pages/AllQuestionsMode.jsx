import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { cseStore } from '../services/store'
import { recordStudyActivity } from '../services/streak'
import { getMistakeIds, recordMistake, resolveMistake } from '../services/mistakes'
import CheatSheetModal from '../components/CheatSheetModal'
import QuestionPrompt from '../components/QuestionPrompt'
import { 
  CheckCircle2, XCircle, Lightbulb, ChevronRight, ChevronLeft, 
  BookOpen, Award, Sparkles, Bookmark, Copy, Edit3, RotateCcw, EyeOff 
} from '../components/ui/Icons'

export default function AllQuestionsMode() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const reviewerId = searchParams.get('reviewerId') || '1'
  const levelId    = searchParams.get('levelId')    || '1'

  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})     // { [questionIndex]: choiceId }
  const [revealed, setRevealed] = useState({})   // { [questionIndex]: true }
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [loading, setLoading] = useState(true)

  // Interactive study tools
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
  const [filterBookmarkedOnly, setFilterBookmarkedOnly] = useState(() => searchParams.get('bookmarks') === 'true')
  const [showAllNavigator, setShowAllNavigator] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mistakeIds, setMistakeIds] = useState(() => getMistakeIds())
  const [filterMistakesOnly, setFilterMistakesOnly] = useState(false)
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false)

  useEffect(() => {
    if (searchParams.get('bookmarks') === 'true') {
      setFilterBookmarkedOnly(true)
    }
  }, [searchParams])

  useEffect(() => {
    cseStore.init()
    const qs = cseStore.getAllQuestionsByLevel(levelId)
    setQuestions(qs)
    setLoading(false)
  }, [levelId])

  const totalQuestions = questions.filter((q) => {
    if (filterBookmarkedOnly && !bookmarkedIds.includes(q.id)) return false
    if (filterMistakesOnly && !mistakeIds.includes(q.id)) return false
    if (searchQuery.trim()) {
      const kw = searchQuery.trim().toLowerCase()
      const inQ = q.question_text?.toLowerCase().includes(kw)
      const inExp = q.explanation?.toLowerCase().includes(kw)
      if (!inQ && !inExp) return false
    }
    return true
  })

  const totalQ = totalQuestions.length
  const question = totalQuestions[current] || totalQuestions[0]
  const answered = Object.keys(revealed).length
  const progress = totalQ > 0 ? Math.round((answered / totalQ) * 100) : 0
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
    e.stopPropagation()
    if (revealed[current]) return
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
    if (revealed[current]) return
    recordStudyActivity()
    setAnswers((prev) => ({ ...prev, [current]: choiceId }))
    setRevealed((prev) => ({ ...prev, [current]: true }))

    const correctChoice = question.choices.find((c) => c.is_correct === 1)
    if (correctChoice && choiceId === correctChoice.id) {
      setScore((s) => s + 1)
      setMistakeIds(resolveMistake(question.id))
    } else if (question?.id) {
      setMistakeIds(recordMistake(question.id))
    }
  }

  function handleNext() {
    if (current + 1 >= totalQ) {
      setFinished(true)
    } else {
      setCurrent((c) => c + 1)
      setEliminatedChoices({})
    }
  }

  function handlePrev() {
    if (current > 0) {
      setCurrent((c) => c - 1)
      setEliminatedChoices({})
    }
  }

  function handleJumpTo(idx) {
    setCurrent(idx)
    setEliminatedChoices({})
  }

  function handleFinish() {
    setFinished(true)
  }

  function handleRestart() {
    setCurrent(0)
    setAnswers({})
    setRevealed({})
    setScore(0)
    setFinished(false)
    setEliminatedChoices({})
    setFilterBookmarkedOnly(false)
    setQuestions(cseStore.getAllQuestionsByLevel(levelId))
  }

  function handleRetakeMissed() {
    const missedList = questions.filter((q, idx) => {
      const ansId = answers[idx]
      const correctChoice = q.choices.find((c) => c.is_correct === 1)
      return ansId && correctChoice && ansId !== correctChoice.id
    })
    if (missedList.length === 0) return
    setQuestions(missedList)
    setCurrent(0)
    setAnswers({})
    setRevealed({})
    setScore(0)
    setFinished(false)
    setEliminatedChoices({})
    setFilterBookmarkedOnly(false)
  }

  if (loading) {
    return (
      <div className="aqm-center">
        <div className="aqm-spinner" />
        <p>Loading questions…</p>
      </div>
    )
  }

  if (totalQ === 0) {
    return (
      <div className="aqm-page" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 20px' }}>
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '40px 32px',
          maxWidth: '460px',
          width: '100%',
          textAlign: 'center',
          border: '1px solid #E2E8F0',
          boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
        }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: '#FEF3C7',
            color: '#D97706',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}>
            <Bookmark width="26" height="26" />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', margin: '0 0 8px' }}>
            {filterBookmarkedOnly ? 'No Bookmarked Questions Yet' : 'No Questions Found'}
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#64748B', margin: '0 0 24px', lineHeight: 1.5 }}>
            {filterBookmarkedOnly
              ? 'Tap the bookmark icon on any question while reviewing to save it here for quick access.'
              : 'No questions were found for this examination level.'}
          </p>
          {filterBookmarkedOnly ? (
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setFilterBookmarkedOnly(false)}>
              Show All Questions
            </button>
          ) : (
            <Link to={`/reviewers/${reviewerId}/levels/${levelId}/subjects`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
              Back to Subjects
            </Link>
          )}
        </div>
      </div>
    )
  }

  /* ───── FINISHED SCREEN ───── */
  if (finished) {
    const pct = totalQ > 0 ? Math.round((score / totalQ) * 100) : 0
    const passed = pct >= 80
    const skipped = totalQ - answered
    const wrongCount = answered - score

    return (
      <div className="aqm-page container">
        <div className="aqm-result-card">
          <div className={`aqm-result-icon ${passed ? 'pass' : 'fail'}`}>
            <Award width="52" height="52" />
          </div>
          <h1 className="aqm-result-title">{passed ? 'Excellent!' : 'Keep Going!'}</h1>
          <p className="aqm-result-sub">All Questions Review — Complete</p>

          <div className="aqm-score-row">
            <div className="aqm-stat">
              <span className="aqm-stat-val" style={{ color: '#2563EB' }}>{pct}%</span>
              <span className="aqm-stat-lbl">Score</span>
            </div>
            <div className="aqm-stat">
              <span className="aqm-stat-val" style={{ color: '#16A34A' }}>{score}</span>
              <span className="aqm-stat-lbl">Correct</span>
            </div>
            <div className="aqm-stat">
              <span className="aqm-stat-val" style={{ color: '#DC2626' }}>{wrongCount}</span>
              <span className="aqm-stat-lbl">Wrong</span>
            </div>
            <div className="aqm-stat">
              <span className="aqm-stat-val" style={{ color: '#94A3B8' }}>{skipped}</span>
              <span className="aqm-stat-lbl">Skipped</span>
            </div>
          </div>

          <div className="aqm-result-actions">
            {wrongCount > 0 && (
              <button className="btn btn-warning aqm-retake-btn" onClick={handleRetakeMissed}>
                <RotateCcw width="16" height="16" />
                <span>Retake Missed Questions ({wrongCount})</span>
              </button>
            )}
            <button className="btn btn-primary" onClick={handleRestart}>
              Start Over All
            </button>
            <Link
              to={`/reviewers/${reviewerId}/levels/${levelId}/subjects`}
              className="btn btn-secondary"
            >
              Back to Subjects
            </Link>
          </div>
        </div>
        <style>{allStyles}</style>
      </div>
    )
  }

  /* ───── QUESTION SCREEN ───── */
  const isRevealed    = !!revealed[current]
  const selectedId    = answers[current] || null
  const correctChoice = question?.choices?.find((c) => c.is_correct === 1)

  return (
    <div className="aqm-page container">
      {/* Top bar */}
      <div className="aqm-topbar">
        <Link
          to={`/reviewers/${reviewerId}/levels/${levelId}/subjects`}
          className="aqm-back-link"
        >
          <ChevronLeft width="16" height="16" />
          <span>Back</span>
        </Link>
        <div className="aqm-header-tools">
          <button 
            type="button" 
            className={`aqm-tool-btn ${scratchpadOpen ? 'active' : ''}`}
            onClick={() => setScratchpadOpen(!scratchpadOpen)}
            title="Open Scratchpad / Notes"
          >
            <Edit3 width="15" height="15" />
            <span>Scratchpad</span>
          </button>

          <button 
            type="button" 
            className={`aqm-tool-btn ${filterBookmarkedOnly ? 'active' : ''}`}
            onClick={() => {
              setFilterBookmarkedOnly(!filterBookmarkedOnly)
              setFilterMistakesOnly(false)
              setCurrent(0)
            }}
            title="Filter Bookmarked Questions Only"
          >
            <Bookmark width="14" height="14" fill={filterBookmarkedOnly ? "currentColor" : "none"} />
            <span>Bookmarks ({bookmarkedIds.length})</span>
          </button>

          <button 
            type="button" 
            className={`aqm-tool-btn ${filterMistakesOnly ? 'active' : ''}`}
            onClick={() => {
              setFilterMistakesOnly(!filterMistakesOnly)
              setFilterBookmarkedOnly(false)
              setCurrent(0)
            }}
            title="Review Questions You Answered Wrongly"
          >
            <span>🔁 Mistakes ({mistakeIds.length})</span>
          </button>

          <button 
            type="button" 
            className="aqm-tool-btn"
            onClick={() => setCheatSheetOpen(true)}
            title="Open CSE Quick-Reference Cheat Sheet"
          >
            <span>📚 Cheat Sheet</span>
          </button>

          <div className="aqm-mode-badge">
            <Sparkles width="13" height="13" />
            <span>All Questions</span>
          </div>
        </div>

        <button className="btn btn-secondary aqm-finish-btn" onClick={handleFinish}>
          Finish &amp; Score
        </button>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setCurrent(0)
          }}
          placeholder="Search questions by keyword or topic (e.g., RA 6713, percentage, synonym)..."
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '12px',
            border: '1px solid #E2E8F0',
            background: '#FFFFFF',
            fontSize: '0.875rem',
            color: '#0F172A',
            outline: 'none',
            boxShadow: '0 1px 4px rgba(15, 23, 42, 0.04)',
          }}
        />
      </div>

      {/* Progress */}
      <div className="aqm-progress-wrap">
        <div className="aqm-progress-info">
          <span className="aqm-prog-label">{answered} of {totalQ} answered</span>
          <span className="aqm-score-live">Score: {score} / {answered}</span>
        </div>
        <div className="aqm-progress-bar">
          <div className="aqm-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="aqm-qcount-row">
          <span className="aqm-qcurrent">Question {current + 1} of {totalQ}</span>
        </div>
      </div>

      {/* Scratchpad Card */}
      {scratchpadOpen && (
        <div className="aqm-scratchpad-card">
          <div className="aqm-scratchpad-head">
            <div className="aqm-scratchpad-title">
              <Edit3 width="15" height="15" />
              <span>Study Scratchpad & Notes</span>
            </div>
            <button 
              type="button" 
              className="aqm-scratchpad-close"
              onClick={() => setScratchpadOpen(false)}
            >
              &times;
            </button>
          </div>
          <textarea
            className="aqm-scratchpad-input"
            placeholder="Type your calculations, formulas, or notes here... (auto-saved)"
            value={scratchpadText}
            onChange={handleScratchpadChange}
            rows="4"
          />
        </div>
      )}

      {/* Question Card */}
      <div className="aqm-question-card">
        <div className="aqm-q-top-row">
          <div className="aqm-q-num">
            Question {current + 1}
            {isRevealed && (
              selectedId === correctChoice?.id
                ? <span className="aqm-status-pill correct">Correct</span>
                : <span className="aqm-status-pill wrong">Incorrect</span>
            )}
          </div>

          <button 
            type="button" 
            className={`aqm-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
            onClick={toggleBookmark}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark this question"}
          >
            <Bookmark width="16" height="16" fill={isBookmarked ? "currentColor" : "none"} />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
        </div>

        <QuestionPrompt text={question.question_text} className="aqm-q-text" as="p" />

        {/* Choices */}
        <div className="aqm-choices">
          {question.choices.map((choice) => {
            const isSelected = selectedId === choice.id
            const isCorrect  = choice.is_correct === 1
            const isEliminated = !!eliminatedChoices[choice.id]
            let chipClass = 'aqm-choice'
            if (isRevealed) {
              if (isCorrect)        chipClass += ' correct'
              else if (isSelected)  chipClass += ' wrong'
              else                  chipClass += ' dimmed'
            } else {
              chipClass += ' idle'
              if (isEliminated) chipClass += ' eliminated'
            }

            return (
              <div key={choice.id} className="aqm-choice-wrapper">
                <button
                  type="button"
                  className={chipClass}
                  onClick={() => handleSelectChoice(choice.id)}
                  disabled={isRevealed}
                >
                  <span className="aqm-choice-indicator">
                    {isRevealed && isCorrect  && <CheckCircle2 width="18" height="18" />}
                    {isRevealed && !isCorrect && isSelected && <XCircle width="18" height="18" />}
                    {(!isRevealed || (!isCorrect && !isSelected)) && (
                      <span className="aqm-choice-dot" />
                    )}
                  </span>
                  <span className={`aqm-choice-text ${isEliminated && !isRevealed ? 'strikethrough' : ''}`}>
                    {choice.choice_text}
                  </span>
                </button>

                {!isRevealed && (
                  <button
                    type="button"
                    className={`aqm-eliminate-btn ${isEliminated ? 'active' : ''}`}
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

        {/* Explanation */}
        {isRevealed && (
          <div className="aqm-explanation">
            <div className="aqm-exp-top-bar">
              <div className="aqm-exp-header">
                <Lightbulb width="16" height="16" />
                <span>Explanation</span>
              </div>
              <button 
                type="button" 
                className="aqm-copy-btn"
                onClick={handleCopyExplanation}
                title="Copy explanation"
              >
                <Copy width="14" height="14" />
                <span>{copyFeedback ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <p className="aqm-exp-text">
              {question.explanation}
            </p>
            <div className="aqm-correct-banner">
              <CheckCircle2 width="15" height="15" />
              <span>Correct Answer: <strong>{correctChoice?.choice_text}</strong></span>
            </div>
          </div>
        )}

        {/* Skip notice (not answered yet, only show after some time) */}
        {!isRevealed && (
          <p className="aqm-skip-hint">Select an answer above to reveal the explanation.</p>
        )}
      </div>

      {/* Nav Row */}
      <div className="aqm-nav-row">
        <button
          className="btn btn-secondary aqm-nav-btn"
          onClick={handlePrev}
          disabled={current === 0}
        >
          <span>← Previous</span>
        </button>

        <button
          className="btn btn-primary aqm-nav-btn"
          onClick={handleNext}
        >
          <span>{current + 1 >= totalQ ? 'Finish' : 'Next →'}</span>
        </button>
      </div>

      {/* Quick Jump Palette */}
      <div className="aqm-palette-card">
        <div className="aqm-palette-title">Question Navigator</div>
        <div className="aqm-palette">
          {(showAllNavigator ? totalQuestions : totalQuestions.slice(0, 100)).map((q, idx) => {
            const isCur = idx === current
            const isAns = !!revealed[idx]
            const isCor = answers[idx] && q.choices.find((c) => c.is_correct === 1)?.id === answers[idx]

            let cls = 'aqm-pal-btn'
            if (isCur) cls += ' active'
            else if (isAns) cls += isCor ? ' correct' : ' wrong'

            return (
              <button
                key={q.id || idx}
                className={cls}
                onClick={() => handleJumpTo(idx)}
                title={`Question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            )
          })}
          {totalQ > 100 && (
            <button
              type="button"
              className="aqm-pal-more"
              onClick={() => setShowAllNavigator((v) => !v)}
              style={{
                background: '#EFF6FF',
                border: '1px solid #BFDBFE',
                color: '#2563EB',
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {showAllNavigator ? 'Show less' : `+${totalQ - 100} more (Show all)`}
            </button>
          )}
        </div>
      </div>

      <CheatSheetModal open={cheatSheetOpen} onClose={() => setCheatSheetOpen(false)} />
      <style>{allStyles}</style>
    </div>
  )
}

const allStyles = `
  .aqm-page {
    padding-top: 28px;
    padding-bottom: 80px;
    max-width: 800px;
  }
  .aqm-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 50vh;
    gap: 20px;
  }
  .aqm-spinner {
    width: 40px; height: 40px;
    border: 3px solid #E2E8F0;
    border-top-color: #F97316;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Top bar */
  .aqm-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 12px;
  }
  .aqm-header-tools {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
  .aqm-back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-muted);
    transition: color 0.15s;
  }
  .aqm-back-link:hover { color: var(--color-primary); }
  .aqm-mode-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #FFF7ED;
    border: 1px solid #FFEDD5;
    color: #C2410C;
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 0.8125rem;
    font-weight: 700;
  }
  .aqm-tool-btn {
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
  .aqm-tool-btn:hover {
    background: #F1F5F9;
    border-color: #CBD5E1;
  }
  .aqm-tool-btn.active {
    background: #FEF3C7;
    border-color: #FCD34D;
    color: #92400E;
  }
  .aqm-finish-btn {
    font-size: 0.8125rem;
    padding: 7px 16px;
  }

  /* Scratchpad Card */
  .aqm-scratchpad-card {
    background: #FFFBEB;
    border: 1px solid #FDE68A;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 20px;
    box-shadow: 0 4px 16px rgba(245, 158, 11, 0.08);
  }
  .aqm-scratchpad-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .aqm-scratchpad-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8125rem;
    font-weight: 700;
    color: #92400E;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .aqm-scratchpad-close {
    background: transparent;
    border: none;
    font-size: 1.25rem;
    color: #92400E;
    cursor: pointer;
    line-height: 1;
  }
  .aqm-scratchpad-input {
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
  .aqm-scratchpad-input:focus {
    border-color: #F59E0B;
    box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
  }

  /* Progress wrap */
  .aqm-progress-wrap {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    padding: 16px 20px;
    margin-bottom: 20px;
  }
  .aqm-progress-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .aqm-prog-label {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--color-text-muted);
  }
  .aqm-score-live {
    font-size: 0.8125rem;
    font-weight: 700;
    color: #16A34A;
  }
  .aqm-progress-bar {
    height: 8px;
    background: var(--color-border);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 8px;
  }
  .aqm-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #F97316, #EA580C);
    border-radius: 4px;
    transition: width 0.3s ease;
  }
  .aqm-qcount-row {
    display: flex;
    justify-content: flex-end;
  }
  .aqm-qcurrent {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Question Card */
  .aqm-question-card {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 16px;
    padding: 32px 36px;
    box-shadow: 0 2px 16px rgba(0,0,0,0.05);
    margin-bottom: 20px;
  }
  .aqm-q-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .aqm-q-num {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #EF4444;
  }
  .aqm-bookmark-btn {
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
  .aqm-bookmark-btn:hover {
    background: #F8FAFC;
    color: var(--color-primary);
  }
  .aqm-bookmark-btn.bookmarked {
    background: #FEF3C7;
    border-color: #FCD34D;
    color: #B45309;
  }

  .aqm-status-pill {
    font-size: 0.6875rem;
    padding: 2px 8px;
    border-radius: 12px;
    font-weight: 700;
    text-transform: uppercase;
  }
  .aqm-status-pill.correct { background: #DCFCE7; color: #15803D; }
  .aqm-status-pill.wrong   { background: #FEF2F2; color: #DC2626; }

  .aqm-q-text {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--color-primary);
    line-height: 1.6;
    margin-bottom: 28px;
  }

  /* Choices */
  .aqm-choices {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 24px;
  }
  .aqm-choice-wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .aqm-choice {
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
    transition: all 0.15s;
  }
  .aqm-choice.idle:hover {
    border-color: #F97316;
    background: #FFF7ED;
  }
  .aqm-choice.eliminated {
    opacity: 0.45;
    background: #F8FAFC;
  }
  .aqm-choice.correct {
    border-color: #16A34A;
    background: #F0FDF4;
    color: #15803D;
    cursor: default;
  }
  .aqm-choice.wrong {
    border-color: #DC2626;
    background: #FEF2F2;
    color: #DC2626;
    cursor: default;
  }
  .aqm-choice.dimmed {
    opacity: 0.45;
    cursor: default;
  }
  .aqm-eliminate-btn {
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
  .aqm-eliminate-btn:hover {
    background: #FEF2F2;
    border-color: #F87171;
    color: #DC2626;
  }
  .aqm-eliminate-btn.active {
    background: #FEF2F2;
    border-color: #DC2626;
    border-style: solid;
    color: #DC2626;
  }
  .strikethrough {
    text-decoration: line-through;
    color: #94A3B8;
  }

  .aqm-choice-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }
  .aqm-choice-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid currentColor;
    display: block;
  }
  .aqm-choice-text { flex: 1; line-height: 1.4; }

  /* Explanation */
  .aqm-explanation {
    background: #FFFBEB;
    border: 1px solid #FDE68A;
    border-radius: 10px;
    padding: 20px 24px;
    margin-top: 8px;
  }
  .aqm-exp-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 10px;
  }
  .aqm-exp-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8125rem;
    font-weight: 700;
    color: #92400E;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .aqm-copy-btn {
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
  .aqm-copy-btn:hover {
    background: #FDE68A;
  }
  .aqm-exp-text {
    font-size: 0.9rem;
    color: #78350F;
    line-height: 1.65;
    margin-bottom: 14px;
  }
  .aqm-correct-banner {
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
  .aqm-correct-banner strong { font-weight: 700; }
  .aqm-skip-hint {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
    font-style: italic;
    text-align: center;
    margin-top: 8px;
  }

  /* Nav Row */
  .aqm-nav-row {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 24px;
  }
  .aqm-nav-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 24px;
  }

  /* Palette */
  .aqm-palette-card {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 14px;
    padding: 20px 24px;
    box-shadow: 0 1px 8px rgba(0,0,0,0.04);
  }
  .aqm-palette-title {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--color-text-muted);
    margin-bottom: 12px;
  }
  .aqm-palette {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .aqm-pal-btn {
    width: 34px; height: 34px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    background: #ffffff;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text-main);
    cursor: pointer;
    transition: all 0.15s;
    font-family: inherit;
  }
  .aqm-pal-btn:hover { border-color: #F97316; color: #C2410C; background: #FFF7ED; }
  .aqm-pal-btn.active { background: var(--color-primary); color: #fff; border-color: var(--color-primary); }
  .aqm-pal-btn.correct { background: #DCFCE7; color: #16A34A; border-color: #86EFAC; }
  .aqm-pal-btn.wrong   { background: #FEF2F2; color: #DC2626; border-color: #FECACA; }
  .aqm-pal-more {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    font-weight: 600;
    align-self: center;
    padding: 0 4px;
  }

  /* Result */
  .aqm-result-card {
    background: #ffffff;
    border: 1px solid var(--color-border);
    border-radius: 20px;
    padding: 56px 40px;
    text-align: center;
    box-shadow: 0 4px 32px rgba(0,0,0,0.07);
    max-width: 540px;
    margin: 48px auto;
  }
  .aqm-result-icon {
    width: 88px; height: 88px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
  }
  .aqm-result-icon.pass { background: #DCFCE7; color: #16A34A; }
  .aqm-result-icon.fail { background: #FEF2F2; color: #DC2626; }
  .aqm-result-title {
    font-size: 2.25rem;
    font-weight: 800;
    color: var(--color-primary);
    margin-bottom: 6px;
  }
  .aqm-result-sub {
    font-size: 0.9rem;
    color: var(--color-text-muted);
    margin-bottom: 32px;
  }
  .aqm-score-row {
    display: flex;
    justify-content: center;
    gap: 32px;
    margin-bottom: 36px;
    flex-wrap: wrap;
  }
  .aqm-stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .aqm-stat-val {
    font-size: 2rem;
    font-weight: 900;
    line-height: 1;
  }
  .aqm-stat-lbl {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .aqm-result-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }
  .aqm-result-actions .btn { min-width: 240px; justify-content: center; }
  .aqm-retake-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #F59E0B;
    border-color: #D97706;
    color: #ffffff;
  }
  .aqm-retake-btn:hover {
    background: #D97706;
  }

  @media (max-width: 640px) {
    .aqm-page { padding-top: 16px; padding-bottom: 72px; }
    .aqm-topbar { margin-bottom: 14px; gap: 10px; }
    .aqm-progress-wrap { padding: 12px 14px; margin-bottom: 14px; }
    .aqm-question-card { padding: 18px 16px; border-radius: 14px; margin-bottom: 14px; }
    .aqm-q-text { font-size: 1rem; margin-bottom: 18px; }
    .aqm-choice { padding: 12px 14px; font-size: 0.875rem; gap: 10px; }
    .aqm-explanation { padding: 16px; }
    .aqm-nav-row { gap: 10px; margin-bottom: 16px; }
    .aqm-nav-btn { flex: 1; justify-content: center; padding: 11px 12px; font-size: 0.875rem; }
    .aqm-palette-card { padding: 16px; }
    .aqm-result-card { padding: 32px 20px; margin: 20px auto; }
    .aqm-result-actions .btn { min-width: 0; width: 100%; }
  }
`
