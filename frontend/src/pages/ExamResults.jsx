import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { examApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import ScoreCircle from '../components/ScoreCircle'
import { Award, RotateCcw, BookOpen, History, CheckCircle2, XCircle, AlertCircle, Sparkles } from '../components/ui/Icons'

function ConfettiCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const colors = ['#2563EB', '#16A34A', '#F59E0B', '#EC4899', '#8B5CF6', '#06B6D4']
    const pieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 3.5 + 2,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 8,
    }))
    let animId
    let frame = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++
      pieces.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vrot
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rot * Math.PI) / 180)
        ctx.fillStyle = p.color
        ctx.globalAlpha = Math.max(0, 1 - frame / 220)
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      })
      if (frame < 220) animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animId)
  }, [])
  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}
    />
  )
}

export default function ExamResults() {
  const { attemptId } = useParams()
  const navigate = useNavigate()
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    examApi.getResults(attemptId)
      .then((res) => {
        if (res.data?.success && res.data.data) {
          setResults(res.data.data)
        } else {
          setError('Failed to retrieve examination results.')
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Error loading examination results.')
      })
      .finally(() => setLoading(false))
  }, [attemptId])

  if (loading) {
    return <div className="container" style={{ padding: '80px 0' }}><LoadingSpinner /></div>
  }

  if (error || !results) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div className="alert alert-error">{error || 'Results not found.'}</div>
        <button className="btn btn-primary" onClick={() => navigate('/reviewers')} style={{ marginTop: '20px' }}>
          Back to Reviewer Selection
        </button>
      </div>
    )
  }

  const {
    reviewer_title,
    level_name,
    subject_name,
    submitted_at,
    total_questions,
    correct_answers,
    incorrect_answers,
    unanswered,
    score_percentage,
    passing_percentage = 80.0,
    reviewer_id,
    level_id,
    subject_id,
  } = results

  const percentage = parseFloat(score_percentage || 0)
  const isPassed = percentage >= parseFloat(passing_percentage)

  const formattedDate = submitted_at
    ? new Date(submitted_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : new Date().toLocaleDateString()

  return (
    <div className="results-page container">
      {isPassed && <ConfettiCanvas />}
      <div className="results-card">
        {/* Top Badges */}
        <div className="results-top-bar">
          <span className="badge badge-default">{reviewer_title}</span>
          <span className="results-subtext">{level_name} • {subject_name}</span>
        </div>

        {/* Hero Score Layout */}
        <div className="score-hero">
          {/* Left Column: Visual Circle */}
          <div className="score-visual-col">
            <ScoreCircle percentage={percentage} size={170} strokeWidth={14} />
            <div className={`status-tag ${isPassed ? 'is-passed' : 'is-review'}`}>
              {isPassed ? 'Passed CSC Standard' : 'Review Recommended'}
            </div>
            <span className="passing-standard-text">Passing threshold: {passing_percentage}%</span>
          </div>

          {/* Right Column: Score Breakdown */}
          <div className="score-details-col">
            <h1 className="score-headline">Examination Result</h1>
            <p className="score-date">Finished on <strong>{formattedDate}</strong></p>

            {/* Metrics Grid */}
            <div className="score-metrics-grid">
              <div className="metric-cell">
                <span className="metric-val">{total_questions}</span>
                <span className="metric-lbl">Total Questions</span>
              </div>
              <div className="metric-cell">
                <span className="metric-val text-success">{correct_answers}</span>
                <span className="metric-lbl">Correct Answers</span>
              </div>
              <div className="metric-cell">
                <span className="metric-val text-danger">{incorrect_answers}</span>
                <span className="metric-lbl">Incorrect</span>
              </div>
              <div className="metric-cell">
                <span className="metric-val text-warning">{unanswered}</span>
                <span className="metric-lbl">Unanswered</span>
              </div>
            </div>

            {/* Feedback Commentary */}
            <div className="score-commentary-box">
              <h4>Performance Evaluation:</h4>
              <p>
                {isPassed
                  ? `Congratulations! You scored ${percentage.toFixed(1)}%, successfully meeting the ${passing_percentage}% CSC threshold. Strengthen your mastery further by reviewing the detailed explanations.`
                  : `You attained a score of ${percentage.toFixed(1)}% (passing target is ${passing_percentage}%). Inspect the answer explanations below to master the concepts you missed.`}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="results-actions-row">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate(`/results/${attemptId}/review`)}
          >
            <span>Review Answers & Explanations →</span>
          </button>



          <button
            className="btn btn-secondary btn-lg"
            onClick={() =>
              navigate(`/exam/instructions?reviewerId=${reviewer_id || 1}&levelId=${level_id || 1}&subjectId=${subject_id || 1}`)
            }
          >
            <span>Retake Exam</span>
          </button>

          <button
            className="btn btn-outline btn-lg"
            onClick={() => navigate('/reviewers')}
          >
            <span>Change Reviewer</span>
          </button>

          <button
            className="btn btn-ghost btn-lg"
            onClick={() => navigate('/history')}
          >
            <span>Past Attempts</span>
          </button>
        </div>
      </div>

      <style>{`
        .results-page {
          padding-top: 40px;
          padding-bottom: 80px;
        }
        .results-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-xl);
          padding: 44px;
          box-shadow: var(--shadow-sm);
          max-width: 940px;
          margin-left: auto;
          margin-right: auto;
        }
        .results-top-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }
        .results-subtext {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-muted);
        }
        .score-hero {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 44px;
          align-items: center;
          margin-bottom: 36px;
        }
        .score-visual-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .status-tag {
          margin-top: 16px;
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: var(--radius-full);
        }
        .status-tag.is-passed {
          background: #ECFDF5;
          color: #065F46;
          border: 1px solid #A7F3D0;
        }
        .status-tag.is-review {
          background: #FFFBEB;
          color: #92400E;
          border: 1px solid #FDE68A;
        }
        .passing-standard-text {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          margin-top: 6px;
        }
        .score-headline {
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-bottom: 4px;
        }
        .score-date {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          margin-bottom: 24px;
        }
        .score-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 24px;
        }
        .metric-cell {
          background: var(--color-background);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: 16px;
          text-align: center;
        }
        .metric-val {
          display: block;
          font-size: 1.625rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1.1;
        }
        .metric-lbl {
          font-size: 0.6875rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--color-text-muted);
          margin-top: 4px;
        }
        .score-commentary-box {
          background: #F8FAFC;
          border-left: 4px solid var(--color-secondary);
          padding: 16px 20px;
          border-radius: var(--radius-sm);
        }
        .score-commentary-box h4 {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 4px;
        }
        .score-commentary-box p {
          font-size: 0.875rem;
          color: var(--color-text-main);
          line-height: 1.55;
        }
        .results-actions-row {
          display: flex;
          align-items: center;
          gap: 12px;
          border-top: 1px solid var(--color-border);
          padding-top: 28px;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .score-hero { grid-template-columns: 1fr; }
          .score-metrics-grid { grid-template-columns: repeat(2, 1fr); }
          .results-actions-row { flex-direction: column; width: 100%; }
          .results-actions-row .btn { width: 100%; }
          .results-card { padding: 24px; }
        }
      `}</style>
    </div>
  )
}
