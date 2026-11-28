import React from 'react'

export default function PageLoadingOverlay() {
  return (
    <div className="page-loader-backdrop" role="status" aria-live="polite">
      <div className="page-loader-box">
        <div className="loader-mascot-pulse">
          <img
            src="/assets/home-pet.png"
            alt="Loading..."
            className="loader-mascot-img"
          />
        </div>

        <div className="loader-spinner-ring"></div>

        <h3 className="loader-title">Loading Module...</h3>
        <p className="loader-subtitle">Preparing questions and review materials, please wait.</p>

        <div className="loader-progress-track">
          <div className="loader-progress-bar"></div>
        </div>
      </div>

      <style>{`
        .page-loader-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(11, 31, 77, 0.65);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.25s ease;
        }

        .page-loader-box {
          background: #ffffff;
          border-radius: 24px;
          padding: 36px 32px 30px;
          width: 100%;
          max-width: 380px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: 0 20px 45px rgba(11, 31, 77, 0.25);
          border: 1px solid #DBEAFE;
          animation: popUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .loader-mascot-pulse {
          width: 90px;
          height: 90px;
          margin-bottom: 14px;
          animation: mascotBob 1.8s ease-in-out infinite;
          filter: drop-shadow(0 8px 16px rgba(37, 99, 235, 0.22));
        }

        .loader-mascot-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .loader-spinner-ring {
          width: 34px;
          height: 34px;
          border: 3.5px solid #DBEAFE;
          border-top: 3.5px solid #2563EB;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-bottom: 16px;
        }

        .loader-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0B1F4D;
          margin: 0 0 6px 0;
        }

        .loader-subtitle {
          font-size: 0.85rem;
          color: #64748B;
          margin: 0 0 20px 0;
          line-height: 1.45;
        }

        .loader-progress-track {
          width: 100%;
          height: 6px;
          background: #EEF4FF;
          border-radius: 999px;
          overflow: hidden;
          position: relative;
        }

        .loader-progress-bar {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #2563EB, #60A5FA);
          border-radius: 999px;
          animation: fillProgress 5s linear forwards;
        }

        @keyframes fillProgress {
          0% { width: 0%; }
          15% { width: 20%; }
          45% { width: 55%; }
          75% { width: 85%; }
          100% { width: 100%; }
        }

        @keyframes mascotBob {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-7px) scale(1.04); }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes popUp {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
