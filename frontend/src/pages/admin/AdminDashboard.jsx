import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import {
  BookOpen,
  Award,
  FileText,
  Sliders,
  BarChart3,
  ChevronRight,
  Sparkles,
} from '../../components/ui/Icons'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminApi.dashboard()
      .then((res) => {
        if (res.data?.success) setStats(res.data.data)
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  const data = stats || {
    editions: 3,
    levels: 6,
    subjects: 24,
    topics: 105,
    questions: 712,
    attempts: 0,
  }

  return (
    <div className="dashboard-content">
      {/* Top Banner inspired by the user mockup */}
      <div className="dashboard-hero-card">
        <div className="hero-copy-col">
          <span className="badge badge-default">System Overview</span>
          <h1>Welcome, Administrator</h1>
          <p>
            Manage Civil Service Examination editions, calibrate testing parameters,
            and inspect examination questions across all CSC coverage areas.
          </p>
          <div className="hero-buttons">
            <Link to="/admin/questions" className="btn btn-primary">
              <span>Manage Questions</span>
              <ChevronRight width="16" height="16" />
            </Link>
            <Link to="/admin/reviewers" className="btn btn-secondary">
              Reviewer Editions
            </Link>
          </div>
        </div>

        <div className="hero-illustration hide-mobile">
          <div className="banner-badge-circle">
            <Sparkles width="36" height="36" />
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="metrics-grid-row">
        <div className="stat-widget">
          <div className="widget-icon-box blue">
            <BookOpen width="20" height="20" />
          </div>
          <div>
            <span className="widget-number">{data.editions}</span>
            <span className="widget-label">Reviewer Editions</span>
          </div>
        </div>

        <div className="stat-widget">
          <div className="widget-icon-box green">
            <Award width="20" height="20" />
          </div>
          <div>
            <span className="widget-number">{data.levels}</span>
            <span className="widget-label">Exam Levels</span>
          </div>
        </div>

        <div className="stat-widget">
          <div className="widget-icon-box indigo">
            <FileText width="20" height="20" />
          </div>
          <div>
            <span className="widget-number">{data.subjects}</span>
            <span className="widget-label">Syllabus Subjects</span>
          </div>
        </div>

        <div className="stat-widget">
          <div className="widget-icon-box purple">
            <Sliders width="20" height="20" />
          </div>
          <div>
            <span className="widget-number">{data.questions}</span>
            <span className="widget-label">Curated Questions</span>
          </div>
        </div>

        <div className="stat-widget">
          <div className="widget-icon-box amber">
            <BarChart3 width="20" height="20" />
          </div>
          <div>
            <span className="widget-number">{data.attempts}</span>
            <span className="widget-label">Candidate Attempts</span>
          </div>
        </div>
      </div>

      {/* Quick Action Panels */}
      <div className="action-panels-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h3>Reviewer Editions</h3>
            <Link to="/admin/reviewers" className="panel-link">Manage →</Link>
          </div>
          <p>Add new examination editions (e.g. CSE 2028), customize titles, and toggle status.</p>
          <ul className="spec-check-list">
            <li>✓ 2027 CS Exam Reviewer Master Edition</li>
            <li>✓ CSE 2027 Professional & Sub-Professional</li>
            <li>✓ CSE 2026 Reviewer Examination</li>
          </ul>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3>Question Bank & Solutions</h3>
            <Link to="/admin/questions" className="panel-link">Browse Bank →</Link>
          </div>
          <p>Search over 700+ verified multiple-choice questions, edit explanations, or export to CSV.</p>
          <div className="chips-row">
            <span className="badge badge-default">700+ Items</span>
            <span className="badge badge-default">CSV Export</span>
            <span className="badge badge-default">4 Choices (A-D)</span>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3>Exam Configurations</h3>
            <Link to="/admin/configs" className="panel-link">Settings →</Link>
          </div>
          <p>Adjust countdown duration (e.g. 30 mins), item limits, and custom passing benchmarks.</p>
          <div className="cfg-callout">
            <span>CSC Benchmark: <strong>80.00%</strong></span>
            <span>Duration: <strong>30 mins</strong></span>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-content {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .dashboard-hero-card {
          background: linear-gradient(135deg, #0B1F4D 0%, #162D66 50%, #2563EB 100%);
          border-radius: var(--radius-xl);
          padding: 40px 44px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: var(--shadow-md);
        }
        .hero-copy-col {
          max-width: 600px;
        }
        .dashboard-hero-card h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-top: 10px;
          margin-bottom: 8px;
        }
        .dashboard-hero-card p {
          font-size: 0.9375rem;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.55;
          margin-bottom: 22px;
        }
        .hero-buttons {
          display: flex;
          gap: 12px;
        }
        .hero-buttons .btn-primary {
          background-color: #ffffff;
          color: var(--color-primary);
        }
        .hero-buttons .btn-primary:hover {
          background-color: #F8FAFC;
        }
        .hero-buttons .btn-secondary {
          background-color: transparent;
          border-color: rgba(255, 255, 255, 0.3);
          color: #ffffff;
        }
        .banner-badge-circle {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
        }
        .metrics-grid-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 16px;
        }
        .stat-widget {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: var(--shadow-sm);
        }
        .widget-icon-box {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .widget-icon-box.blue { background: #EFF6FF; color: var(--color-secondary); }
        .widget-icon-box.green { background: #ECFDF5; color: var(--color-success); }
        .widget-icon-box.indigo { background: #EEF2FF; color: #4F46E5; }
        .widget-icon-box.purple { background: #FAF5FF; color: #9333EA; }
        .widget-icon-box.amber { background: #FFFBEB; color: var(--color-warning); }

        .widget-number {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1.1;
        }
        .widget-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-text-muted);
        }
        .action-panels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }
        .panel-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 28px;
          box-shadow: var(--shadow-sm);
        }
        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .panel-header h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--color-primary);
        }
        .panel-link {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-secondary);
        }
        .panel-card p {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 18px;
        }
        .spec-check-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.8125rem;
          color: var(--color-text-main);
        }
        .chips-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .cfg-callout {
          background: var(--color-background);
          padding: 12px 16px;
          border-radius: var(--radius-md);
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          color: var(--color-text-main);
        }
      `}</style>
    </div>
  )
}
