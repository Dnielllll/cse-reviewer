import { useState, useEffect } from 'react'
import { adminApi } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function AdminConfigs() {
  const [configs, setConfigs] = useState([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState(null)

  const fetchConfigs = () => {
    setLoading(true)
    adminApi.getConfigs()
      .then((res) => {
        if (res.data?.success) setConfigs(res.data.data)
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchConfigs()
  }, [])

  const handleUpdate = async (cfg) => {
    setSavingId(cfg.id)
    try {
      await adminApi.updateConfig(cfg.id, {
        total_questions: cfg.total_questions,
        time_limit_minutes: cfg.time_limit_minutes,
        passing_percentage: cfg.passing_percentage,
        is_active: cfg.is_active
      })
      alert('Examination configuration saved.')
    } catch (err) {
      console.error(err)
      alert('Failed to update config.')
    } finally {
      setSavingId(null)
    }
  }

  const handleChange = (id, field, value) => {
    setConfigs((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    )
  }

  return (
    <div className="admin-configs-page">
      <div className="page-header">
        <h2>Examination Parameters & Benchmarks</h2>
        <p>Configure question counts, countdown durations, and passing thresholds.</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="configs-grid">
          {configs.map((c) => (
            <div key={c.id} className="config-card">
              <div className="config-head">
                <span className="cfg-badge">Config #{c.id}</span>
                <h4>{c.reviewer_title || 'Reviewer Edition'}</h4>
                <p>{c.level_name} • {c.subject_name || 'Comprehensive Mock'}</p>
              </div>

              <div className="config-fields">
                <div className="form-group">
                  <label>Items (Total Questions)</label>
                  <input
                    type="number"
                    className="input-field"
                    value={c.total_questions}
                    onChange={(e) => handleChange(c.id, 'total_questions', parseInt(e.target.value, 10))}
                  />
                </div>

                <div className="form-group">
                  <label>Duration (Minutes)</label>
                  <input
                    type="number"
                    className="input-field"
                    value={c.time_limit_minutes}
                    onChange={(e) => handleChange(c.id, 'time_limit_minutes', parseInt(e.target.value, 10))}
                  />
                </div>

                <div className="form-group">
                  <label>Passing Score (%)</label>
                  <input
                    type="number"
                    step="0.5"
                    className="input-field"
                    value={c.passing_percentage}
                    onChange={(e) => handleChange(c.id, 'passing_percentage', parseFloat(e.target.value))}
                  />
                </div>
              </div>

              <div className="config-footer">
                <button
                  className="btn btn-primary btn-block"
                  onClick={() => handleUpdate(c)}
                  disabled={savingId === c.id}
                >
                  {savingId === c.id ? 'Saving...' : 'Save Configuration'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .admin-configs-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .page-header h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
        }
        .page-header p {
          color: var(--color-text-gray);
          font-size: 0.875rem;
        }
        .configs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }
        .config-card {
          background: var(--color-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-sm);
        }
        .config-head {
          margin-bottom: 20px;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 16px;
        }
        .cfg-badge {
          background: #EFF6FF;
          color: var(--color-secondary);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }
        .config-head h4 {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-top: 6px;
        }
        .config-head p {
          font-size: 0.8125rem;
          color: var(--color-text-gray);
        }
        .config-fields {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  )
}
