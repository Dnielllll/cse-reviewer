export default function SubjectCard({ subject, onClick }) {
  return (
    <div className="subject-card card">
      <div className="subject-info">
        <h3 className="subject-name">{subject.name}</h3>
        <p className="subject-desc">{subject.description || 'Practice questions for this subject area.'}</p>
        {subject.topic_count !== undefined && (
          <p className="subject-topics">{subject.topic_count} topics</p>
        )}
      </div>
      <button className="btn btn-primary subject-btn" onClick={() => onClick?.(subject)}>
        Start Practice →
      </button>

      <style>{`
        .subject-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          padding: 24px;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .subject-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-lg);
        }
        .subject-name {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 6px;
        }
        .subject-desc {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          line-height: 1.4;
          margin-bottom: 8px;
        }
        .subject-topics {
          font-size: 0.75rem;
          color: var(--color-secondary);
          font-weight: 600;
        }
        .subject-btn {
          width: 100%;
          margin-top: auto;
        }
      `}</style>
    </div>
  )
}
