import { Link, useLocation } from 'react-router-dom'
import { getStreak } from '../services/streak'

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Reviewers', path: '/reviewers' },
  { label: 'Past Exams', path: '/history' },
  { label: 'About', path: '/about' },
]

const BookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="8" height="18" rx="1.5" fill="#2563EB" opacity="0.15"/>
    <rect x="13" y="3" width="8" height="18" rx="1.5" fill="#2563EB" opacity="0.15"/>
    <path d="M3 4.5C3 3.67 3.67 3 4.5 3H10C10.55 3 11 3.45 11 4V20C11 20.55 10.55 21 10 21H4.5C3.67 21 3 20.33 3 19.5V4.5Z" fill="#2563EB"/>
    <path d="M13 4C13 3.45 13.45 3 14 3H19.5C20.33 3 21 3.67 21 4.5V19.5C21 20.33 20.33 21 19.5 21H14C13.45 21 13 20.55 13 20V4Z" fill="#2563EB" opacity="0.7"/>
    <path d="M11 4.5L13 4.5" stroke="#1E40AF" strokeWidth="2"/>
  </svg>
)

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" fill="#2563EB"/>
    <path d="M4 20C4 16.69 7.58 14 12 14C16.42 14 20 16.69 20 20" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

// Mobile Bottom Navigation SVG Icons
const HomeNavIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563EB" : "#64748B"} strokeWidth={active ? "2.4" : "1.8"} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5z" fill={active ? "#EFF6FF" : "none"} />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

const ReviewersNavIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563EB" : "#64748B"} strokeWidth={active ? "2.4" : "1.8"} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" fill={active ? "#EFF6FF" : "none"} />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
)

const HistoryNavIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563EB" : "#64748B"} strokeWidth={active ? "2.4" : "1.8"} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill={active ? "#EFF6FF" : "none"} />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
)

const AboutNavIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#2563EB" : "#64748B"} strokeWidth={active ? "2.4" : "1.8"} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" fill={active ? "#EFF6FF" : "none"} />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
)

export default function Navbar() {
  const location = useLocation()
  const streak = getStreak()

  // Active checks for bottom navigation
  const isHome = location.pathname === '/'
  const isReviewers = location.pathname.startsWith('/reviewers') || location.pathname.startsWith('/exam/instructions')
  const isHistory = location.pathname === '/history' || location.pathname.startsWith('/results')
  const isAbout = location.pathname === '/about'

  return (
    <>
      <header className="site-header">
        <div className="container nav-content">
          <Link to="/" className="brand-logo">
            <div className="brand-copy">
              <span className="brand-title">Civil Service Reviewer</span>
            </div>
          </Link>

          {/* Desktop Navigation Links (centered) */}
          <div className="nav-items hide-mobile">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-btn ${isActive ? 'active' : ''}`}
                >
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Desktop Streak pill — separate far-right element */}
          <div className={`nav-streak-pill hide-mobile ${streak.studiedToday ? 'active' : ''}`} title={`Best: ${streak.longestStreak} day(s)`}>
            <span className="nav-streak-fire">{streak.currentStreak > 0 ? '🔥' : '⚡'}</span>
            <span>{streak.currentStreak > 0 ? `${streak.currentStreak}d Streak` : '0d Streak'}</span>
          </div>

          {/* Mobile Top Right Streak */}
          <div className={`nav-streak-pill mobile-streak-pill hide-desktop ${streak.studiedToday ? 'active' : ''}`} title={`Best: ${streak.longestStreak} day(s)`}>
            <span className="nav-streak-fire">{streak.currentStreak > 0 ? '🔥' : '⚡'}</span>
            <span>{streak.currentStreak > 0 ? `${streak.currentStreak}d` : '0d'}</span>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="mobile-bottom-bar hide-desktop" aria-label="Mobile Navigation" style={{ outline: 'none' }}>
        <Link to="/" className={`bottom-nav-item ${isHome ? 'active' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bottom-nav-icon">
            <HomeNavIcon active={isHome} />
          </div>
          <span className="bottom-nav-label">Home</span>
        </Link>

        <Link to="/reviewers" className={`bottom-nav-item ${isReviewers ? 'active' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bottom-nav-icon">
            <ReviewersNavIcon active={isReviewers} />
          </div>
          <span className="bottom-nav-label">Reviewers</span>
        </Link>

        <Link to="/history" className={`bottom-nav-item ${isHistory ? 'active' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bottom-nav-icon">
            <HistoryNavIcon active={isHistory} />
          </div>
          <span className="bottom-nav-label">Past Exams</span>
        </Link>

        <Link to="/about" className={`bottom-nav-item ${isAbout ? 'active' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bottom-nav-icon">
            <AboutNavIcon active={isAbout} />
          </div>
          <span className="bottom-nav-label">About</span>
        </Link>
      </nav>

      <style>{`
        .site-header {
          background-color: rgba(255, 255, 255, 0.96);
          border-bottom: 1px solid rgba(226, 232, 240, 0.85);
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(12px);
        }
        .nav-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
          gap: 0;
        }
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .brand-icon {
          width: 36px;
          height: 36px;
          background: #EFF6FF;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #BFDBFE;
          flex-shrink: 0;
        }
        .brand-copy {
          display: flex;
          align-items: center;
        }
        .brand-title {
          font-size: 1.0rem;
          font-weight: 800;
          color: var(--color-primary);
          letter-spacing: -0.02em;
        }
        .nav-items {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-btn {
          display: flex;
          align-items: center;
          padding: 7px 16px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-muted);
          border-radius: var(--radius-full);
          transition: all var(--transition);
          text-decoration: none;
        }
        .nav-btn:hover {
          color: var(--color-primary);
          background: #EFF6FF;
        }
        .nav-btn.active {
          background: #EFF6FF;
          color: var(--color-secondary);
          font-weight: 700;
        }
        .nav-streak-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #FFFBEB;
          border: 1px solid #FDE68A;
          color: #92400E;
          padding: 5px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          margin-left: 0;
          white-space: nowrap;
        }
        .nav-streak-pill.active {
          background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
          border-color: #F59E0B;
          color: #78350F;
        }
        .nav-streak-fire {
          font-size: 0.9rem;
          line-height: 1;
        }
        .mobile-streak-pill {
          margin-left: 0;
          padding: 4px 10px;
          font-size: 0.78rem;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cta-start {
          box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
          font-weight: 700;
          padding: 8px 18px;
          border-radius: var(--radius-full);
        }
        .user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #EFF6FF;
          border: 1.5px solid #BFDBFE;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition);
          text-decoration: none;
          flex-shrink: 0;
        }
        .user-avatar:hover {
          background: #DBEAFE;
          border-color: #93C5FD;
        }

        /* ===== MOBILE TOP ACTIONS ===== */
        .mobile-top-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mobile-top-btn {
          background: #2563EB;
          color: #ffffff;
          padding: 6px 12px;
          font-size: 0.78rem;
          font-weight: 700;
          border-radius: var(--radius-full);
          text-decoration: none;
          box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);
          display: inline-flex;
          align-items: center;
        }
        .mobile-avatar {
          width: 34px;
          height: 34px;
        }

        /* ===== MOBILE FIXED BOTTOM NAVIGATION BAR ===== */
        .mobile-bottom-bar {
          display: none;
        }

        @media (min-width: 769px) {
          .hide-desktop { display: none !important; }
        }

        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }

          .public-app-layout {
            padding-bottom: 64px;
          }

          .nav-content {
            height: 56px;
          }
          .brand-title {
            font-size: 0.92rem;
          }
          .brand-icon {
            width: 32px;
            height: 32px;
          }

          .mobile-bottom-bar {
            display: flex;
            align-items: center;
            justify-content: space-around;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 60px;
            background: #ffffff;
            border-top: 1.5px solid #E2E8F0;
            box-shadow: 0 -4px 18px rgba(11, 31, 77, 0.07);
            z-index: 1000;
            padding-bottom: max(2px, env(safe-area-inset-bottom, 0px));
            outline: none;
            -webkit-tap-highlight-color: transparent;
          }

          .bottom-nav-item {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 3px;
            text-decoration: none;
            color: #64748B;
            padding: 6px 0;
            transition: all 0.15s ease;
            position: relative;
            outline: none;
            -webkit-tap-highlight-color: transparent;
          }

          .bottom-nav-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.15s ease;
          }

          .bottom-nav-label {
            font-size: 0.6875rem;
            font-weight: 600;
            line-height: 1;
            letter-spacing: -0.01em;
          }

          .bottom-nav-item.active {
            color: #2563EB;
          }

          .bottom-nav-item.active .bottom-nav-label {
            font-weight: 700;
            color: #2563EB;
          }

          .bottom-nav-item.active .bottom-nav-icon {
            transform: translateY(-1px);
          }

          .bottom-nav-item.active::after {
            content: '';
            position: absolute;
            bottom: 0;
            width: 24px;
            height: 3px;
            background: #2563EB;
            border-radius: 9999px;
          }
        }
      `}</style>
    </>
  )
}
