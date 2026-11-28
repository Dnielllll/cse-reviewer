export default function ProgressBar({ value = 0, max = 100, color = 'var(--color-secondary)', height = 8, label }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className="progress-wrap">
      {label && (
        <div className="progress-label">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="progress-track" style={{ height }}>
        <div
          className="progress-fill"
          style={{ width: `${pct}%`, background: color, height }}
        />
      </div>

      <style>{`
        .progress-wrap { width: 100%; }
        .progress-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          color: var(--color-text-gray);
          margin-bottom: 6px;
        }
        .progress-track {
          background: var(--color-border);
          border-radius: 999px;
          overflow: hidden;
        }
        .progress-fill {
          border-radius: 999px;
          transition: width 0.5s ease;
        }
      `}</style>
    </div>
  )
}
