import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { reviewerApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import { ChevronRight, Award, CheckCircle2, ChevronLeft } from '../components/ui/Icons'

export default function LevelSelection() {
  const { reviewerId } = useParams()
  const navigate = useNavigate()
  const [reviewer, setReviewer] = useState(null)
  const [levels, setLevels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    reviewerApi.getById(reviewerId)
      .then((res) => {
        if (res.data?.success && res.data.data) {
          setReviewer(res.data.data)
          setLevels(res.data.data.levels || [])
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [reviewerId])

  return (
    <div className="levels-page container">
      {/* Navigation Breadcrumb */}
      <div className="breadcrumb-nav">
        <Link to="/reviewers" className="breadcrumb-link">
          <ChevronLeft width="16" height="16" />
          <span>Change Reviewer Edition</span>
        </Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{reviewer?.title || 'Reviewer Edition'}</span>
      </div>

      <div className="levels-header">
        <span className="badge badge-default">Step 2 of 4: Eligibility Level</span>
        <h1>Choose Examination Level</h1>
        <p className="subtitle">
          {Number(reviewerId) === 1
            ? 'Select Professional Level to access the 40-item Master Edition examination drills and comprehensive mock test.'
            : 'Select between the Professional Level (2nd-level eligibility) and Sub-Professional Level (1st-level eligibility).'}
        </p>
      </div>

      {loading && <LoadingSpinner />}

      {!loading && (
        <div className="levels-grid">
          {levels.map((lvl) => {
            const isPro = !lvl.name.toLowerCase().includes('sub')
            return (
              <div key={lvl.id} className="level-card">
                <div className="card-top">
                  <span className={`eligibility-badge ${isPro ? 'badge-pro' : 'badge-sub'}`}>
                    {isPro ? '2nd Level Eligibility' : '1st Level Eligibility'}
                  </span>
                </div>

                <h2 className="level-title">{lvl.name}</h2>
                <p className="level-description">{lvl.description}</p>

                <div className="coverage-panel">
                  <h4>Examined Subject Coverage:</h4>
                  <ul className="coverage-list">
                    <li>
                      <span className="bullet-point">•</span>
                      <span><strong>Verbal Ability:</strong> Word Meaning, Grammar, Paragraph Org, Reading</span>
                    </li>
                    <li>
                      <span className="bullet-point">•</span>
                      <span><strong>Numerical Ability:</strong> Operations, Number Sequence, Word Problems</span>
                    </li>
                    {isPro ? (
                      <li>
                        <span className="bullet-point">•</span>
                        <span><strong>Analytical Ability:</strong> Analogy, Symbolic Logic, Abstract Reasoning</span>
                      </li>
                    ) : (
                      <li>
                        <span className="bullet-point">•</span>
                        <span><strong>Clerical Ability:</strong> Alphabetical Filing, Spelling, Procedures</span>
                      </li>
                    )}
                    <li>
                      <span className="bullet-point">•</span>
                      <span><strong>General Information:</strong> 1987 Constitution, RA 6713, Environment</span>
                    </li>
                  </ul>
                </div>

                <button
                  className="btn btn-primary btn-block select-level-btn"
                  onClick={() => navigate(`/reviewers/${reviewerId}/levels/${lvl.id}/subjects`)}
                >
                  <span>Select {lvl.name} →</span>
                </button>
              </div>
            )
          })}
        </div>
      )}

      <style>{`
        .levels-page {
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
        .levels-header {
          text-align: center;
          max-width: 620px;
          margin: 0 auto 36px;
        }
        .levels-header h1 {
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
        .levels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
          gap: 28px;
          max-width: 960px;
          margin: 0 auto;
        }
        .level-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-xl);
          padding: 36px;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
        }
        .level-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
          border-color: var(--color-secondary);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .eligibility-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
        }
        .badge-pro {
          background: #EFF6FF;
          color: var(--color-secondary);
          border: 1px solid #BFDBFE;
        }
        .badge-sub {
          background: #ECFDF5;
          color: var(--color-success);
          border: 1px solid #A7F3D0;
        }
        .level-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
          margin-bottom: 8px;
        }
        .level-description {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 24px;
        }
        .coverage-panel {
          background: var(--color-background);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: 20px;
          margin-bottom: 28px;
          flex-grow: 1;
        }
        .coverage-panel h4 {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-primary);
          letter-spacing: 0.05em;
          margin-bottom: 12px;
        }
        .coverage-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .coverage-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.8125rem;
          color: var(--color-text-main);
          line-height: 1.45;
        }
        .select-level-btn {
          font-weight: 700;
          padding: 14px;
        }
      `}</style>
    </div>
  )
}
