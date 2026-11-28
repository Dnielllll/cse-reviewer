import { useEffect, useRef } from 'react'

export default function ScoreCircle({ percentage = 0, size = 160, strokeWidth = 12, passed = null }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (percentage / 100) * circumference

  const color = passed === null
    ? 'var(--color-secondary)'
    : passed
    ? 'var(--color-success)'
    : 'var(--color-error)'

  return (
    <div className="score-circle-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${dash} ${circumference}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
      </svg>
      <div className="score-circle-label">
        <span className="score-circle-pct" style={{ color }}>{Math.round(percentage)}%</span>
        {passed !== null && (
          <span className="score-circle-status" style={{ color }}>
            {passed ? 'PASSED' : 'FAILED'}
          </span>
        )}
      </div>

      <style>{`
        .score-circle-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .score-circle-wrap svg {
          position: absolute;
          top: 0; left: 0;
        }
        .score-circle-label {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 1;
        }
        .score-circle-pct {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1;
        }
        .score-circle-status {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          margin-top: 4px;
        }
      `}</style>
    </div>
  )
}
