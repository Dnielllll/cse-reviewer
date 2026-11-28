export default function Modal({ isOpen, onClose, title, children, footer, maxWidth = 480 }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="modal-box" style={{ maxWidth }}>
        {title && (
          <div className="modal-header">
            <div className="modal-title-row">
              <h3 className="modal-title">{title}</h3>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>
          </div>
        )}
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 24px;
          box-sizing: border-box;
          animation: modalFadeIn 0.2s ease-out;
        }
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .modal-box {
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0,0,0,0.05);
          width: 100%;
          overflow: hidden;
          animation: modalSlideUp 0.25s ease-out;
        }
        .modal-header {
          padding: 20px 24px 0;
        }
        .modal-body {
          padding: 20px 24px;
        }
        .modal-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--color-border, #e5e7eb);
        }
        .modal-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--color-border, #e5e7eb);
        }
        .modal-title {
          font-size: 1.1875rem;
          font-weight: 700;
          color: var(--color-text-dark, #1f2937);
        }
        .modal-close {
          background: var(--color-background, #f9fafb);
          border: 1px solid var(--color-border, #e5e7eb);
          color: var(--color-text-gray, #6b7280);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          font-size: 0.8125rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .modal-close:hover {
          background: var(--color-border, #e5e7eb);
          color: var(--color-text-dark, #1f2937);
        }
      `}</style>
    </div>
  )
}
