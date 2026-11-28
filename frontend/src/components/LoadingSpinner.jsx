export default function LoadingSpinner({ size = 36, text = 'Loading...' }) {
  return (
    <div className="spinner-wrap">
      <div
        className="spinner"
        style={{ width: size, height: size, borderWidth: size / 8 }}
      />
      {text && <p className="spinner-text">{text}</p>}

      <style>{`
        .spinner-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 40px;
        }
        .spinner {
          border-style: solid;
          border-color: var(--color-border);
          border-top-color: var(--color-secondary);
          border-radius: 50%;
          animation: spin 0.75s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner-text {
          color: var(--color-text-gray);
          font-size: 0.9375rem;
        }
      `}</style>
    </div>
  )
}
