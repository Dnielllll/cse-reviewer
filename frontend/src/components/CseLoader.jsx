import React, { useState, useEffect } from 'react';

const STUDY_TIPS = [
  "Tip: In Numerical Reasoning, eliminate choices that are far from your quick estimate first.",
  "Tip: Read Philippine Constitution questions thoroughly before selecting an answer.",
  "Tip: In Verbal Ability, look for context clues within the sentence itself.",
  "Tip: Budget your time wisely across sections so you have ample time for every subject."
];

const LOADING_STAGES = [
  { threshold: 25, text: "Preparing Verbal & Analytical modules..." },
  { threshold: 55, text: "Loading Numerical Reasoning drills..." },
  { threshold: 85, text: "Loading Philippine Constitution & General Info..." },
  { threshold: 100, text: "Ready for your review session!" }
];

export default function CseLoader({ onComplete }) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  // 1. Natural Randomized Blinking (with occasional double-blink)
  useEffect(() => {
    let blinkTimeout;
    let resetTimeout;

    const triggerBlink = () => {
      setIsBlinking(true);

      // Gaano katagal nakapikit (140ms)
      resetTimeout = setTimeout(() => {
        setIsBlinking(false);

        // 25% chance na mag-double blink
        if (Math.random() < 0.25) {
          setTimeout(() => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 120);
          }, 160);
        }
      }, 140);

      // Susunod na kurap (every 2.2s to 4.5s)
      const nextBlinkIn = Math.random() * 2300 + 2200;
      blinkTimeout = setTimeout(triggerBlink, nextBlinkIn);
    };

    blinkTimeout = setTimeout(triggerBlink, 1800);

    return () => {
      clearTimeout(blinkTimeout);
      clearTimeout(resetTimeout);
    };
  }, []);

  // 2. Simulated Progress Bar
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (onComplete) setTimeout(onComplete, 500);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + increment, 100);
      });
    }, 250);

    return () => clearInterval(interval);
  }, [onComplete]);

  // 3. Rotating Study Tips
  useEffect(() => {
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % STUDY_TIPS.length);
    }, 3500);
    return () => clearInterval(tipInterval);
  }, []);

  // Manual wink/smile kapag ni-click ang mascot
  const handleMascotClick = () => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 350);
  };

  const currentStage =
    LOADING_STAGES.find((stage) => progress <= stage.threshold)?.text ||
    LOADING_STAGES[LOADING_STAGES.length - 1].text;

  return (
    <div className="cse-loader-overlay">
      {/* Custom Keyframes para sa idle motion ng bawat layer */}
      <style>{`
        .cse-loader-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 50%, #e0e7ff 100%);
          padding: 24px;
          user-select: none;
          z-index: 999999;
          animation: cseFadeIn 0.3s ease;
        }

        @keyframes cseFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-6px) scale(1.015); }
        }
        @keyframes headBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(1deg); }
        }
        @keyframes bookSway {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(-0.8deg); }
        }
        @keyframes sparkTwinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.95); }
        }
        .anim-bg { animation: floatSlow 4.5s ease-in-out infinite; }
        .anim-head { animation: headBob 3s ease-in-out infinite; }
        .anim-book { animation: bookSway 3.2s ease-in-out infinite; }
        .anim-spark { animation: sparkTwinkle 2.2s ease-in-out infinite; }

        .cse-loader-card {
          width: 100%;
          max-width: 440px;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 20px 45px rgba(30, 58, 138, 0.15);
          border-radius: 28px;
          padding: 36px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .cse-mascot-stage {
          position: relative;
          width: 230px;
          height: 230px;
          cursor: pointer;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cse-mascot-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
        }

        .layer-fade {
          transition: opacity 0.08s ease-in-out;
        }

        .cse-loader-title {
          font-size: 1.28rem;
          font-weight: 800;
          color: #1e293b;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .cse-loader-stage-text {
          font-size: 0.875rem;
          font-weight: 600;
          color: #2563eb;
          margin-top: 6px;
          margin-bottom: 0;
          min-height: 22px;
          transition: all 0.2s ease;
        }

        .cse-progress-container {
          width: 100%;
          margin-top: 20px;
        }

        .cse-progress-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.775rem;
          font-weight: 700;
          color: #64748b;
          margin-bottom: 8px;
        }

        .cse-progress-track {
          width: 100%;
          height: 10px;
          background: #e2e8f0;
          border-radius: 9999px;
          overflow: hidden;
          padding: 2px;
        }

        .cse-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6 0%, #4f46e5 100%);
          border-radius: 9999px;
          transition: width 0.3s ease-out;
        }

        .cse-tip-box {
          margin-top: 22px;
          width: 100%;
          background: #f0f7ff;
          border: 1px solid #dbeafe;
          border-radius: 16px;
          padding: 12px 16px;
          text-align: left;
        }

        .cse-tip-text {
          font-size: 0.8125rem;
          color: #475569;
          line-height: 1.55;
          margin: 0;
        }
      `}</style>

      {/* Glassmorphism Card Container */}
      <div className="cse-loader-card">
        {/* Mascot Layered Stage */}
        <div
          onClick={handleMascotClick}
          title="I-click para kumindat!"
          className="cse-mascot-stage"
        >
          {/* Layer 1: Cloud & Shadow Backdrop */}
          <img
            src="/assets/owl/background parts.png"
            alt="Backdrop"
            className="cse-mascot-layer anim-bg"
          />

          {/* Layer 2: Owl Body & Feet */}
          <img
            src="/assets/owl/body parts.png"
            alt="Body"
            className="cse-mascot-layer"
          />

          {/* Layer 3: Book with Hands (DAPAT NASA ILALIM NG MUKHA PARA HINDI MATAKPAN ANG MUKHA) */}
          <img
            src="/assets/owl/book with hand parts.png"
            alt="Book"
            className="cse-mascot-layer anim-book"
          />

          {/* Layer 4A: Head (Open Eyes) - Naka-patong sa book */}
          <img
            src="/assets/owl/head parts.png"
            alt="Head Open"
            style={{ opacity: isBlinking ? 0 : 1 }}
            className="cse-mascot-layer anim-head layer-fade"
          />

          {/* Layer 4B: Head (Smiling/Blinking Eyes) */}
          <img
            src="/assets/owl/head smile parts.png"
            alt="Head Smile"
            style={{ opacity: isBlinking ? 1 : 0 }}
            className="cse-mascot-layer anim-head layer-fade"
          />

          {/* Layer 5: Graduation Toga Cap - Naka-patong sa ulo */}
          <img
            src="/assets/owl/toga parts.png"
            alt="Toga Cap"
            className="cse-mascot-layer anim-head"
          />

          {/* Layer 6: Sparkles - Pinaka-ibabaw */}
          <img
            src="/assets/owl/spark parts.png"
            alt="Sparkles"
            className="cse-mascot-layer anim-spark"
          />
        </div>

        {/* Title & Status */}
        <h2 className="cse-loader-title">
          Civil Service Exam Reviewer
        </h2>
        <p className="cse-loader-stage-text">
          {currentStage}
        </p>

        {/* Progress Bar */}
        <div className="cse-progress-container">
          <div className="cse-progress-labels">
            <span>Loading Reviewer</span>
            <span>{progress}%</span>
          </div>
          <div className="cse-progress-track">
            <div
              className="cse-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Rotating CSE Study Tip */}
        <div className="cse-tip-box">
          <p className="cse-tip-text">
            {STUDY_TIPS[tipIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}
