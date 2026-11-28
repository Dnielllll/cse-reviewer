import { useEffect, useState } from 'react'

export default function AnimatedOwlMascot({ className = '', style = {} }) {
  const [speechBubble, setSpeechBubble] = useState(null)
  const [isJumping, setIsJumping] = useState(false)
  const [isSmiling, setIsSmiling] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Natural periodic blinking / happy eye squint
  useEffect(() => {
    let blinkTimeout
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2200
      blinkTimeout = setTimeout(() => {
        setIsSmiling(true)
        setTimeout(() => {
          setIsSmiling(false)
          scheduleBlink()
        }, 260)
      }, delay)
    }
    scheduleBlink()
    return () => clearTimeout(blinkTimeout)
  }, [])

  const handleClick = () => {
    const cheers = [
      'You can do it! 🎓',
      'Future Civil Service Passer! ⭐',
      'Keep reviewing and practicing! 📚',
      'Aim for 80%+ passing score! 🏆',
      'Best of luck on your exam! ✨',
      'Your dream career awaits! 🏅',
    ]
    setSpeechBubble(cheers[Math.floor(Math.random() * cheers.length)])
    setIsJumping(true)
    setIsSmiling(true)
    setTimeout(() => setIsJumping(false), 600)
    setTimeout(() => setIsSmiling(false), 1400)
    setTimeout(() => setSpeechBubble(null), 2800)
  }

  const showSmileFace = isSmiling || isHovered

  return (
    <div
      className={`owl-wrap ${isJumping ? 'owl-jump' : ''} ${className}`}
      style={style}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="img"
      aria-label="Civil Service Owl Mascot"
      title="Tap me!"
    >
      {speechBubble && (
        <div className="owl-bubble">
          {speechBubble}
          <div className="owl-bubble-arrow" />
        </div>
      )}

      <div className="owl-stage">
        {/* Layer 1: Soft clouds & ground shadow */}
        <img
          src="/assets/owl/background parts.png"
          alt=""
          className="owl-layer owl-bg-layer"
          draggable={false}
        />

        {/* Layer 1 (Bottom): Owl body & feet */}
        <div className="owl-layer owl-body-pos" style={{ zIndex: 2 }}>
          <img
            src="/assets/owl/body parts.png"
            alt=""
            className="owl-layer owl-body-layer"
            draggable={false}
          />
        </div>

        {/* Layer 2 & 3: Toga (behind head, zIndex 1) + Head (zIndex 3, tilted -8deg) */}
        <div className="owl-layer owl-head-pos" style={{ zIndex: 3 }}>
          <div className="owl-layer owl-head-group">
            <img
              src="/assets/owl/toga parts.png"
              alt=""
              className="owl-layer owl-toga-layer"
              style={{ zIndex: 1 }}
              draggable={false}
            />
            <img
              src="/assets/owl/head parts.png"
              alt="Civil Service Owl Mascot"
              className={`owl-layer owl-face ${showSmileFace ? 'owl-face-hidden' : ''}`}
              style={{ zIndex: 3 }}
              draggable={false}
            />
            <img
              src="/assets/owl/head smile parts.png"
              alt=""
              className={`owl-layer owl-face ${showSmileFace ? '' : 'owl-face-hidden'}`}
              style={{ zIndex: 3 }}
              draggable={false}
            />
          </div>
        </div>

        {/* Layer 4 (Top): Book & hands */}
        <div className="owl-layer owl-book-pos" style={{ zIndex: 4 }}>
          <img
            src="/assets/owl/book with hand parts.png"
            alt=""
            className="owl-layer owl-book-layer"
            draggable={false}
          />
        </div>

        {/* Layer 5: Twinkling sparkles */}
        <img
          src="/assets/owl/spark parts.png"
          alt=""
          className="owl-layer owl-spark-layer"
          draggable={false}
        />
      </div>

      <style>{`
        .owl-wrap {
          position: relative;
          display: inline-block;
          aspect-ratio: 1 / 1;
          cursor: pointer;
          user-select: none;
          animation: owlFloat 3.6s ease-in-out infinite;
          filter: drop-shadow(0 12px 28px rgba(37,99,235,0.18));
          transition: filter 0.25s ease;
        }
        .owl-wrap:hover {
          filter: drop-shadow(0 18px 36px rgba(37,99,235,0.28)) brightness(1.03);
        }
        .owl-stage {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .owl-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
        }
        .owl-bg-layer {
          animation: owlBgPulse 4.5s ease-in-out infinite;
        }
        .owl-body-pos {
          transform: translateY(6%) scale(0.78);
          transform-origin: 50% 80%;
        }
        .owl-body-layer {
          transform-origin: 50% 82%;
          animation: owlBreathe 3.2s ease-in-out infinite;
        }
        .owl-head-pos {
          transform: translateY(-20%) scale(0.67);
          transform-origin: 50% 50%;
        }
        .owl-head-group {
          transform-origin: 50% 62%;
          animation: owlHeadTilt 4.2s ease-in-out infinite;
        }
        .owl-book-pos {
          transform: translateY(10%) scale(0.76);
          transform-origin: 50% 50%;
        }
        .owl-book-layer {
          transform-origin: 50% 70%;
          animation: owlBookTilt 3.6s ease-in-out infinite;
        }
        .owl-toga-layer {
          transform-origin: 55% 28%;
          animation: owlTogaBob 4.2s ease-in-out infinite;
        }
        .owl-spark-layer {
          transform-origin: 50% 50%;
          animation: owlSparkle 2.4s ease-in-out infinite;
        }
        .owl-face {
          opacity: 1;
          transition: opacity 0.08s ease;
        }
        .owl-face-hidden {
          opacity: 0;
        }

        @keyframes owlFloat {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-9px); }
        }
        @keyframes owlBreathe {
          0%, 100% { transform: scale(1, 1); }
          50%      { transform: scale(1.015, 0.985); }
        }
        @keyframes owlBookTilt {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-3px) rotate(1.2deg); }
        }
        @keyframes owlHeadTilt {
          0%, 100% { transform: rotate(-9.5deg) translateY(0px); }
          50%      { transform: rotate(-6deg) translateY(-2px); }
        }
        @keyframes owlTogaBob {
          0%, 100% { transform: rotate(-8deg) translateY(0px); }
          50%      { transform: rotate(-5.5deg) translateY(-2.5px); }
        }
        @keyframes owlSparkle {
          0%, 100% { opacity: 0.72; transform: scale(0.98); }
          50%      { opacity: 1;    transform: scale(1.04); }
        }
        @keyframes owlBgPulse {
          0%, 100% { transform: scale(1); opacity: 0.92; }
          50%      { transform: scale(1.02); opacity: 1; }
        }

        .owl-jump {
          animation: owlJump 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
        }
        @keyframes owlJump {
          0%   { transform: translateY(0) scale(1); }
          35%  { transform: translateY(-22px) scale(1.06, 0.94); }
          68%  { transform: translateY(4px) scale(0.96, 1.04); }
          100% { transform: translateY(0) scale(1); }
        }

        .owl-bubble {
          position: absolute;
          top: -34px;
          left: 50%;
          transform: translateX(-50%);
          background: #fff;
          color: #1E3A8A;
          font-size: 0.82rem;
          font-weight: 800;
          padding: 6px 16px;
          border-radius: 9999px;
          white-space: nowrap;
          box-shadow: 0 6px 20px rgba(37,99,235,0.22);
          border: 1.5px solid #BFDBFE;
          z-index: 20;
          pointer-events: none;
          animation: bubblePop 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        .owl-bubble-arrow {
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          border-left: 6px solid transparent;
          border-right: 6px solid transparent;
          border-top: 6px solid #fff;
        }
        @keyframes bubblePop {
          0%   { transform: translateX(-50%) scale(0.6); opacity: 0; }
          100% { transform: translateX(-50%) scale(1);   opacity: 1; }
        }
      `}</style>
    </div>
  )
}
