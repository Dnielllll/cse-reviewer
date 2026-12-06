import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AnimatedOwlMascot from '../components/AnimatedOwlMascot'
import ExamCountdownWidget from '../components/ExamCountdownWidget'
import CheatSheetModal from '../components/CheatSheetModal'

// Floating decoration SVGs matching the reference design
const SparkleDecor = ({ size = 20, color = '#93C5FD', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill={color} opacity="0.6"/>
  </svg>
)

const DiamondDecor = ({ size = 14, color = '#BFDBFE', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L22 12L12 22L2 12L12 2Z" fill={color} opacity="0.5"/>
  </svg>
)

const PlusDecor = ({ size = 16, color = '#93C5FD', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4V20M4 12H20" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
  </svg>
)

// Animated counter hook
function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function StatsCounter() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    const fallback = setTimeout(() => setVisible(true), 250)
    return () => {
      obs.disconnect()
      clearTimeout(fallback)
    }
  }, [])
  const q = useCountUp(912, 1600, visible)
  const r = useCountUp(3, 900, visible)
  const s = useCountUp(10, 1200, visible)
  const p = useCountUp(100, 1400, visible)
  return (
    <div ref={ref} className="hero-stats-bar">
      <div className="hero-stat-item">
        <span className="hero-stat-num">{q.toLocaleString()}</span>
        <span className="hero-stat-label">Verified Questions</span>
      </div>
      <div className="hero-stat-divider" />
      <div className="hero-stat-item">
        <span className="hero-stat-num">{r}</span>
        <span className="hero-stat-label">Reviewer Editions</span>
      </div>
      <div className="hero-stat-divider" />
      <div className="hero-stat-item">
        <span className="hero-stat-num">{s}</span>
        <span className="hero-stat-label">Subject Areas</span>
      </div>
      <div className="hero-stat-divider" />
      <div className="hero-stat-item">
        <span className="hero-stat-num">{p}%</span>
        <span className="hero-stat-label">Free Forever</span>
      </div>
    </div>
  )
}

export default function LandingPage() {
  const navigate = useNavigate()
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false)

  return (
    <div className="landing-page">
      {/* =================== HERO SECTION =================== */}
      <section className="hero-section">
        {/* Floating decorations */}
        <SparkleDecor size={28} color="#FBBF24" style={{ position: 'absolute', top: '10%', left: '38%' }} />
        <SparkleDecor size={18} color="#93C5FD" style={{ position: 'absolute', top: '45%', left: '8%' }} />
        <SparkleDecor size={22} color="#FBBF24" style={{ position: 'absolute', top: '15%', right: '32%' }} />
        <DiamondDecor size={18} color="#BFDBFE" style={{ position: 'absolute', top: '18%', left: '50%' }} />
        <DiamondDecor size={14} color="#C7D2FE" style={{ position: 'absolute', top: '55%', left: '35%' }} />
        <PlusDecor size={18} color="#93C5FD" style={{ position: 'absolute', top: '25%', left: '4%' }} />
        <PlusDecor size={16} color="#93C5FD" style={{ position: 'absolute', top: '22%', right: '28%' }} />

        <div className="container hero-container">
          {/* Official CSE Countdown Timer Widget */}
          <ExamCountdownWidget />

          <div className="hero-top-row">
            {/* Left: Content */}
            <div className="hero-content">
              {/* Headline & Mobile Mascot Row */}
              <div className="hero-headline-row">
                <div className="hero-text-col">
                  <div className="hero-pill-badge">
                    <span>Official 2026 – 2027 CSE Syllabus</span>
                  </div>
                  <h1 className="hero-headline">
                    Civil Service<br />
                    <span className="headline-blue">Reviewer Hub</span>
                  </h1>
                </div>

                {/* Mobile Mascot: sits right next to "Civil Service Reviewer Hub" text */}
                <div className="hero-owl-mobile-wrap hide-desktop">
                  <AnimatedOwlMascot className="hero-animated-mascot-mobile" />
                </div>
              </div>

              <p className="hero-subtext">
                Comprehensive online examination reviewer for the Philippine Civil Service Examination.
                Practice with real questions, timed simulation, and complete answer rationales.
              </p>
              <div className="hero-cta-group">
                <button
                  className="btn btn-primary btn-lg hero-btn-primary"
                  onClick={() => navigate('/reviewers')}
                >
                  <span className="play-triangle">▶</span>
                  <span>Start Reviewing Now →</span>
                </button>
                <Link to="/practice" className="btn hero-btn-outline btn-lg">
                  <span>Practice Mode</span>
                </Link>
                <button
                  type="button"
                  className="btn hero-btn-outline btn-lg"
                  onClick={() => setCheatSheetOpen(true)}
                >
                  <span>📚 Cheat Sheet</span>
                </button>
              </div>
            </div>

            {/* Right: Big Animated Owl Mascot (Desktop only) */}
            <div className="hero-owl-panel hide-mobile">
              <AnimatedOwlMascot className="hero-animated-mascot" />
            </div>
          </div>

          {/* Animated Stats Counter Bar */}
          <StatsCounter />

          {/* Bottom Card Container: "Choose How You Want to Study" */}
          <div className="study-card-container">
            <div className="study-card-header">
              <div className="study-card-title-row">
                <span className="study-card-star">⭐</span>
                <h3 className="study-card-title">Choose How You Want to Study</h3>
              </div>
              <p className="study-card-subtitle">
                Select a learning method designed for your preparation schedule and study style.
              </p>
            </div>

            <div className="study-mini-cards-grid">
              <div className="study-mini-card" onClick={() => navigate('/reviewers')}>
                <div className="mini-card-icon-box blue-bg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2"/>
                    <polygon points="10,8 16,12 10,16" fill="#2563EB" />
                  </svg>
                </div>
                <div className="mini-card-text">
                  <div className="mini-card-name">Full Simulation</div>
                  <div className="mini-card-desc">Take a complete exam experience.</div>
                </div>
              </div>

              <div className="study-mini-card" onClick={() => navigate('/reviewers')}>
                <div className="mini-card-icon-box cyan-bg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="#0284C7" strokeWidth="2" fill="#F0F9FF"/>
                    <polyline points="12 7 12 12 15 15" stroke="#0284C7" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="mini-card-text">
                  <div className="mini-card-name">Timed Exam</div>
                  <div className="mini-card-desc">Test your speed and accuracy.</div>
                </div>
              </div>

              <div className="study-mini-card" onClick={() => navigate('/practice')}>
                <div className="mini-card-icon-box green-bg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
                    <path d="M9 12L11 14L15 10" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="mini-card-text">
                  <div className="mini-card-name">Self-Paced</div>
                  <div className="mini-card-desc">Study at your own pace.</div>
                </div>
              </div>

              <div className="study-mini-card" onClick={() => navigate('/all-questions')}>
                <div className="mini-card-icon-box purple-bg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="4" width="16" height="16" rx="3" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2"/>
                    <line x1="8" y1="9" x2="16" y2="9" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="8" y1="13" x2="16" y2="13" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="8" y1="17" x2="12" y2="17" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="mini-card-text">
                  <div className="mini-card-name">Instant Keys</div>
                  <div className="mini-card-desc">View correct answers.</div>
                </div>
                <span className="mini-card-arrow">→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================== DETAILED STUDY MODES =================== */}
      <section className="container section-spacing">
        <div className="section-title-wrap">
          <span className="section-label">Tailored Preparation</span>
          <h2 className="section-heading">Detailed Mode Breakdown</h2>
          <p className="section-lead">Select a learning method designed for your preparation schedule and study style.</p>
        </div>

        <div className="study-modes-grid">
          <div className="mode-card featured">
            <div className="mode-top-bar">
              <span className="mode-chip chip-blue">Full Simulation</span>
              <span className="mode-status-dot">Timed Exam</span>
            </div>
            <h3 className="mode-title">Timed Mock Examination</h3>
            <p className="mode-desc">
              Experience the actual exam environment with timed questions, live countdown, automatic scoring, and comprehensive CSC passing benchmark analysis.
            </p>
            <div className="mode-highlights">
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Countdown timer & question navigator</span></div>
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Instant 80% passing grade score report</span></div>
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Full answer review with verified solutions</span></div>
            </div>
            <button className="btn btn-primary btn-block mode-action-btn" onClick={() => navigate('/reviewers')}>
              <span>Choose Exam Edition →</span>
            </button>
          </div>

          <div className="mode-card">
            <div className="mode-top-bar">
              <span className="mode-chip chip-green">Self-Paced</span>
              <span className="mode-status-dot">Instant Keys</span>
            </div>
            <h3 className="mode-title">Instant Practice Drill</h3>
            <p className="mode-desc">
              Study questions one-by-one with zero time pressure. Pick an answer and immediately reveal the verified answer key, rationale, and step-by-step solution.
            </p>
            <div className="mode-highlights">
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Immediate answer reveal & explanation</span></div>
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Eliminate wrong choices & bookmarking</span></div>
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Retake missed items anytime</span></div>
            </div>
            <button className="btn btn-primary btn-block mode-action-btn btn-secondary-theme" onClick={() => navigate('/practice')}>
              <span>Start Practice Mode →</span>
            </button>
          </div>

          <div className="mode-card">
            <div className="mode-top-bar">
              <span className="mode-chip chip-amber">712 Questions</span>
              <span className="mode-status-dot">Full Library</span>
            </div>
            <h3 className="mode-title">Comprehensive Question Bank</h3>
            <p className="mode-desc">
              Browse and conquer all 712 verified Civil Service exam questions. Jump between items with the navigator, filter saved bookmarks, and take notes.
            </p>
            <div className="mode-highlights">
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Complete 712-item verified syllabus</span></div>
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Filtered view for bookmarked items</span></div>
              <div className="mode-hl-item"><span className="hl-check">✔</span><span>Built-in scratchpad note taker</span></div>
            </div>
            <button className="btn btn-primary btn-block mode-action-btn btn-tertiary-theme" onClick={() => navigate('/all-questions')}>
              <span>Browse All Questions →</span>
            </button>
          </div>
        </div>
      </section>

      {/* =================== SUBJECT PILLARS =================== */}
      <section className="pillars-section">
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-label">Official Curriculum</span>
            <h2 className="section-heading">CSC Core Subject Coverage</h2>
            <p className="section-lead">Every question is calibrated against the official Civil Service Commission syllabus.</p>
          </div>
          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-num-badge">01</div>
              <h4>Numerical Ability</h4>
              <span className="pillar-count">260+ Verified Items</span>
              <p>Basic operations, PEMDAS, percentages, fractions, ratio & proportion, number sequences, and algebra word problems.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-num-badge">02</div>
              <h4>Verbal Ability</h4>
              <span className="pillar-count">160+ Verified Items</span>
              <p>Vocabulary synonyms & antonyms, sentence completion, correct grammar usage, error identification, and reading passages.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-num-badge">03</div>
              <h4>Analytical Ability</h4>
              <span className="pillar-count">180+ Verified Items</span>
              <p>Single & double word analogy, alphanumeric sequences, deductive logic, identifying valid assumptions, and data analysis.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-num-badge">04</div>
              <h4>General Information</h4>
              <span className="pillar-count">100+ Verified Items</span>
              <p>1987 Philippine Constitution, RA 6713 Code of Conduct, Human Rights, Peace Education, and Environmental Protection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =================== SYLLABUS CARD =================== */}
      <section className="container section-spacing">
        <div className="syllabus-card">
          <div className="syllabus-header">
            <h3>Civil Service Commission Coverage</h3>
            <p>Master every section included in the official CSC examination coverage.</p>
          </div>
          <div className="syllabus-columns">
            <div className="syllabus-box">
              <div className="level-heading">
                <span className="level-badge pro">Professional Level</span>
                <h4>2nd Level Eligibility Scope</h4>
              </div>
              <ul className="syllabus-list">
                <li><strong>Verbal Ability:</strong> Vocabulary, Sentence Completion, Error Recognition, Paragraph Organization, Reading Comprehension.</li>
                <li><strong>Numerical Ability:</strong> Arithmetic Operations, Number Sequence, Mathematical Word Problems.</li>
                <li><strong>Analytical Ability:</strong> Word Analogy, Symbolic Logic, Abstract Reasoning, Identifying Assumptions, Data Interpretation.</li>
                <li><strong>General Information:</strong> 1987 Philippine Constitution, RA 6713 Code of Conduct, Human Rights, Environmental Protection.</li>
              </ul>
            </div>
            <div className="syllabus-box">
              <div className="level-heading">
                <span className="level-badge sub">Sub-Professional Level</span>
                <h4>1st Level Eligibility Scope</h4>
              </div>
              <ul className="syllabus-list">
                <li><strong>Verbal Ability:</strong> Vocabulary, Sentence Completion, Error Recognition, Reading Comprehension.</li>
                <li><strong>Numerical Ability:</strong> Basic Operations, Number Sequence, Word Problems.</li>
                <li><strong>Clerical Ability:</strong> Alphabetical Filing, Indexing, Spelling, Standard Office Procedures.</li>
                <li><strong>General Information:</strong> 1987 Philippine Constitution, RA 6713 Code of Conduct, Human Rights, Environmental Protection.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CheatSheetModal open={cheatSheetOpen} onClose={() => setCheatSheetOpen(false)} />
      <style>{`
        /* ===== PAGE BACKGROUND ===== */
        .landing-page {
          background: #EEF4FF url('/assets/home-bg.png') center top / cover no-repeat fixed;
          min-height: 100vh;
        }

        /* ===== HERO ===== */
        .hero-section {
          position: relative;
          overflow: hidden;
          background: transparent;
          padding: 50px 0 40px;
        }

        .hero-container {
          position: relative;
          z-index: 2;
        }

        .hero-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 36px;
        }

        .hero-content {
          flex: 1;
          max-width: 540px;
        }

        .hero-pill-badge {
          display: inline-flex;
          align-items: center;
          background: #DBEAFE;
          border: 1px solid #BFDBFE;
          color: #2563EB;
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 4px 16px;
          border-radius: var(--radius-full);
          margin-bottom: 20px;
        }

        .hero-headline {
          font-size: 3.25rem;
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.04em;
          color: #0B1F4D;
          margin-bottom: 16px;
        }

        .headline-blue {
          color: #2563EB;
        }

        .hero-subtext {
          font-size: 0.95rem;
          color: #475569;
          line-height: 1.65;
          margin-bottom: 28px;
          max-width: 480px;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          font-weight: 700;
          border-radius: var(--radius-full);
          padding: 12px 26px;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .play-triangle {
          font-size: 0.75rem;
        }

        .hero-btn-outline {
          background: #ffffff;
          color: #0B1F4D;
          border: 1.5px solid #CBD5E1;
          font-weight: 700;
          border-radius: var(--radius-full);
          padding: 11px 24px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          font-size: 0.9375rem;
          transition: all 0.2s ease;
        }

        .hero-btn-outline:hover {
          border-color: #2563EB;
          color: #2563EB;
          background: #EFF6FF;
        }

        .hero-owl-panel {
          flex: 0 0 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .hero-animated-mascot {
          width: 480px;
          max-width: 100%;
        }

        .hero-animated-mascot-mobile {
          width: 150px;
          max-width: 40vw;
        }

        .hero-headline-row {
          display: block;
        }

        .hero-owl-mobile-wrap {
          display: none;
        }

        /* ===== STUDY CARD CONTAINER (BOTTOM OF HERO) ===== */
        .study-card-container {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 24px 30px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .study-card-header {
          margin-bottom: 20px;
        }

        .study-card-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .study-card-star {
          font-size: 1.1rem;
        }

        .study-card-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0B1F4D;
          margin: 0;
        }

        .study-card-subtitle {
          font-size: 0.8125rem;
          color: #64748B;
          margin-top: 3px;
          margin-bottom: 0;
        }

        .study-mini-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .study-mini-card {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .study-mini-card:hover {
          background: #ffffff;
          border-color: #93C5FD;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.1);
        }

        .mini-card-icon-box {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .blue-bg { background: #EFF6FF; }
        .cyan-bg { background: #F0F9FF; }
        .green-bg { background: #ECFDF5; }
        .purple-bg { background: #F5F3FF; }

        .mini-card-text {
          flex: 1;
        }

        .mini-card-name {
          font-size: 0.84rem;
          font-weight: 800;
          color: #0B1F4D;
          line-height: 1.2;
        }

        .mini-card-desc {
          font-size: 0.72rem;
          color: #64748B;
          line-height: 1.3;
          margin-top: 2px;
        }

        .mini-card-arrow {
          font-size: 0.85rem;
          color: #2563EB;
          font-weight: 800;
          margin-left: auto;
        }

        /* ===== COMMON SECTION ===== */
        .section-spacing {
          padding-top: 48px;
          padding-bottom: 48px;
        }

        .section-title-wrap {
          margin-bottom: 28px;
        }

        .section-label {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #2563EB;
          letter-spacing: 0.07em;
          display: block;
          margin-bottom: 4px;
        }

        .section-heading {
          font-size: 1.85rem;
          font-weight: 850;
          color: #0B1F4D;
          letter-spacing: -0.025em;
          margin-bottom: 6px;
        }

        .section-lead {
          font-size: 0.9375rem;
          color: #64748B;
        }

        /* ===== STUDY MODES GRID ===== */
        .study-modes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 22px;
        }

        .mode-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
        }

        .mode-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 28px rgba(37,99,235,0.1);
          border-color: #93C5FD;
        }

        .mode-card.featured {
          border-color: #BFDBFE;
          background: linear-gradient(180deg, #ffffff 0%, #F8FAFF 100%);
        }

        .mode-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .mode-chip {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
        }

        .chip-blue { background: #EFF6FF; color: #2563EB; border: 1px solid #DBEAFE; }
        .chip-green { background: #ECFDF5; color: #059669; border: 1px solid #A7F3D0; }
        .chip-amber { background: #FFFBEB; color: #D97706; border: 1px solid #FDE68A; }

        .mode-status-dot { font-size: 0.75rem; color: #64748B; font-weight: 600; }
        .mode-title { font-size: 1.2rem; font-weight: 800; color: #0B1F4D; margin-bottom: 10px; line-height: 1.3; }
        .mode-desc { font-size: 0.875rem; color: #64748B; line-height: 1.6; margin-bottom: 20px; flex-grow: 1; }

        .mode-highlights {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-bottom: 22px;
          border-top: 1px solid #F1F5F9;
          padding-top: 16px;
        }

        .mode-hl-item { display: flex; align-items: center; gap: 10px; font-size: 0.8125rem; color: #334155; font-weight: 500; }
        .hl-check { color: #2563EB; font-weight: 800; font-size: 0.875rem; flex-shrink: 0; }

        .mode-action-btn { font-weight: 700; min-height: 44px; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; }
        .btn-secondary-theme { background: #059669; border-color: #059669; }
        .btn-secondary-theme:hover { background: #047857; border-color: #047857; }
        .btn-tertiary-theme { background: #475569; border-color: #475569; }
        .btn-tertiary-theme:hover { background: #334155; border-color: #334155; }

        /* ===== PILLARS ===== */
        .pillars-section {
          background: #ffffff;
          border-top: 1px solid #E2E8F0;
          border-bottom: 1px solid #E2E8F0;
          padding: 50px 0;
        }

        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }

        .pillar-card {
          background: #EEF4FF;
          border: 1px solid #BFDBFE;
          border-radius: 16px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: transform 0.15s ease;
        }

        .pillar-card:hover { transform: translateY(-2px); border-color: #93C5FD; }

        .pillar-num-badge {
          font-size: 0.75rem;
          font-weight: 800;
          color: #2563EB;
          background: #DBEAFE;
          width: fit-content;
          padding: 2px 8px;
          border-radius: 6px;
          margin-bottom: 2px;
        }

        .pillar-card h4 { font-size: 1.05rem; font-weight: 800; color: #0B1F4D; margin: 0; }
        .pillar-count { font-size: 0.75rem; font-weight: 700; color: #059669; }
        .pillar-card p { font-size: 0.8125rem; color: #64748B; line-height: 1.5; margin: 0; }

        /* ===== SYLLABUS ===== */
        .syllabus-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 36px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
        }

        .syllabus-header { margin-bottom: 24px; }
        .syllabus-header h3 { font-size: 1.45rem; font-weight: 850; color: #0B1F4D; }
        .syllabus-header p { font-size: 0.9rem; color: #64748B; margin-top: 4px; }
        .syllabus-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

        .syllabus-box {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 22px;
        }

        .level-heading { margin-bottom: 14px; }
        .level-badge {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 2px 10px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .level-badge.pro { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
        .level-badge.sub { background: #ECFDF5; color: #059669; border: 1px solid #A7F3D0; }
        .level-heading h4 { font-size: 1rem; font-weight: 800; color: #0B1F4D; margin: 0; }
        .syllabus-list { list-style: none; display: flex; flex-direction: column; gap: 10px; padding: 0; margin: 0; }
        .syllabus-list li { font-size: 0.8125rem; color: #334155; line-height: 1.5; }

        /* ===== RESPONSIVE ===== */
        @media (min-width: 769px) {
          .hide-desktop { display: none !important; }
        }

        /* ===== HERO TOP WIDGETS & STREAK PILL ===== */
        .hero-top-widgets {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 12px;
        }
        .streak-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFBEB;
          border: 1.5px solid #FDE68A;
          color: #92400E;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 700;
          box-shadow: 0 2px 10px rgba(245, 158, 11, 0.12);
        }
        .streak-pill.active {
          background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
          border-color: #F59E0B;
          color: #78350F;
        }
        .streak-fire {
          font-size: 1.05rem;
          line-height: 1;
        }
        .streak-best {
          background: rgba(255, 255, 255, 0.7);
          padding: 2px 8px;
          border-radius: 9999px;
          font-size: 0.72rem;
          font-weight: 800;
          color: #B45309;
        }

        /* ===== HERO STATS BAR ===== */
        .hero-stats-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%);
          border-radius: 20px;
          padding: 24px 32px;
          margin-bottom: 24px;
          box-shadow: 0 8px 32px rgba(37, 99, 235, 0.3);
        }
        .hero-stat-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .hero-stat-num {
          font-size: 2rem;
          font-weight: 900;
          color: #ffffff;
          line-height: 1;
          letter-spacing: -0.03em;
        }
        .hero-stat-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255,255,255,0.75);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-align: center;
        }
        .hero-stat-divider {
          width: 1px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          margin: 0 16px;
          flex-shrink: 0;
        }

        @media (max-width: 1200px) {
          .hero-owl-panel {
            flex: 0 0 420px;
          }
          .hero-animated-mascot {
            width: 420px;
          }
        }

        @media (max-width: 1024px) {
          .study-mini-cards-grid {
            grid-template-columns: 1fr 1fr;
          }
          .hero-owl-panel {
            flex: 0 0 360px;
          }
          .hero-animated-mascot {
            width: 360px;
          }
        }

        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }

          .hero-stats-bar {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            padding: 14px;
            border-radius: 16px;
            margin-bottom: 18px;
          }
          .hero-stat-item {
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.18);
            border-radius: 12px;
            padding: 12px 8px;
          }
          .hero-stat-num { font-size: 1.45rem; }
          .hero-stat-label { font-size: 0.68rem; }
          .hero-stat-divider { display: none; }

          .hero-section {
            padding: 16px 0 22px;
          }

          .hero-top-row {
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            margin-bottom: 18px;
          }

          .hero-content {
            max-width: 100%;
            width: 100%;
            min-width: 0;
            display: flex;
            flex-direction: column;
            align-items: stretch;
          }

          .hero-headline-row {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 10px;
            width: 100%;
            min-width: 0;
          }

          .hero-text-col {
            flex: 1;
            min-width: 0;
          }

          .hero-pill-badge {
            font-size: 0.6875rem;
            padding: 3px 10px;
            margin-bottom: 6px;
            max-width: 100%;
          }

          .hero-headline {
            font-size: 1.55rem;
            font-weight: 850;
            line-height: 1.15;
            letter-spacing: -0.03em;
            margin-bottom: 0;
            text-align: left;
          }

          .hero-owl-mobile-wrap {
            display: flex !important;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            width: 124px;
            max-width: 34vw;
          }

          .hero-animated-mascot-mobile {
            width: 124px;
            max-width: 100%;
          }

          .hero-owl-img-mobile {
            width: 124px;
            max-width: 100%;
            height: auto;
            object-fit: contain;
            filter: drop-shadow(0 8px 24px rgba(37, 99, 235, 0.22));
            animation: floatMobile 3.5s ease-in-out infinite;
          }

          @keyframes floatMobile {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }

          .hero-subtext {
            font-size: 0.875rem;
            line-height: 1.55;
            margin-top: 12px;
            margin-bottom: 16px;
            max-width: 100%;
            text-align: left;
          }

          .hero-cta-group {
            display: grid;
            grid-template-columns: 1fr 1fr;
            width: 100%;
            gap: 10px;
          }

          .hero-btn-primary {
            grid-column: 1 / -1;
            width: 100%;
            justify-content: center;
            text-align: center;
            padding: 13px 18px;
          }

          .hero-btn-outline {
            width: 100%;
            justify-content: center;
            text-align: center;
            padding: 10px 10px;
            font-size: 0.84rem;
          }

          .study-card-container {
            padding: 16px;
            border-radius: 16px;
          }

          .study-mini-cards-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .study-mini-card {
            padding: 12px 14px;
          }

          .section-heading { font-size: 1.45rem; }
          .study-modes-grid { grid-template-columns: 1fr; gap: 14px; }
          .mode-card { padding: 20px 18px; border-radius: 16px; }
          .pillars-grid { grid-template-columns: 1fr; gap: 12px; }
          .pillar-card { padding: 18px; }
          .syllabus-columns { grid-template-columns: 1fr; gap: 14px; }
          .syllabus-card { padding: 18px; border-radius: 16px; }
          .syllabus-box { padding: 16px; }
          .section-spacing { padding-top: 28px; padding-bottom: 28px; }
          .pillars-section { padding: 32px 0; }
        }
      `}</style>
    </div>
  )
}
