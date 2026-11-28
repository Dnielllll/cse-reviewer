import { useExamTimer } from '../hooks/useExamTimer'

export default function Timer({ deadlineAt, onExpire }) {
  const { formattedTime, isWarning, isExpired } = useExamTimer(deadlineAt, onExpire)

  return (
    <div className={`timer-display ${isWarning ? 'timer-warning' : ''} ${isExpired ? 'timer-expired' : ''}`}>
      <span className="timer-icon">⏱</span>
      <span className="timer-time">{isExpired ? '00:00' : formattedTime}</span>

      <style>{`
        .timer-display {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-text-dark);
          padding: 8px 16px;
          background: var(--color-background);
          border-radius: var(--radius-md);
          border: 2px solid var(--color-border);
          transition: all 0.3s;
        }
        .timer-warning {
          color: var(--color-error);
          border-color: var(--color-error);
          background: rgba(239,68,68,0.06);
          animation: pulse 1s infinite;
        }
        .timer-expired {
          color: var(--color-error);
          border-color: var(--color-error);
          background: rgba(239,68,68,0.1);
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.75; }
        }
        .timer-icon { font-size: 1rem; }
      `}</style>
    </div>
  )
}
