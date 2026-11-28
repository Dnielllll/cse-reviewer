import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { examApi } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
)

export default function ExamHistory() {
  const navigate = useNavigate()
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchHistory = () => {
    setLoading(true)
    examApi.getHistory()
      .then((res) => {
        if (res.data?.success) setHistory(res.data.data || [])
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const handleClearHistory = async () => {
    if (!window.confirm('Are you sure you want to clear your local examination records?')) return
    await examApi.deleteHistory()
    setHistory([])
  }

  return (
    <div className="history-page-wrapper">
      <div className="container history-container">
        {/* Top Header */}
        <div className="history-top-header">
          <div className="history-header-main-row">
            <div className="history-header-left">
              <div className="history-pill-badge">
                <span>Performance Log</span>
              </div>
              <h1 className="history-main-title">Your Examination History</h1>
              <p className="history-main-subtitle">
                Track your mock test results, percentage scores, and progression.
              </p>
            </div>

            {/* Sleeping Owl Mascot: on the right side of the header text! */}
            <div className="history-owl-header-wrap">
              <img
                src="/assets/pastexam-pet.png"
                alt="Sleeping Owl Mascot"
                className="history-header-owl-img"
              />
            </div>
          </div>

          {history.length > 0 && (
            <button className="clear-history-pill-btn" onClick={handleClearHistory}>
              <TrashIcon />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {loading && <LoadingSpinner />}

        {!loading && history.length === 0 && (
          <div className="empty-history-card">
            <div className="empty-owl-box">
              <img src="/assets/pastexam-pet.png" alt="Sleeping Owl" className="empty-owl-art" />
            </div>
            <h3>No Past Exams Recorded Yet</h3>
            <p>Your examination results are automatically saved in your browser as you complete tests.</p>
            <button className="btn btn-primary start-drill-btn" onClick={() => navigate('/reviewers')}>
              <span>Start Practice Exam Now →</span>
            </button>
          </div>
        )}

        {!loading && history.length > 0 && (() => {
          const bySubject = {}
          history.forEach((h) => {
            const label = h.subject_name || 'Full Mock Exam'
            if (!bySubject[label]) bySubject[label] = { totalPct: 0, count: 0 }
            bySubject[label].totalPct += Number(h.percentage || 0)
            bySubject[label].count += 1
          })
          const subjectStats = Object.entries(bySubject)
            .map(([name, s]) => ({ name, avg: Math.round(s.totalPct / s.count), count: s.count }))
            .sort((a, b) => a.avg - b.avg)
          const weakest = subjectStats[0]

          return (
            <div style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '20px 24px',
              marginBottom: '20px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0F172A' }}>
                    Performance Breakdown by Subject
                  </h3>
                  <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: '#64748B' }}>
                    Average accuracy across your recorded examinations
                  </p>
                </div>
                {weakest && weakest.avg < 80 && (
                  <div style={{
                    background: '#FEF2F2',
                    border: '1px solid #FECACA',
                    color: '#B91C1C',
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                  }}>
                    Focus Next: {weakest.name} ({weakest.avg}%)
                  </div>
                )}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                {subjectStats.map((s) => (
                  <div key={s.name} style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                  }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      {s.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: s.avg >= 80 ? '#16A34A' : '#DC2626' }}>
                        {s.avg}%
                      </span>
                      <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                        {s.count} {s.count === 1 ? 'attempt' : 'attempts'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })()}

        {!loading && history.length > 0 && (
          <div className="history-table-wrapper">
            <div className="history-table-card">
              <table className="history-custom-table">
                <thead>
                  <tr>
                    <th>REVIEWER & SUBJECT</th>
                    <th>LEVEL</th>
                    <th>DATE COMPLETED</th>
                    <th>SCORE</th>
                    <th>PERCENTAGE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((att) => {
                    const percentage = parseFloat(att.score_percentage || 0)
                    const isPassed = percentage >= 80.0
                    const formattedDate = att.submitted_at
                      ? new Date(att.submitted_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : 'Completed'

                    return (
                      <tr key={att.id}>
                        <td>
                          <div className="exam-reviewer-title">{att.reviewer_title}</div>
                          <div className="exam-subject-sub">{att.subject_name || 'Full Comprehensive Mock Exam'}</div>
                        </td>
                        <td>
                          <span className="level-pill-tag">{att.level_name}</span>
                        </td>
                        <td className="exam-date-text">{formattedDate}</td>
                        <td className="exam-score-text">
                          <strong>{att.correct_answers}</strong> / {att.total_questions}
                        </td>
                        <td>
                          <span className="percentage-highlight">{percentage.toFixed(1)}%</span>
                        </td>
                        <td>
                          <span className={`status-pill-badge ${isPassed ? 'status-passed' : 'status-review'}`}>
                            {isPassed ? 'Passed' : 'Needs Review'}
                          </span>
                        </td>
                        <td>
                          <Link to={`/results/${att.id}`} className="review-action-link">
                            Review →
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .history-page-wrapper {
          background: #EEF4FF url('/assets/pastexam-bg.png') center top / cover no-repeat;
          min-height: calc(100vh - 64px);
          padding: 40px 0 100px;
          position: relative;
        }

        .history-container {
          position: relative;
          z-index: 2;
        }

        .history-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          gap: 24px;
          flex-wrap: wrap;
        }

        .history-header-main-row {
          display: flex;
          align-items: center;
          gap: 24px;
          flex: 1;
        }

        .history-header-left {
          flex: 1;
          min-width: 0;
        }

        .history-owl-header-wrap {
          display: none;
        }

        .history-header-owl-img {
          width: 175px;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 8px 24px rgba(37, 99, 235, 0.16));
          animation: sleepFloat 4s ease-in-out infinite;
        }

        @keyframes sleepFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }

        .history-pill-badge {
          display: inline-flex;
          align-items: center;
          background: #DBEAFE;
          border: 1px solid #BFDBFE;
          color: #2563EB;
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 4px 14px;
          border-radius: var(--radius-full);
          margin-bottom: 12px;
        }

        .history-main-title {
          font-size: 2.25rem;
          font-weight: 900;
          color: #0B1F4D;
          letter-spacing: -0.03em;
          margin-bottom: 6px;
        }

        .history-main-subtitle {
          font-size: 0.9375rem;
          color: #475569;
        }

        .clear-history-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #EF4444;
          border: 1.5px solid #FCA5A5;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(239, 68, 68, 0.08);
        }

        .clear-history-pill-btn:hover {
          background: #FEF2F2;
          border-color: #EF4444;
          transform: translateY(-1px);
        }

        /* Table Card */
        .history-table-wrapper {
          position: relative;
        }

        .history-table-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          overflow-x: auto;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .history-custom-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .history-custom-table th {
          background: #F8FAFC;
          padding: 16px 22px;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #64748B;
          letter-spacing: 0.06em;
          border-bottom: 1px solid #E2E8F0;
        }

        .history-custom-table td {
          padding: 18px 22px;
          border-bottom: 1px solid #F1F5F9;
          font-size: 0.875rem;
          vertical-align: middle;
        }

        .history-custom-table tbody tr:last-child td {
          border-bottom: none;
        }

        .history-custom-table tbody tr:hover {
          background: #F8FBFF;
        }

        .exam-reviewer-title {
          font-weight: 800;
          color: #0B1F4D;
          font-size: 0.9rem;
        }

        .exam-subject-sub {
          font-size: 0.75rem;
          color: #64748B;
          margin-top: 3px;
        }

        .level-pill-tag {
          display: inline-block;
          background: #EFF6FF;
          color: #2563EB;
          border: 1px solid #BFDBFE;
          padding: 3px 12px;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .exam-date-text {
          color: #64748B;
          font-size: 0.8125rem;
          white-space: nowrap;
        }

        .exam-score-text {
          color: #334155;
          font-size: 0.875rem;
          white-space: nowrap;
        }

        .percentage-highlight {
          font-weight: 800;
          color: #0B1F4D;
          font-size: 0.9rem;
        }

        .status-pill-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }

        .status-passed {
          background: #ECFDF5;
          color: #059669;
          border: 1px solid #A7F3D0;
        }

        .status-review {
          background: #FFFBEB;
          color: #D97706;
          border: 1px solid #FDE68A;
        }

        .review-action-link {
          color: #2563EB;
          font-weight: 700;
          font-size: 0.84rem;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.15s ease;
        }

        .review-action-link:hover {
          color: #1D4ED8;
          text-decoration: underline;
        }

        /* Sleeping Owl in bottom-left corner */
        .sleeping-owl-corner {
          position: absolute;
          bottom: -85px;
          left: -160px;
          pointer-events: none;
          z-index: 5;
        }

        .sleeping-owl-img {
          width: 215px;
          height: auto;
          filter: drop-shadow(0 8px 24px rgba(37, 99, 235, 0.16));
        }

        .history-custom-table th:first-child,
        .history-custom-table td:first-child {
          padding-left: 28px;
        }

        /* Empty state */
        .empty-history-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 60px 24px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .empty-owl-box {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }

        .empty-owl-art {
          width: 170px;
          height: auto;
          filter: drop-shadow(0 6px 18px rgba(37, 99, 235, 0.15));
        }

        .empty-history-card h3 {
          font-size: 1.4rem;
          font-weight: 800;
          color: #0B1F4D;
          margin-bottom: 8px;
        }

        .empty-history-card p {
          color: #64748B;
          font-size: 0.9375rem;
          max-width: 480px;
          margin: 0 auto 24px;
          line-height: 1.5;
        }

        .start-drill-btn {
          border-radius: var(--radius-full);
          padding: 12px 28px;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .history-page-wrapper {
            padding: 20px 0 60px;
          }
          .history-top-header {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
            margin-bottom: 20px;
          }
          .history-header-main-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            width: 100%;
          }
          .history-owl-header-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .history-header-left {
            flex: 1;
            min-width: 0;
          }
          .history-pill-badge {
            font-size: 0.70rem;
            padding: 2px 10px;
            margin-bottom: 6px;
          }
          .history-main-title {
            font-size: 1.45rem;
            line-height: 1.15;
            margin-bottom: 4px;
          }
          .history-main-subtitle {
            font-size: 0.82rem;
            line-height: 1.45;
          }
          .history-header-owl-img {
            width: 125px;
            max-width: 34vw;
          }
          .clear-history-pill-btn {
            align-self: flex-start;
          }
          .history-custom-table th, .history-custom-table td {
            padding: 12px 14px;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  )
}
