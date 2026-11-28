import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { reviewerApi, examApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import { Clock, Award, BookOpen, ChevronRight, ChevronLeft, CheckCircle2 } from '../components/ui/Icons'

export default function ExamInstructions() {
  const [searchParams] = useSearchParams()
  const reviewerId = searchParams.get('reviewerId') || '1'
  const levelId = searchParams.get('levelId') || '1'
  const subjectId = searchParams.get('subjectId')
  const isFullMock = searchParams.get('fullMock') === 'true'

  const navigate = useNavigate()
  const [reviewer, setReviewer] = useState(null)
  const [level, setLevel] = useState(null)
  const [subject, setSubject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [starting, setStarting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([
      reviewerApi.getById(reviewerId),
      reviewerApi.getSubjects(reviewerId, levelId),
    ])
      .then(([revRes, subjRes]) => {
        if (revRes.data?.success) {
          setReviewer(revRes.data.data)
          const lvl = revRes.data.data.levels?.find((l) => String(l.id) === String(levelId))
          setLevel(lvl || revRes.data.data.levels?.[0])
        }
        if (subjRes.data?.success) {
          const s = subjRes.data.data?.find((item) => String(item.id) === String(subjectId))
          setSubject(s || subjRes.data.data[0])
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load examination parameters.')
      })
      .finally(() => setLoading(false))
  }, [reviewerId, levelId, subjectId])

  const handleStartExam = async () => {
    if (starting) return
    setStarting(true)
    setError(null)
    try {
      const res = await examApi.startExam({
        reviewerId: parseInt(reviewerId, 10),
        levelId: parseInt(levelId, 10),
        subjectId: isFullMock ? null : (subjectId ? parseInt(subjectId, 10) : null),
        isFullMock,
      })

      const attemptId = res.data?.data?.attemptId || res.data?.data?.attempt_id
      if (attemptId) {
        navigate(`/exam/${attemptId}`)
      } else {
        setError('Failed to initialize examination session.')
        setStarting(false)
      }
    } catch (err) {
      console.error(err)
      setError('Error creating examination attempt.')
      setStarting(false)
    }
  }

  if (loading) {
    return <div className="container" style={{ padding: '80px 0' }}><LoadingSpinner /></div>
  }

  const questionCount = isFullMock
    ? (Number(reviewerId) === 1 ? 40 : 50)
    : (subject?.total_questions || 20)
  const timeLimit = isFullMock
    ? (Number(reviewerId) === 1 ? 40 : 50)
    : (subject?.time_limit_minutes || 30)

  return (
    <div className="instructions-page container">
      {/* Breadcrumb Navigation */}
      <div className="breadcrumb-nav">
        <Link to="/reviewers" className="breadcrumb-link">Reviewers</Link>
        <span className="breadcrumb-sep">/</span>
        <Link to={`/reviewers/${reviewerId}/levels`} className="breadcrumb-link">{reviewer?.title}</Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">Exam Instructions</span>
      </div>

      <div className="instructions-card">
        <div className="instructions-header">
          <span className="badge badge-default">Step 4 of 4: Final Briefing</span>
          <h1>Ready to Begin Examination</h1>
          <p className="subtitle">
            Confirm your test parameters and review examination guidelines before starting.
          </p>
        </div>

        {/* Parameters Grid */}
        <div className="parameters-grid">
          <div className="param-card">
            <span className="param-label">Reviewer Edition</span>
            <span className="param-value">{reviewer?.title}</span>
          </div>
          <div className="param-card">
            <span className="param-label">Examination Level</span>
            <span className="param-value">{level?.name}</span>
          </div>
          <div className="param-card">
            <span className="param-label">Subject Scope</span>
            <span className="param-value highlight">{isFullMock ? 'Comprehensive Mock (All Subjects)' : subject?.name}</span>
          </div>
          <div className="param-card">
            <span className="param-label">Question Count</span>
            <span className="param-value highlight">{questionCount} Multiple-Choice Items</span>
          </div>
          <div className="param-card">
            <span className="param-label">Time Limit</span>
            <span className="param-value highlight">{timeLimit} Minutes</span>
          </div>
          <div className="param-card">
            <span className="param-label">Passing Benchmark</span>
            <span className="param-value">80.00% (CSC Standard)</span>
          </div>
        </div>

        {/* Guidelines */}
        <div className="guidelines-block">
          <h3>Official Examination Instructions</h3>
          <ul className="guidelines-list">
            <li>
              <CheckCircle2 width="16" height="16" className="guideline-icon" />
              <span><strong>One Question per Screen:</strong> Review questions sequentially. Select one of the four options (A, B, C, D).</span>
            </li>
            <li>
              <CheckCircle2 width="16" height="16" className="guideline-icon" />
              <span><strong>Free Question Palette Navigation:</strong> Jump between questions at any time using the sidebar palette. Answered questions will be marked in green.</span>
            </li>
            <li>
              <CheckCircle2 width="16" height="16" className="guideline-icon" />
              <span><strong>Countdown Timer:</strong> The countdown timer will only start once you click the button below. The exam automatically submits when time reaches 0:00.</span>
            </li>
            <li>
              <CheckCircle2 width="16" height="16" className="guideline-icon" />
              <span><strong>Explanations & Rationales:</strong> All answer keys and step-by-step solutions will be revealed immediately on the Results Page after final submission.</span>
            </li>
          </ul>
        </div>

        {error && (
          <div className="alert alert-error" style={{ marginBottom: '24px' }}>
            <span>{error}</span>
          </div>
        )}

        <div className="instructions-footer">
          <Link
            to={`/reviewers/${reviewerId}/levels/${levelId}/subjects`}
            className="btn btn-outline btn-lg"
          >
            <span>← Back to Subjects</span>
          </Link>
          <button
            className="btn btn-primary btn-lg start-btn"
            onClick={handleStartExam}
            disabled={starting}
          >
            <span>{starting ? 'Preparing Exam...' : 'Start Examination →'}</span>
          </button>
        </div>
      </div>

      <style>{`
        .instructions-page {
          padding-top: 32px;
          padding-bottom: 80px;
        }
        .breadcrumb-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8125rem;
          color: var(--color-text-muted);
          margin-bottom: 24px;
        }
        .breadcrumb-link {
          color: var(--color-secondary);
          font-weight: 600;
        }
        .breadcrumb-sep {
          color: var(--color-text-light);
        }
        .breadcrumb-current {
          color: var(--color-text-main);
          font-weight: 600;
        }
        .instructions-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-xl);
          padding: 44px;
          box-shadow: var(--shadow-sm);
          max-width: 860px;
          margin-left: auto;
          margin-right: auto;
        }
        .instructions-header {
          text-align: center;
          margin-bottom: 36px;
        }
        .instructions-header h1 {
          font-size: 2.15rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-top: 10px;
          margin-bottom: 8px;
        }
        .subtitle {
          color: var(--color-text-muted);
          font-size: 0.9375rem;
        }
        .parameters-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          background: var(--color-background);
          padding: 24px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          margin-bottom: 32px;
        }
        .param-card {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .param-label {
          font-size: 0.6875rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-text-muted);
          letter-spacing: 0.05em;
        }
        .param-value {
          font-size: 0.9375rem;
          font-weight: 700;
          color: var(--color-primary);
        }
        .param-value.highlight {
          color: var(--color-secondary);
        }
        .guidelines-block {
          margin-bottom: 36px;
        }
        .guidelines-block h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 16px;
        }
        .guidelines-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .guidelines-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 0.875rem;
          color: var(--color-text-main);
          line-height: 1.6;
        }
        .guideline-icon {
          color: var(--color-secondary);
          flex-shrink: 0;
          margin-top: 4px;
        }
        .instructions-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--color-border);
          padding-top: 28px;
          gap: 16px;
          flex-wrap: wrap;
        }
        .start-btn {
          padding-left: 32px;
          padding-right: 32px;
        }
        @media (max-width: 650px) {
          .parameters-grid { grid-template-columns: 1fr; }
          .instructions-card { padding: 24px; }
        }
      `}</style>
    </div>
  )
}
