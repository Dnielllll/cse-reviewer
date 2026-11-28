import { Link } from 'react-router-dom'
import Badge from './Badge'

export default function ReviewerCard({ reviewer, onClick }) {
  const levels = reviewer.levels || []
  return (
    <div className="reviewer-card card">
      <div className="reviewer-card-top">
        <Badge variant="secondary" size="sm">{reviewer.year || '2027'}</Badge>
        <h3 className="reviewer-title">{reviewer.title}</h3>
        <p className="reviewer-desc">{reviewer.description || 'Comprehensive reviewer for Civil Service Examination.'}</p>
      </div>
      <div className="reviewer-card-mid">
        <p className="reviewer-label">Exam Levels</p>
        <div className="reviewer-levels">
          {levels.length > 0
            ? levels.map((l) => <Badge key={l.id} variant="primary" size="sm">{l.name}</Badge>)
            : (<><Badge variant="primary" size="sm">Professional</Badge><Badge variant="gray" size="sm">Sub-Professional</Badge></>)
          }
        </div>
      </div>
      <div className="reviewer-card-footer">
        <button className="btn btn-primary w-full" onClick={() => onClick?.(reviewer)}>
          Select Reviewer →
        </button>
      </div>

      <style>{`
        .reviewer-card {
          display: flex;
          flex-direction: column;
          gap: 0;
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .reviewer-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .reviewer-card-top {
          padding: 24px 24px 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .reviewer-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--color-text-dark);
          line-height: 1.4;
        }
        .reviewer-desc {
          font-size: 0.875rem;
          color: var(--color-text-gray);
          line-height: 1.6;
        }
        .reviewer-card-mid {
          padding: 12px 24px;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          background: var(--color-background);
        }
        .reviewer-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-text-gray);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 8px;
        }
        .reviewer-levels {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .reviewer-card-footer {
          padding: 16px 24px;
        }
      `}</style>
    </div>
  )
}
