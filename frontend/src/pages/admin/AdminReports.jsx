import { useState, useEffect } from 'react'
import { adminApi } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function AdminReports() {
  const [reports, setReports] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminApi.getReports({})
      .then((res) => {
        if (res.data?.success) setReports(res.data.data)
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  const attempts = reports?.attempts || []
  const summary = reports?.summary || { total: 0, passed: 0, avg_score: 0 }

  return (
    <div className="admin-reports-page">
      <div className="page-header">
        <h2>Examination Analytics & Attempts Report</h2>
        <p>Monitor examination activity, candidate completion rates, and score distributions.</p>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards-row">
        <div className="rep-card">
          <span className="rep-lbl">Total Attempts Recorded</span>
          <span className="rep-val">{summary.total || attempts.length}</span>
        </div>
        <div className="rep-card">
          <span className="rep-lbl">Passed Benchmark</span>
          <span className="rep-val text-success">{summary.passed || 0}</span>
        </div>
        <div className="rep-card">
          <span className="rep-lbl">Average Score</span>
          <span className="rep-val text-primary">{parseFloat(summary.avg_score || 0).toFixed(1)}%</span>
        </div>
      </div>

      {/* Attempts Table */}
      <div className="table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Attempt ID</th>
              <th>Guest ID</th>
              <th>Reviewer & Level</th>
              <th>Date</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attempts.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '36px', color: 'var(--color-text-gray)' }}>
                  No candidate examination attempts recorded yet.
                </td>
              </tr>
            ) : (
              attempts.map((att) => {
                const percentage = parseFloat(att.score_percentage || 0)
                const isPassed = percentage >= 80.0
                return (
                  <tr key={att.id}>
                    <td>
                      <span className="id-badge">#{att.id}</span>
                    </td>
                    <td>
                      <code className="guest-code">{att.guest_id?.slice(0, 12)}...</code>
                    </td>
                    <td>
                      <div className="rev-name">{att.reviewer_title}</div>
                      <div className="sub-name">{att.level_name} • {att.subject_name || 'Mock'}</div>
                    </td>
                    <td>
                      {att.submitted_at ? new Date(att.submitted_at).toLocaleDateString() : 'Active'}
                    </td>
                    <td>
                      <strong>{att.correct_answers}</strong> / {att.total_questions}
                    </td>
                    <td>
                      <span className="pct-text">{percentage.toFixed(1)}%</span>
                    </td>
                    <td>
                      <span className={`status-pill ${isPassed ? 'passed' : 'failed'}`}>
                        {isPassed ? 'Passed' : 'Needs Review'}
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .admin-reports-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .page-header h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
        }
        .page-header p {
          color: var(--color-text-gray);
          font-size: 0.875rem;
        }
        .summary-cards-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }
        .rep-card {
          background: var(--color-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 24px;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
        }
        .rep-lbl {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-text-gray);
          letter-spacing: 0.05em;
          margin-bottom: 6px;
        }
        .rep-val {
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-primary);
        }
        .table-card {
          background: var(--color-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow-x: auto;
          box-shadow: var(--shadow-sm);
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-table th {
          background: var(--color-background);
          padding: 14px 18px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-text-gray);
          border-bottom: 1px solid var(--color-border);
        }
        .admin-table td {
          padding: 16px 18px;
          border-bottom: 1px solid var(--color-border);
          font-size: 0.875rem;
          vertical-align: middle;
        }
        .id-badge {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-text-gray);
        }
        .guest-code {
          background: var(--color-background);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.75rem;
        }
        .rev-name {
          font-weight: 600;
          color: var(--color-primary);
        }
        .sub-name {
          font-size: 0.75rem;
          color: var(--color-text-gray);
        }
        .pct-text {
          font-weight: 700;
        }
      `}</style>
    </div>
  )
}
