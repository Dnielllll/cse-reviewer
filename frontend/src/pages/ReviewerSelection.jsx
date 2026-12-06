import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { reviewerApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

// Clean SVG Icons for reviewer cards
const DocumentIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="2" width="16" height="20" rx="3" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2"/>
    <path d="M8 7H16M8 11H16M8 15H13" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const BriefcaseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="7" width="20" height="14" rx="3" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2"/>
    <path d="M16 7V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V7" stroke="#3B82F6" strokeWidth="2"/>
    <path d="M12 12V14M2 11H22" stroke="#3B82F6" strokeWidth="2"/>
  </svg>
)

const TrophyIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4H18V10C18 13.3137 15.3137 16 12 16C8.68629 16 6 13.3137 6 10V4Z" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2"/>
    <path d="M6 7H3C2.44772 7 2 7.44772 2 8V9C2 10.6569 3.34315 12 5 12H6M18 7H21C21.5523 7 22 7.44772 22 8V9C22 10.6569 20.6569 12 19 12H18" stroke="#3B82F6" strokeWidth="2"/>
    <path d="M12 16V20M8 20H16" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const SparkleDecor = ({ size = 20, color = '#60A5FA', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill={color} opacity="0.7"/>
  </svg>
)

export default function ReviewerSelection() {
  const navigate = useNavigate()
  const [reviewers, setReviewers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    reviewerApi.getAll()
      .then((res) => {
        if (res.data?.success && res.data.data) {
          setReviewers(res.data.data)
        } else {
          setError('Failed to load reviewer editions.')
        }
      })
      .catch((err) => {
        console.error(err)
        setError('Error loading reviewers.')
      })
      .finally(() => setLoading(false))
  }, [])

  const getCardIcon = (index) => {
    if (index === 0) return <DocumentIcon />
    if (index === 1) return <BriefcaseIcon />
    return <TrophyIcon />
  }

  return (
    <div className="reviewers-page-wrapper">
      {/* Decorative floating elements */}
      <SparkleDecor size={24} color="#60A5FA" style={{ position: 'absolute', top: '90px', left: '15%' }} />
      <SparkleDecor size={18} color="#93C5FD" style={{ position: 'absolute', top: '150px', left: '8%' }} />
      <SparkleDecor size={22} color="#FBBF24" style={{ position: 'absolute', top: '70px', right: '28%' }} />
      <SparkleDecor size={16} color="#3B82F6" style={{ position: 'absolute', top: '180px', right: '35%' }} />

      <div className="container reviewers-content-container">
        {/* Top Right Peeking Owl - Positioned directly above the 3rd card */}
        <div className="peeking-owl-container">
          <img src="/assets/reviewers-pet.png" alt="Owl Mascot" className="peeking-owl-img" />
        </div>

        {/* Centered Header */}
        <div className="reviewers-top-header">
          <div className="step-pill">
            <span>Step 1 of 4 • Reviewer Edition</span>
          </div>
          <h1 className="reviewers-main-title">Select Reviewer Edition</h1>
          <p className="reviewers-main-subtitle">
            Choose which examination package you want to practice with today. All editions include
            full questions, verified answer keys, and solutions.
          </p>
        </div>

        {loading && <LoadingSpinner />}

        {error && (
          <div className="alert alert-error" style={{ marginBottom: '24px' }}>
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && (
          <div className="reviewers-cards-grid">
            {reviewers.map((rev, idx) => {
              const covers = [
                { gradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)', emoji: '📘', tag: 'Master Edition' },
                { gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)', emoji: '📗', tag: 'Comprehensive' },
                { gradient: 'linear-gradient(135deg, #7C2D12 0%, #EA580C 100%)', emoji: '📙', tag: 'Expanded 2026–2027' },
              ]
              const cover = covers[idx % covers.length]
              return (
              <div key={rev.id} className="reviewer-edition-card">
                <div className="card-cover-banner" style={{ background: cover.gradient }}>
                  <span className="cover-emoji">{cover.emoji}</span>
                  <div className="cover-badges">
                    <span className="cover-year-pill">{rev.year} Reviewer</span>
                    <span className="cover-tag-pill">{cover.tag}</span>
                  </div>
                </div>
                <div className="card-body-inner">
                <div className="card-header-row">
                  <div className="card-icon-wrapper">
                    {getCardIcon(idx)}
                  </div>
                  <div className="badges-group">
                    <span className="edition-status-dot">● Active Edition</span>
                  </div>
                </div>

                <h2 className="card-edition-title">{rev.title}</h2>
                <p className="card-edition-desc">{rev.description}</p>

                <div className="card-features-checklist">
                  <div className="feature-check-item">
                    <span className="check-icon">✔</span>
                    <span>{rev.id === 1 ? 'Professional Level (40 Items)' : 'Professional & Sub-Professional Levels'}</span>
                  </div>
                  <div className="feature-check-item">
                    <span className="check-icon">✔</span>
                    <span>
                      {rev.id === 1
                        ? 'Verbal, Analytical, Numerical & General Info'
                        : rev.id === 2
                        ? '180 Items: Verbal, Numerical, GenInfo, Analytical & Clerical'
                        : 'Verbal, Numerical, Analytical & Clerical'}
                    </span>
                  </div>
                  <div className="feature-check-item">
                    <span className="check-icon">✔</span>
                    <span>Philippine Constitution & RA 6713</span>
                  </div>
                </div>

                <button
                  className="btn btn-primary btn-block select-edition-btn"
                  onClick={() => navigate(`/reviewers/${rev.id}/levels`)}
                >
                  <span>Select Reviewer →</span>
                </button>
                </div>
              </div>
            )})}
          </div>
        )}
      </div>

      <style>{`
        .reviewers-page-wrapper {
          background: #EEF4FF url('/assets/reviewers-bg.png') center top / cover no-repeat;
          min-height: calc(100vh - 64px);
          position: relative;
          padding: 40px 0 80px;
          overflow: hidden;
        }

        .peeking-owl-container {
          position: absolute;
          top: 6px;
          right: 0px;
          z-index: 10;
          pointer-events: none;
        }

        .peeking-owl-img {
          width: 285px;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 10px 28px rgba(37, 99, 235, 0.16));
        }

        .reviewers-content-container {
          position: relative;
          z-index: 2;
        }

        .reviewers-top-header {
          text-align: center;
          max-width: 680px;
          margin: 0 auto 40px;
        }

        .step-pill {
          display: inline-flex;
          align-items: center;
          background: #DBEAFE;
          border: 1px solid #BFDBFE;
          color: #2563EB;
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 4px 16px;
          border-radius: var(--radius-full);
          margin-bottom: 14px;
        }

        .reviewers-main-title {
          font-size: 2.35rem;
          font-weight: 900;
          color: #0B1F4D;
          letter-spacing: -0.03em;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .reviewers-main-subtitle {
          font-size: 0.9375rem;
          color: #475569;
          line-height: 1.6;
        }

        .reviewers-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
          gap: 24px;
        }

        .reviewer-edition-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          transition: all 0.25s ease;
          display: flex;
          flex-direction: column;
        }

        .card-cover-banner {
          padding: 20px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #ffffff;
        }
        .cover-emoji {
          font-size: 2.1rem;
          line-height: 1;
          filter: drop-shadow(0 2px 6px rgba(0,0,0,0.2));
        }
        .cover-badges {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }
        .cover-year-pill {
          background: rgba(255,255,255,0.22);
          backdrop-filter: blur(6px);
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 9999px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .cover-tag-pill {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.88);
          font-weight: 600;
        }
        .card-body-inner {
          padding: 24px 28px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .reviewer-edition-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(37, 99, 235, 0.12);
          border-color: #93C5FD;
        }

        .card-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .card-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #EFF6FF;
          border: 1px solid #DBEAFE;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .badges-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .edition-year-pill {
          background: #EFF6FF;
          color: #2563EB;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          border: 1px solid #BFDBFE;
        }

        .edition-status-dot {
          font-size: 0.75rem;
          color: #10B981;
          font-weight: 700;
        }

        .card-edition-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #0B1F4D;
          margin-bottom: 12px;
          line-height: 1.35;
        }

        .card-edition-desc {
          font-size: 0.875rem;
          color: #64748B;
          line-height: 1.6;
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .card-features-checklist {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px solid #F1F5F9;
          padding-top: 18px;
          margin-bottom: 24px;
        }

        .feature-check-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.8125rem;
          color: #334155;
          font-weight: 500;
        }

        .check-icon {
          color: #2563EB;
          font-weight: 900;
          font-size: 0.875rem;
        }

        .select-edition-btn {
          font-weight: 700;
          padding: 12px;
          border-radius: var(--radius-full);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
          transition: all 0.2s ease;
        }

        @media (max-width: 1140px) {
          .peeking-owl-img {
            width: 240px;
          }
          .peeking-owl-container {
            top: 35px;
          }
        }

        @media (max-width: 960px) {
          .peeking-owl-container {
            display: block;
            top: 0px;
            right: 8px;
          }
          .peeking-owl-img {
            width: 185px;
          }
          .reviewers-top-header {
            text-align: left;
            padding-right: 195px;
            margin-bottom: 24px;
          }
          .reviewers-main-title {
            font-size: 1.85rem;
          }
        }

        @media (max-width: 640px) {
          .reviewers-page-wrapper {
            padding: 16px 0 48px;
          }
          .peeking-owl-container {
            top: 4px;
            right: 0px;
          }
          .peeking-owl-img {
            width: 120px;
            max-width: 34vw;
          }
          .reviewers-top-header {
            padding-right: 122px;
            margin-bottom: 18px;
          }
          .step-pill {
            font-size: 0.70rem;
            padding: 3px 10px;
            margin-bottom: 6px;
          }
          .reviewers-main-title {
            font-size: 1.45rem;
            line-height: 1.15;
            margin-bottom: 6px;
          }
          .reviewers-main-subtitle {
            font-size: 0.82rem;
            line-height: 1.45;
          }
          .reviewers-cards-grid {
            gap: 18px;
          }
          .card-cover-banner {
            padding: 16px 18px;
          }
          .card-body-inner {
            padding: 18px 18px 22px;
          }
          .card-edition-title {
            font-size: 1.15rem;
          }
        }
      `}</style>
    </div>
  )
}
