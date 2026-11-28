import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminApi } from '../../services/api'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [passcode, setPasscode] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Secret passcode to reveal the admin portal
  // Can be configured via VITE_ADMIN_SECRET in Vercel environment variables, or defaults to 2027
  const ADMIN_SECRET_CODE = import.meta.env.VITE_ADMIN_SECRET || '2027'

  const handleUnlock = (e) => {
    e.preventDefault()
    if (passcode.trim() === ADMIN_SECRET_CODE) {
      setIsUnlocked(true)
      setError(null)
    } else {
      setError('Invalid Access Key. Access Denied.')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username || !password) {
      setError('Please enter both username and password.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const res = await adminApi.login({ username, password })
      if (res.data?.success && res.data.data?.token) {
        localStorage.setItem('cse_admin_token', res.data.data.token)
        localStorage.setItem('cse_admin_user', JSON.stringify(res.data.data.admin))
        navigate('/admin/dashboard')
      } else {
        setError(res.data?.message || 'Invalid username or password.')
      }
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || 'Login failed. Please verify credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="login-card">
        {!isUnlocked ? (
          /* Step 1: Hidden Access Key Gate */
          <div className="secret-gate">
            <div className="login-header">
              <div className="lock-icon-badge">🔒</div>
              <h2>Protected Portal</h2>
              <p>Enter the master security key to unlock the administrative login gateway.</p>
            </div>

            {error && (
              <div className="alert alert-error" style={{ marginBottom: '20px' }}>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleUnlock} className="login-form">
              <div className="form-group">
                <label>Security Access Code</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter secret access key"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block submit-login-btn">
                Unlock Portal →
              </button>
            </form>
          </div>
        ) : (
          /* Step 2: Real Admin Login */
          <div>
            <div className="login-header">
              <div className="logo-badge">CSE Hub</div>
              <h2>Administrator Portal</h2>
              <p>Sign in to manage reviewer editions, examination questions, and platform reports.</p>
            </div>

            {error && (
              <div className="alert alert-error" style={{ marginBottom: '20px' }}>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block submit-login-btn"
                disabled={loading}
              >
                {loading ? 'Authenticating...' : 'Sign In to Admin Panel →'}
              </button>
            </form>
          </div>
        )}
      </div>

      <style>{`
        .admin-login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          background: #0B1F4D;
          background: radial-gradient(circle at top right, #1E3A8A, #0B1F4D);
        }
        .login-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 24px;
          padding: 40px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        }
        .login-header {
          text-align: center;
          margin-bottom: 28px;
        }
        .lock-icon-badge {
          font-size: 2.5rem;
          margin-bottom: 12px;
        }
        .logo-badge {
          font-size: 1.25rem;
          font-weight: 800;
          color: #2563EB;
          margin-bottom: 12px;
        }
        .login-header h2 {
          font-size: 1.55rem;
          font-weight: 800;
          color: #0B1F4D;
          margin-bottom: 8px;
        }
        .login-header p {
          color: #64748B;
          font-size: 0.875rem;
          line-height: 1.5;
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          text-align: left;
        }
        .form-group label {
          font-size: 0.8125rem;
          font-weight: 700;
          color: #334155;
        }
        .input-field {
          padding: 12px 14px;
          border-radius: 12px;
          border: 1.5px solid #CBD5E1;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .input-field:focus {
          border-color: #2563EB;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }
        .submit-login-btn {
          margin-top: 6px;
          padding: 13px;
          font-weight: 700;
          border-radius: 12px;
        }
      `}</style>
    </div>
  )
}
