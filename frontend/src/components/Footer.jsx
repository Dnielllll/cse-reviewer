import { Link } from 'react-router-dom'
import { Shield } from './ui/Icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="shadcn-footer">
      <div className="container footer-content-row">
        <div className="footer-brand-meta">
          <div className="brand-pill">
            <Shield width="18" height="18" />
            <span>Civil Service Reviewer Hub</span>
          </div>
          <p className="footer-tagline">
            Free, open, and comprehensive mock examination platform for the Philippine Civil Service Examination.
          </p>
        </div>

        <div className="footer-links-group">
          <Link to="/">Home</Link>
          <Link to="/reviewers">Reviewers</Link>
          <Link to="/history">Exam History</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="footer-copy-text">
          © {year} Civil Service Reviewer Hub. For educational practice use only.
        </div>
      </div>

      <style>{`
        .shadcn-footer {
          background-color: #ffffff;
          border-top: 1px solid var(--color-border);
          padding: 40px 0 32px;
          margin-top: auto;
        }
        .footer-content-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
        }
        .footer-brand-meta {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .brand-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9375rem;
          font-weight: 800;
          color: var(--color-primary);
        }
        .footer-tagline {
          font-size: 0.8125rem;
          color: var(--color-text-muted);
          max-width: 460px;
        }
        .footer-links-group {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .footer-links-group a {
          color: var(--color-text-muted);
          font-size: 0.8125rem;
          font-weight: 500;
          transition: color var(--transition);
        }
        .footer-links-group a:hover {
          color: var(--color-secondary);
        }
        .footer-copy-text {
          font-size: 0.75rem;
          color: var(--color-text-light);
          border-top: 1px solid var(--color-border);
          padding-top: 20px;
          width: 100%;
        }
      `}</style>
    </footer>
  )
}
