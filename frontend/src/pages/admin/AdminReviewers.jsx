import { useState, useEffect } from 'react'
import { adminApi } from '../../services/api'
import LoadingSpinner from '../../components/LoadingSpinner'
import Modal from '../../components/Modal'

export default function AdminReviewers() {
  const [reviewers, setReviewers] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ title: '', year: 2028, description: '', is_active: 1 })
  const [saving, setSaving] = useState(false)

  const fetchReviewers = () => {
    setLoading(true)
    adminApi.getReviewers()
      .then((res) => {
        if (res.data?.success) setReviewers(res.data.data)
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchReviewers()
  }, [])

  const handleOpenAdd = () => {
    setEditingId(null)
    setForm({ title: '', year: 2028, description: '', is_active: 1 })
    setModalOpen(true)
  }

  const handleOpenEdit = (rev) => {
    setEditingId(rev.id)
    setForm({
      title: rev.title,
      year: rev.year,
      description: rev.description || '',
      is_active: rev.is_active
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingId) {
        await adminApi.updateReviewer(editingId, form)
      } else {
        await adminApi.createReviewer(form)
      }
      setModalOpen(false)
      fetchReviewers()
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || 'Failed to save reviewer edition.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this reviewer edition and all its associated levels and configs?')) {
      return
    }
    try {
      await adminApi.deleteReviewer(id)
      fetchReviewers()
    } catch (err) {
      console.error(err)
      alert('Failed to delete reviewer.')
    }
  }

  return (
    <div className="admin-reviewers-page">
      <div className="page-header">
        <div>
          <h2>Reviewer Editions Management</h2>
          <p>Add, update, or retire Civil Service Examination reviewer packages.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          + Add New Reviewer Edition
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Title & Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviewers.map((rev) => (
                <tr key={rev.id}>
                  <td>
                    <span className="year-pill">{rev.year}</span>
                  </td>
                  <td>
                    <div className="rev-title">{rev.title}</div>
                    <div className="rev-desc">{rev.description}</div>
                  </td>
                  <td>
                    <span className={`status-pill ${rev.is_active ? 'active' : 'inactive'}`}>
                      {rev.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-outline btn-sm" onClick={() => handleOpenEdit(rev)}>
                        Edit
                      </button>
                      <button className="btn btn-danger-outline btn-sm" onClick={() => handleDelete(rev.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingId ? 'Edit Reviewer Edition' : 'Add New Reviewer Edition'}
        >
          <form onSubmit={handleSave} className="modal-form">
            <div className="form-group">
              <label>Reviewer Title</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. 2028 CS Exam Reviewer Master Edition"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Examination Year</label>
              <input
                type="number"
                className="input-field"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: parseInt(e.target.value, 10) })}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                className="input-field"
                rows="4"
                placeholder="Brief summary of coverage and practice sets..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                className="input-field"
                value={form.is_active}
                onChange={(e) => setForm({ ...form, is_active: parseInt(e.target.value, 10) })}
              >
                <option value={1}>Active</option>
                <option value={0}>Inactive</option>
              </select>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Update Reviewer' : 'Create Edition'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      <style>{`
        .admin-reviewers-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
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
        .table-card {
          background: var(--color-card);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow-x: auto;
          box-shadow: var(--shadow-sm);
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-table th {
          background: var(--color-background);
          padding: 14px 18px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--color-text-gray);
          border-bottom: 1px solid var(--color-border);
        }
        .admin-table td {
          padding: 16px 18px;
          border-bottom: 1px solid var(--color-border);
          font-size: 0.875rem;
          vertical-align: middle;
        }
        .year-pill {
          background: #DBEAFE;
          color: var(--color-secondary);
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
        }
        .rev-title {
          font-weight: 700;
          color: var(--color-primary);
        }
        .rev-desc {
          font-size: 0.8125rem;
          color: var(--color-text-gray);
          margin-top: 4px;
        }
        .status-pill {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: var(--radius-full);
        }
        .status-pill.active {
          background: #DCFCE7;
          color: #166534;
        }
        .status-pill.inactive {
          background: #FEE2E2;
          color: #991B1B;
        }
        .actions-cell {
          display: flex;
          gap: 8px;
        }
        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 10px;
        }
      `}</style>
    </div>
  )
}
