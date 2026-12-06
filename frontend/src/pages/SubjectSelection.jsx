import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { reviewerApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import { Clock, BookOpen, ChevronRight, ChevronLeft, Sparkles } from '../components/ui/Icons'

// Subject icon/color mapping
const SUBJECT_META = {
  'Verbal': { emoji: '📖', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE', light: '#EDE9FE' },
  'Numerical': { emoji: '🔢', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE', light: '#DBEAFE' },
  'Analytical': { emoji: '🧠', color: '#059669', bg: '#ECFDF5', border: '#A7F3D0', light: '#D1FAE5' },
  'Clerical': { emoji: '📋', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A', light: '#FEF3C7' },
  'General': { emoji: '🏛️', color: '#DC2626', bg: '#FFF5F5', border: '#FECACA', light: '#FEE2E2' },
}

function getSubjectMeta(name) {
  for (const key of Object.keys(SUBJECT_META)) {
    if (name?.includes(key)) return SUBJECT_META[key]
  }
  return { emoji: '📚', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE', light: '#DBEAFE' }
}

export default function SubjectSelection() {
  const { reviewerId, levelId } = useParams()
  const navigate = useNavigate()
  const [reviewer, setReviewer] = useState(null)
  const [level, setLevel] = useState(null)
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      reviewerApi.getById(reviewerId),
      reviewerApi.getSubjects(reviewerId, levelId),
    ])
      .then(([revRes, subjRes]) => {
        if (revRes.data?.success && revRes.data.data) {
          setReviewer(revRes.data.data)
          const lvl = revRes.data.data.levels?.find((l) => String(l.id) === String(levelId))
          setLevel(lvl || revRes.data.data.levels?.[0])
        }
        if (subjRes.data?.success) {
          setSubjects(subjRes.data.data || [])
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [reviewerId, levelId])

  const handleSelectSubject = (subjectId) => {
    navigate(`/exam/instructions?reviewerId=${reviewerId}&levelId=${levelId}&subjectId=${subjectId}`)
  }

  const handlePracticeSubject = (subjectId) => {
    navigate(`/practice?reviewerId=${reviewerId}&levelId=${levelId}&subjectId=${subjectId}`)
  }

  const handleFullMock = () => {
    const firstSubjectId = subjects[0]?.id || 1
    navigate(`/exam/instructions?reviewerId=${reviewerId}&levelId=${levelId}&subjectId=${firstSubjectId}&fullMock=true`)
  }

  const handleAllQuestions = () => {
    navigate(`/all-questions?reviewerId=${reviewerId}&levelId=${levelId}`)
  }

  return (
    <div className="subjects-page container">
      {/* Breadcrumb Navigation */}
      <div className="breadcrumb-nav">
        <Link to="/reviewers" className="breadcrumb-link">Reviewers</Link>
        <span className="breadcrumb-sep">/</span>
        <Link to={`/reviewers/${reviewerId}/levels`} className="breadcrumb-link">{reviewer?.title}</Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{level?.name}</span>
      </div>

      <div className="subjects-header">
        <span className="badge badge-default">Step 3 of 4: Subject Selection</span>
        <h1>Select Subject or Full Mock</h1>
        <p className="subtitle">
          Practice individual subject categories or challenge yourself with a comprehensive all-subject examination.
        </p>
      </div>

      {loading && <LoadingSpinner />}

      {!loading && (
        <>
          {/* Exam Modes Banners */}
          <div className="exam-mode-banners-grid">
            {/* Full Mock Exam Banner */}
            <div className="full-mock-banner">
              <div className="mock-banner-text">
                <span className="mock-tag">
                  <span>Timed Mock Exam</span>
                </span>
                <h2>Comprehensive CSC Mock Exam</h2>
                <p>
                  {Number(reviewerId) === 1
                    ? '40-item timed practice mock covering all subject areas from the Master Edition — with countdown timer, randomized questions, and a diagnostic score report at the end.'
                    : '50-item randomized practice mock covering all subject areas — with countdown timer, randomized questions, and a diagnostic score report at the end.'}
                </p>
              </div>
              <button className="btn btn-primary btn-lg mock-cta" onClick={handleFullMock}>
                <span>Take Full Mock Exam →</span>
              </button>
            </div>

            {/* All Questions Mode Banner */}
            <div className="all-questions-banner">
              <div className="all-banner-text">
                <span className="all-tag">
                  <span>Untimed Practice Mode</span>
                </span>
                <h2>Master All Reviewer Questions</h2>
                <p>
                  {Number(reviewerId) === 1
                    ? 'Practice all 40 verified Master Edition questions at your own pace without time limits. View correct answers and comprehensive explanations immediately!'
                    : Number(reviewerId) === 2
                    ? 'Practice all 180 verified questions at your own pace without time limits. View correct answers and comprehensive explanations immediately!'
                    : 'Practice all verified questions at your own pace without time limits. View the correct answers and comprehensive explanations immediately for each item!'}
                </p>
              </div>
              <button className="btn btn-warning btn-lg all-cta" onClick={handleAllQuestions}>
                <span>All Questions Practice →</span>
              </button>
            </div>
          </div>

          {/* Subjects Grid */}
          <div className="section-title-wrap">
            <h2>Or Choose by Subject Area</h2>
            <p>Select a specific subject area for targeted practice drills.</p>
          </div>

          <div className="subjects-cards-grid">
            {subjects.map((s) => {
              const meta = getSubjectMeta(s.name)
              return (
              <div key={s.id} className="subject-item-card" style={{ '--subj-color': meta.color, '--subj-bg': meta.bg, '--subj-border': meta.border, '--subj-light': meta.light }}>
                {/* Big emoji icon header */}
                <div className="subject-icon-header">
                  <div className="subject-emoji-wrap">
                    <span className="subject-emoji">{meta.emoji}</span>
                  </div>
                  <div className="subject-header-text">
                    <h3 className="subject-heading">{s.name}</h3>
                    <span className="subject-meta-items">CSC High-Yield Topics</span>
                  </div>
                </div>

                <p className="subject-summary">{s.description}</p>

                {/* Topics pills */}
                <div className="topics-chip-flow">
                  {s.topics && s.topics.length > 0 ? (
                    s.topics.map((top) => (
                      <span key={top.id} className="chip">{top.name}</span>
                    ))
                  ) : (
                    <>
                      {s.name.includes('Verbal') && (
                        <>
                          <span className="chip">Word Meaning</span>
                          <span className="chip">Grammar</span>
                          <span className="chip">Paragraph Org</span>
                          <span className="chip">Comprehension</span>
                        </>
                      )}
                      {s.name.includes('Numerical') && (
                        <>
                          <span className="chip">Basic Operations</span>
                          <span className="chip">Number Sequence</span>
                          <span className="chip">Word Problems</span>
                        </>
                      )}
                      {s.name.includes('Analytical') && (
                        <>
                          <span className="chip">Word Analogy</span>
                          <span className="chip">Inductive Reasoning</span>
                          <span className="chip">Logic & Analysis</span>
                        </>
                      )}
                      {s.name.includes('Clerical') && (
                        <>
                          <span className="chip">Alphabetical Filing</span>
                          <span className="chip">Spelling</span>
                          <span className="chip">Clerical Procedures</span>
                        </>
                      )}
                      {s.name.includes('General') && (
                        <>
                          <span className="chip">1987 Constitution</span>
                          <span className="chip">RA 6713 Ethics</span>
                          <span className="chip">Human Rights</span>
                          <span className="chip">Environment</span>
                        </>
                      )}
                    </>
                  )}
                </div>

                <div className="subject-card-bottom">
                  <div className="card-action-buttons">
                    <button
                      className="btn subj-practice-btn action-mode-btn"
                      onClick={() => handlePracticeSubject(s.id)}
                      title="Practice without timer; see answer and explanation right after each choice"
                    >
                      <span>📝 Practice (No Timer)</span>
                    </button>
                    <button
                      className="btn subj-exam-btn action-mode-btn"
                      onClick={() => handleSelectSubject(s.id)}
                      title="30-minute timed exam with score breakdown at the end"
                    >
                      <span>⏱️ Timed Exam (30m)</span>
                    </button>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </>
      )}

      <style>{`
        .subjects-page {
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
          color: var(--color-secondary);
          font-weight: 600;
        }
        .breadcrumb-sep {
          color: var(--color-text-light);
        }
        .breadcrumb-current {
          color: var(--color-text-muted);
        }
        .subjects-header {
          text-align: center;
          max-width: 620px;
          margin: 0 auto 36px;
        }
        .subjects-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-top: 8px;
          margin-bottom: 8px;
        }
        .subtitle {
          color: var(--color-text-muted);
          font-size: 0.9375rem;
        }
        .exam-mode-banners-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }
        .full-mock-banner {
          background: linear-gradient(135deg, #0B1F4D 0%, #162D66 50%, #2563EB 100%);
          border-radius: var(--radius-xl);
          padding: 32px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          box-shadow: var(--shadow-md);
        }
        .all-questions-banner {
          background: linear-gradient(135deg, #7C2D12 0%, #C2410C 50%, #EA580C 100%);
          border-radius: var(--radius-xl);
          padding: 32px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          box-shadow: var(--shadow-md);
        }
        .mock-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(8px);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .all-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.22);
          backdrop-filter: blur(8px);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .full-mock-banner h2, .all-questions-banner h2 {
          font-size: 1.45rem;
          font-weight: 800;
          margin-bottom: 6px;
        }
        .full-mock-banner p, .all-questions-banner p {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.5;
        }
        .mock-cta {
          background-color: #ffffff;
          color: var(--color-primary);
          font-weight: 700;
          align-self: flex-start;
        }
        .mock-cta:hover {
          background-color: #F8FAFC;
        }
        .all-cta {
          background-color: #ffffff;
          color: #9A3412;
          font-weight: 700;
          align-self: flex-start;
          border: none;
        }
        .all-cta:hover {
          background-color: #FFF7ED;
        }
        .section-title-wrap {
          margin-bottom: 24px;
        }
        .section-title-wrap h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-bottom: 4px;
        }
        .section-title-wrap p {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
        .subjects-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
          gap: 24px;
        }
        .subject-item-card {
          background: #ffffff;
          border: 1px solid var(--subj-border, var(--color-border));
          border-radius: 20px;
          padding: 26px;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
          transition: all 0.22s ease;
          display: flex;
          flex-direction: column;
        }
        .subject-item-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.1);
          border-color: var(--subj-color, var(--color-secondary));
        }
        .subject-icon-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 14px;
        }
        .subject-emoji-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: var(--subj-bg, #EFF6FF);
          border: 1.5px solid var(--subj-border, #BFDBFE);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .subject-emoji {
          font-size: 1.6rem;
          line-height: 1;
        }
        .subject-header-text {
          min-width: 0;
        }
        .subject-heading {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--color-primary);
          margin: 0 0 2px;
        }
        .subject-meta-items {
          font-size: 0.75rem;
          color: var(--subj-color, var(--color-secondary));
          font-weight: 700;
        }
        .subj-practice-btn {
          background: var(--subj-bg, #EFF6FF);
          border: 1.5px solid var(--subj-border, #BFDBFE);
          color: var(--subj-color, var(--color-secondary));
          border-radius: 10px;
        }
        .subj-practice-btn:hover {
          background: var(--subj-light, #DBEAFE);
        }
        .subj-exam-btn {
          background: var(--color-primary);
          border: 1.5px solid var(--color-primary);
          color: #ffffff;
          border-radius: 10px;
        }
        .subj-exam-btn:hover {
          opacity: 0.92;
        }
        .subject-summary {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          line-height: 1.5;
          margin-bottom: 18px;
          flex-grow: 1;
        }
        .topics-chip-flow {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 22px;
        }
        .chip {
          background: var(--color-background);
          border: 1px solid var(--color-border);
          color: var(--color-text-main);
          font-size: 0.75rem;
          font-weight: 500;
          padding: 4px 10px;
          border-radius: var(--radius-sm);
        }
        .subject-card-bottom {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px solid var(--color-border);
          padding-top: 16px;
        }
        .card-action-buttons {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .action-mode-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 9px 14px;
        }
        .btn-outline-primary {
          background: #EFF6FF;
          border: 1px solid #BFDBFE;
          color: var(--color-secondary);
        }
        .btn-outline-primary:hover {
          background: #DBEAFE;
          border-color: #93C5FD;
          color: #1D4ED8;
        }
        @media (max-width: 640px) {
          .subjects-page { padding-top: 16px; padding-bottom: 64px; }
          .hero-subject-card { padding: 20px 18px; border-radius: 16px; }
          .hero-subj-title { font-size: 1.45rem; }
          .subject-item-card { padding: 20px 18px; border-radius: 16px; }
          .subjects-cards-grid { gap: 16px; }
        }
      `}</style>
    </div>
  )
}
