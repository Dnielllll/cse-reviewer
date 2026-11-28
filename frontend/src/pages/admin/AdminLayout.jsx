import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Sliders,
  BarChart3,
  Shield,
  LogOut,
  Search,
} from '../../components/ui/Icons'

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [adminUser, setAdminUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('cse_admin_token')
    if (!token) {
      navigate('/admin/login')
      return
    }
    const stored = localStorage.getItem('cse_admin_user')
    if (stored) {
      try {
        setAdminUser(JSON.parse(stored))
      } catch (e) {}
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('cse_admin_token')
    localStorage.removeItem('cse_admin_user')
    navigate('/admin/login')
  }

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Reviewer Editions', path: '/admin/reviewers', icon: BookOpen },
    { label: 'Question Bank', path: '/admin/questions', icon: FileText },
    { label: 'Configurations', path: '/admin/configs', icon: Sliders },
    { label: 'Attempt Reports', path: '/admin/reports', icon: BarChart3 },
  ]

  return (
    <div className="admin-shell">
      {/* Left Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon-box">
            <Shield width="20" height="20" />
          </div>
          <div className="brand-title-box">
            <h3>CSE Hub</h3>
            <span>Admin Console</span>
          </div>
        </div>

        <nav className="sidebar-menu">
          <div className="nav-group-caption">EXAMINATION MANAGEMENT</div>
          <ul className="nav-items-list">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-button-link ${isActive ? 'is-active' : ''}`}
                  >
                    <Icon width="17" height="17" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="nav-group-caption" style={{ marginTop: '24px' }}>PLATFORM</div>
          <ul className="nav-items-list">
            <li>
              <Link to="/" className="nav-button-link">
                <BookOpen width="17" height="17" />
                <span>Public Web App</span>
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="nav-button-link logout-trigger">
                <LogOut width="17" height="17" />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* User Card */}
        <div className="sidebar-user-card">
          <div className="user-avatar-circle">AD</div>
          <div className="user-text-col">
            <span className="user-handle">{adminUser?.username || 'admin'}</span>
            <span className="user-badge">Super Admin</span>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="admin-main-viewport">
        <header className="admin-topbar">
          <div className="topbar-search-box">
            <Search width="16" height="16" className="text-muted" />
            <input
              type="text"
              placeholder="Search reviewer modules, questions, topics..."
              className="search-bare-input"
            />
          </div>

          <div className="topbar-user-actions">
            <span className="active-pill">● System Online</span>
            <span className="email-chip">{adminUser?.email || 'admin@civilservicehub.ph'}</span>
          </div>
        </header>

        <main className="admin-body">
          <Outlet />
        </main>
      </div>

      <style>{`
        .admin-shell {
          display: flex;
          min-height: 100vh;
          background-color: var(--color-background);
        }
        .admin-sidebar {
          width: 260px;
          background: #ffffff;
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          position: sticky;
          top: 0;
          height: 100vh;
          padding: 24px 16px;
        }
        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 8px 20px;
          border-bottom: 1px solid var(--color-border);
          margin-bottom: 24px;
        }
        .brand-icon-box {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background: var(--color-primary);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .brand-title-box h3 {
          font-size: 1rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1.1;
        }
        .brand-title-box span {
          font-size: 0.6875rem;
          font-weight: 700;
          color: var(--color-secondary);
        }
        .sidebar-menu {
          flex-grow: 1;
          overflow-y: auto;
        }
        .nav-group-caption {
          font-size: 0.6875rem;
          font-weight: 700;
          color: var(--color-text-light);
          letter-spacing: 0.08em;
          padding: 0 10px;
          margin-bottom: 8px;
        }
        .nav-items-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .nav-button-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 9px 12px;
          border-radius: var(--radius-md);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--color-text-muted);
          transition: all var(--transition);
          width: 100%;
          border: none;
          background: transparent;
          text-align: left;
        }
        .nav-button-link:hover {
          background: #F1F5F9;
          color: var(--color-text-main);
        }
        .nav-button-link.is-active {
          background: #EFF6FF;
          color: var(--color-secondary);
          font-weight: 700;
        }
        .logout-trigger:hover {
          color: var(--color-danger);
          background: var(--color-danger-subtle);
        }
        .sidebar-user-card {
          border-top: 1px solid var(--color-border);
          padding-top: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .user-avatar-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--color-primary);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .user-text-col {
          display: flex;
          flex-direction: column;
        }
        .user-handle {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--color-text-main);
        }
        .user-badge {
          font-size: 0.6875rem;
          color: var(--color-text-muted);
        }
        .admin-main-viewport {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }
        .admin-topbar {
          height: 64px;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
        }
        .topbar-search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--color-background);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
          padding: 6px 14px;
          width: 340px;
        }
        .search-bare-input {
          border: none;
          background: transparent;
          font-size: 0.8125rem;
          outline: none;
          width: 100%;
        }
        .topbar-user-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .active-pill {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-success);
        }
        .email-chip {
          font-size: 0.75rem;
          background: var(--color-background);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          color: var(--color-text-muted);
        }
        .admin-body {
          padding: 32px;
          flex-grow: 1;
        }
        @media (max-width: 900px) {
          .admin-sidebar { width: 70px; padding: 16px 8px; }
          .brand-title-box, .nav-group-caption, .nav-button-link span, .user-text-col { display: none; }
          .admin-topbar { padding: 0 16px; }
          .topbar-search-box { width: 200px; }
        }
      `}</style>
    </div>
  )
}
