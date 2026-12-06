import React, { useState, useEffect } from 'react'

export default function ExamCountdownWidget() {
  // Typical upcoming CSE Exam schedule (March 2027 or user target)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [isExamDay, setIsExamDay] = useState(false)

  useEffect(() => {
    // Official target: Civil Service Examination Pen and Paper Test
    const targetDate = new Date('2027-03-14T07:00:00+08:00').getTime()

    const updateTimer = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setIsExamDay(false)
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      } else {
        setIsExamDay(true)
      }
    }

    updateTimer()
    const timer = setInterval(updateTimer, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="exam-countdown-card">
      <div className="countdown-info">
        <div className="countdown-badge">
          <span className="live-dot" />
          <span>Next CSE Pen &amp; Paper Exam Target</span>
        </div>
        <div className="countdown-title">
          CSC Examination Countdown <span className="hourglass-spin">⏳</span>
        </div>
      </div>

      {isExamDay ? (
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.16)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '14px',
            padding: '12px 20px',
            fontWeight: 800,
            fontSize: '1.05rem',
            letterSpacing: '-0.01em',
            textAlign: 'center',
          }}
        >
          🎓 It&apos;s Exam Day! Good Luck, Future Civil Servant! ✨
        </div>
      ) : (
        <div className="countdown-timer-grid">
          <div className="time-block days-block">
            <span className="time-digit">{timeLeft.days}</span>
            <span className="time-label">Days</span>
          </div>
          <span className="time-colon">:</span>
          <div className="time-block hours-block">
            <span className="time-digit">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="time-label">Hours</span>
          </div>
          <span className="time-colon">:</span>
          <div className="time-block mins-block">
            <span className="time-digit">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="time-label">Mins</span>
          </div>
          <span className="time-colon">:</span>
          <div className="time-block secs-block">
            <span className="time-digit secs-digit">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="time-label">Secs</span>
          </div>
        </div>
      )}

      <style>{`
        .exam-countdown-card {
          background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%);
          color: #ffffff;
          border-radius: 18px;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 24px;
          box-shadow: 0 6px 20px rgba(37, 99, 235, 0.28);
          border: 1px solid rgba(255,255,255,0.12);
          position: relative;
          overflow: hidden;
        }

        .countdown-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
          position: relative;
          z-index: 1;
        }

        .countdown-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 20px;
          padding: 3px 10px;
          font-size: 0.7rem;
          font-weight: 700;
          color: rgba(255,255,255,0.80);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #34D399;
          animation: pulseDot 1.4s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }

        .countdown-title {
          font-size: 1.05rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.01em;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .hourglass-spin {
          display: inline-block;
          font-size: 1.1rem;
          animation: hourglassSpin 2s linear infinite;
          transform-origin: center;
        }

        @keyframes hourglassSpin {
          0%   { transform: rotate(0deg);   }
          45%  { transform: rotate(0deg);   }
          50%  { transform: rotate(180deg); }
          95%  { transform: rotate(180deg); }
          100% { transform: rotate(360deg); }
        }

        .countdown-timer-grid {
          display: flex;
          align-items: center;
          gap: 6px;
          position: relative;
          z-index: 1;
        }

        .time-block {
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 12px;
          padding: 7px 13px;
          min-width: 58px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .days-block {}
        .hours-block {}
        .mins-block {}
        .secs-block {}

        .time-digit {
          font-size: 1.3rem;
          font-weight: 900;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          color: #ffffff;
        }

        .days-block  .time-digit { color: #ffffff; }
        .hours-block .time-digit { color: #ffffff; }
        .mins-block  .time-digit { color: #ffffff; }
        .secs-block  .time-digit { color: #FDE68A; }

        .time-label {
          font-size: 0.6rem;
          font-weight: 700;
          color: rgba(255,255,255,0.60);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 2px;
        }

        .time-colon {
          font-size: 1.3rem;
          font-weight: 900;
          color: rgba(255,255,255,0.40);
          margin-bottom: 12px;
          line-height: 1;
        }

        @media (max-width: 768px) {
          .exam-countdown-card {
            flex-direction: column;
            text-align: center;
            padding: 14px 14px;
            gap: 10px;
            border-radius: 16px;
            margin-bottom: 18px;
          }
          .countdown-info { align-items: center; width: 100%; }
          .countdown-badge { font-size: 0.64rem; padding: 3px 9px; }
          .countdown-title { font-size: 0.96rem; justify-content: center; }
          .countdown-timer-grid { width: 100%; justify-content: center; gap: 5px; }
          .time-block { flex: 1; min-width: 0; max-width: 72px; padding: 7px 4px; border-radius: 10px; }
          .time-digit { font-size: 1.15rem; }
          .time-colon { margin-bottom: 10px; font-size: 1.1rem; }
        }
      `}</style>
    </div>
  )
}
