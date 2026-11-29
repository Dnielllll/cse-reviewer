import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TrophyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4H18V10C18 13.3137 15.3137 16 12 16C8.68629 16 6 13.3137 6 10V4Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2"/>
    <path d="M6 7H3C2.44772 7 2 7.44772 2 8V9C2 10.6569 3.34315 12 5 12H6M18 7H21C21.5523 7 22 7.44772 22 8V9C22 10.6569 20.6569 12 19 12H18" stroke="#F59E0B" strokeWidth="2"/>
    <path d="M12 16V20M8 20H16" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const ShieldCheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M9 12L11 14L15 10" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const TrendingUpIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="17 6 23 6 23 12" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const SparkleDecor = ({ size = 20, color = '#60A5FA', style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill={color} opacity="0.6"/>
  </svg>
)

const FAQS = [
  {
    q: 'Is Civil Service Reviewer Hub 100% free?',
    a: 'Yes, completely free. There are no subscriptions, paywalls, or hidden fees. You do not even need to create an account or sign in to practice.'
  },
  {
    q: 'What exam levels are covered?',
    a: 'The platform covers both Career Service Professional Level (2nd Level Eligibility) and Sub-Professional Level (1st Level Eligibility) based on official CSC specifications.'
  },
  {
    q: 'What is the passing threshold for the Civil Service Examination?',
    a: 'According to Civil Service Commission guidelines, an examinee must attain an overall general rating of at least 80.00%, with no single sub-test rating falling below 70.00%.'
  },
  {
    q: 'Where does the question bank come from?',
    a: 'All 912 items are compiled from verified civil service reviewer editions (2026–2027 syllabi), organized into subject-pure categories with mathematical solutions, grammar justifications, and statutory citations (1987 Constitution & RA 6713).'
  },
  {
    q: 'Is my test progress and history saved?',
    a: 'Yes. All exam attempts, weakest-subject analytics, bookmarks, and scratchpad notes are safely saved in your browser’s local storage. Your data stays on your device and is never uploaded to any remote server.'
  },
  {
    q: 'What is the eye icon next to each answer choice?',
    a: 'That is the Choice Elimination tool. Clicking the eye icon crosses out (strikethroughs) an option you want to rule out while thinking, and clicking it again restores the choice.'
  },
  {
    q: 'How do Bookmarks, Scratchpad, and Study Streaks work?',
    a: 'You can bookmark difficult questions to review them later in Bookmarks mode, jot down formulas or notes in the auto-saved Study Scratchpad, and build a daily Study Streak (shown in the top navigation bar) whenever you practice or submit an exam.'
  },
  {
    q: 'How does the Weakest Subject Performance Breakdown work?',
    a: 'In Past Exams, the system automatically calculates your average accuracy per subject across all recorded attempts and highlights which subject to focus on next.'
  },
  {
    q: 'Is this website affiliated with the Civil Service Commission (CSC)?',
    a: 'No. Civil Service Reviewer Hub is an independent educational reviewer created for self-study and practice. It is not affiliated with, sponsored by, or endorsed by the Civil Service Commission of the Philippines.'
  }
]

export default function AboutPage() {
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState(null)

  function toggleFaq(index) {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="about-page-wrapper">
      {/* =================== HERO SECTION =================== */}
      <section className="about-hero-section">
        <SparkleDecor size={24} color="#FBBF24" style={{ position: 'absolute', top: '15%', left: '48%' }} />
        <SparkleDecor size={18} color="#93C5FD" style={{ position: 'absolute', top: '60%', left: '12%' }} />
        <SparkleDecor size={22} color="#FBBF24" style={{ position: 'absolute', bottom: '20%', right: '28%' }} />

        <div className="container about-hero-container">
          <div className="about-hero-left">
            <div className="about-pill-badge">
              <span>About The Platform</span>
            </div>
            <h1 className="about-hero-title">
              Empowering Filipino Examinees<br />for Civil Service Success
            </h1>
            <p className="about-hero-lead">
              Civil Service Reviewer Hub is a modern, free, and open mock examination web platform built to provide high-quality, verified preparation materials to every aspiring civil servant in the Philippines.
            </p>
            <div className="about-hero-cta-row">
              <button
                className="btn btn-primary btn-lg about-btn-primary"
                onClick={() => navigate('/reviewers')}
              >
                <span>Start Reviewing Now →</span>
              </button>
              <button
                className="btn about-btn-outline btn-lg"
                onClick={() => {
                  const el = document.getElementById('about-story')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span>Learn More</span>
              </button>
            </div>
          </div>

          <div className="about-hero-right">
            <img src="/assets/about-pet.png" alt="Owl Mascot Holding Book" className="about-hero-owl-img" />
          </div>
        </div>

        {/* 3 Trust Badges Row */}
        <div className="container trust-badges-container">
          <div className="trust-badges-grid">
            <div className="trust-badge-card">
              <div className="trust-icon-box">
                <TrophyIcon />
              </div>
              <div>
                <div className="trust-card-title">Trusted Reviewer</div>
                <div className="trust-card-sub">Quality content you can rely on.</div>
              </div>
            </div>

            <div className="trust-badge-card">
              <div className="trust-icon-box">
                <ShieldCheckIcon />
              </div>
              <div>
                <div className="trust-card-title">Free & Accessible</div>
                <div className="trust-card-sub">Study anytime, anywhere.</div>
              </div>
            </div>

            <div className="trust-badge-card">
              <div className="trust-icon-box">
                <TrendingUpIcon />
              </div>
              <div>
                <div className="trust-card-title">Prepare. Pass. Serve.</div>
                <div className="trust-card-sub">Be a part of public service.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================== MISSION & VISION =================== */}
      <section className="container about-body-section" id="about-story">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <span className="section-micro-tag">The Mission</span>
            <h3>Democratizing High-Quality Review Materials</h3>
            <p>
              Thousands of Filipinos take the Career Service Examination every year to secure stable, fulfilling positions in government service. However, commercial review classes and textbooks often cost thousands of pesos, putting quality preparation out of reach for many.
            </p>
            <p>
              The mission is to level the playing field by providing a world-class, digital-first mock exam hub with verified step-by-step solutions, realistic timed simulations, and intelligent study tools—completely free and accessible to all.
            </p>
          </div>

          <div className="mission-card highlight">
            <span className="section-micro-tag">The Vision</span>
            <h3>First-Take Eligibility for Every Deserving Examinee</h3>
            <p>
              Passing the Civil Service Exam is not about rote memorization, but about concept mastery, disciplined time management, and test-taking confidence.
            </p>
            <p>
              By offering instant solution breakdowns, elimination tactics, and realistic scoring calibrated to the official 80% passing benchmark, this platform aims to help examinees pass with flying colors on their very first take.
            </p>
          </div>
        </div>
      </section>

      {/* =================== CORE CAPABILITIES =================== */}
      <section className="capabilities-section">
        <div className="container">
          <div className="section-center-heading">
            <span className="section-micro-tag">Core Architecture</span>
            <h2 className="section-title-dark">Engineered for Effective Learning</h2>
            <p className="section-lead-muted">
              Every feature is built around the actual learning psychology of test-takers.
            </p>
          </div>

          <div className="capabilities-four-grid">
            <div className="capability-white-box">
              <div className="cap-number-pill">01</div>
              <h4>912-Item Verified Bank</h4>
              <p>Subject-pure questions across Verbal, Numerical, Analytical, Clerical, and General Information with zero generic placeholders.</p>
            </div>
            <div className="capability-white-box">
              <div className="cap-number-pill">02</div>
              <h4>Instant Rationale & Bookmarks</h4>
              <p>Reveal step-by-step math solutions, grammar rules, and constitutional citations, and bookmark hard items for focused re-drills.</p>
            </div>
            <div className="capability-white-box">
              <div className="cap-number-pill">03</div>
              <h4>Official CSC Simulation</h4>
              <p>Timed mock exams calibrated to the 80% CSC passing benchmark, complete with exit protection and weakest-subject analytics.</p>
            </div>
            <div className="capability-white-box">
              <div className="cap-number-pill">04</div>
              <h4>Local-First Privacy</h4>
              <p>No account required. All test histories, scores, bookmarks, and scratchpad notes stay safely inside your browser.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =================== DEVELOPER SECTION =================== */}
      <section className="container about-body-section">
        <div className="section-center-heading">
          <span className="section-micro-tag">Developer</span>
          <h2 className="section-title-dark">Meet the Creator</h2>
          <p className="section-lead-muted">
            The person behind Civil Service Reviewer Hub.
          </p>
        </div>

        <div className="dev-card">
          <div className="dev-card-inner">
            {/* Left: Photo + Name */}
            <div className="dev-left">
              <div className="dev-avatar-wrap">
                <img src="/assets/developer_square.jpg" alt="Daniel Rivera" className="dev-avatar" />
              </div>
              <div className="dev-name-block">
                <div className="dev-name">Daniel Rivera</div>
                <div className="dev-title">4th Year BSIT Student</div>
                <div className="dev-school">Bestlink College of the Philippines</div>
              </div>
            </div>

            {/* Right: Bio */}
            <div className="dev-bio">
              <p>
                Hi, I'm <strong>Daniel Rivera!</strong> I'm a fourth-year <strong>Bachelor of Science in Information Technology (BSIT)</strong> student at <strong>Bestlink College of the Philippines</strong>. I enjoy creating websites and applications that serve a purpose, solve everyday problems, and make people's lives a little easier. I'm passionate about turning ideas into functional, user-friendly digital experiences, always exploring new technologies and finding ways to improve my skills as a developer.
              </p>
              <p>
                When I'm not coding, I'm usually working on personal projects, experimenting with new ideas, or building applications to keep myself busy. There's also someone special who I miss more than words can express. I love her, and even though we're apart, I'm willing to wait for her. In the meantime, I pour my time and emotions into creating things, learning, and building projects that keep me going. Maybe coding has become my way of making the waiting a little easier.
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="dev-socials">
            <a href="https://github.com/Dnielllll" target="_blank" rel="noopener noreferrer" className="dev-social-btn dev-github">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/rvradniel" target="_blank" rel="noopener noreferrer" className="dev-social-btn dev-linkedin">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
            <a href="https://www.facebook.com/people/Daniel-Rivera/pfbid0cknu7VBLHBvkKUL7VPJ5Gfx1TKEYA9jzAnZRVjiBfautWXcHB7zuJ686MDUszVX2l/" target="_blank" rel="noopener noreferrer" className="dev-social-btn dev-facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </a>
            <a href="https://www.instagram.com/rvra.dniel/" target="_blank" rel="noopener noreferrer" className="dev-social-btn dev-instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* =================== FAQ ACCORDION =================== */}
      <section className="container about-body-section">
        <div className="section-center-heading">
          <span className="section-micro-tag">Common Questions</span>
          <h2 className="section-title-dark">Frequently Asked Questions</h2>
          <p className="section-lead-muted">
            Everything you need to know about Civil Service Reviewer Hub and the CSE examination.
          </p>
        </div>

        <div className="faq-accordion-list">
          {FAQS.map((item, idx) => (
            <div key={idx} className={`faq-row-item ${openFaq === idx ? 'open' : ''}`}>
              <button className="faq-toggle-btn" onClick={() => toggleFaq(idx)}>
                <span className="faq-q-text">{item.q}</span>
                <span className="faq-icon-sign">{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <div className="faq-answer-body">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact / Support Card */}
        <div
          style={{
            marginTop: '36px',
            background: '#EFF6FF',
            border: '1px solid #BFDBFE',
            borderRadius: '18px',
            padding: '28px 24px',
            textAlign: 'center',
            maxWidth: '720px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0B1F4D', margin: '0 0 8px' }}>
            Still have a question?
          </h3>
          <p style={{ fontSize: '0.92rem', color: '#475569', margin: '0 0 16px', lineHeight: 1.55 }}>
            Email me for support, feedback, or privacy requests.
          </p>
          <a
            href="mailto:danieljimenezjr30@gmail.com"
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
          >
            <span>✉️ danieljimenezjr30@gmail.com</span>
          </a>
        </div>
      </section>

      <style>{`
        .about-page-wrapper {
          background: #EEF4FF url('/assets/about-bg.png') center top / cover no-repeat fixed;
          min-height: calc(100vh - 64px);
        }

        /* ===== HERO ===== */
        .about-hero-section {
          background: transparent;
          position: relative;
          padding: 56px 0 40px;
          overflow: hidden;
        }

        .about-hero-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          position: relative;
          z-index: 2;
        }

        .about-hero-left {
          flex: 1;
          max-width: 560px;
        }

        .about-pill-badge {
          display: inline-flex;
          align-items: center;
          background: #DBEAFE;
          border: 1px solid #BFDBFE;
          color: #2563EB;
          font-size: 0.8125rem;
          font-weight: 700;
          padding: 4px 14px;
          border-radius: var(--radius-full);
          margin-bottom: 18px;
        }

        .about-hero-title {
          font-size: 2.65rem;
          font-weight: 900;
          color: #0B1F4D;
          letter-spacing: -0.035em;
          line-height: 1.15;
          margin-bottom: 16px;
        }

        .about-hero-lead {
          font-size: 0.95rem;
          color: #475569;
          line-height: 1.65;
          margin-bottom: 28px;
          max-width: 500px;
        }

        .about-hero-cta-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .about-btn-primary {
          border-radius: var(--radius-full);
          padding: 12px 26px;
          font-weight: 700;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
        }

        .about-btn-outline {
          background: #ffffff;
          color: #0B1F4D;
          border: 1.5px solid #CBD5E1;
          font-weight: 700;
          border-radius: var(--radius-full);
          padding: 11px 24px;
          font-size: 0.9375rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .about-btn-outline:hover {
          border-color: #2563EB;
          color: #2563EB;
          background: #EFF6FF;
        }

        .about-hero-right {
          flex-shrink: 0;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          position: relative;
          z-index: 2;
          margin-right: 50px;
        }

        .about-hero-owl-img {
          width: 450px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 12px 32px rgba(37, 99, 235, 0.18));
          animation: floatAbout 4s ease-in-out infinite;
        }

        @keyframes floatAbout {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        /* ===== 3 TRUST BADGES ROW ===== */
        .trust-badges-container {
          margin-top: 40px;
          position: relative;
          z-index: 3;
        }

        .trust-badges-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .trust-badge-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 18px;
          padding: 18px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.04);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .trust-badge-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.08);
          border-color: #BFDBFE;
        }

        .trust-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #F8FAFC;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .trust-card-title {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0B1F4D;
          margin-bottom: 2px;
        }

        .trust-card-sub {
          font-size: 0.78rem;
          color: #64748B;
        }

        /* ===== COMMON BODY SECTIONS ===== */
        .about-body-section {
          padding-top: 56px;
          padding-bottom: 56px;
        }

        .section-micro-tag {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #2563EB;
          letter-spacing: 0.06em;
          margin-bottom: 8px;
        }

        .section-center-heading {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 40px;
        }

        .section-title-dark {
          font-size: 2rem;
          font-weight: 900;
          color: #0B1F4D;
          letter-spacing: -0.025em;
          margin-bottom: 8px;
        }

        .section-lead-muted {
          font-size: 0.9375rem;
          color: #64748B;
        }

        /* ===== MISSION & VISION ===== */
        .mission-vision-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }

        .mission-card {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 36px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.03);
        }

        .mission-card.highlight {
          border-color: #BFDBFE;
          background: linear-gradient(180deg, #ffffff 0%, #F8FBFF 100%);
        }

        .mission-card h3 {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0B1F4D;
          margin-bottom: 14px;
        }

        .mission-card p {
          font-size: 0.9rem;
          color: #64748B;
          line-height: 1.65;
          margin-bottom: 12px;
        }

        /* ===== CORE CAPABILITIES ===== */
        .capabilities-section {
          background: #ffffff;
          border-top: 1px solid #E2E8F0;
          border-bottom: 1px solid #E2E8F0;
          padding: 60px 0;
        }

        .capabilities-four-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 22px;
        }

        .capability-white-box {
          background: #EEF4FF;
          border: 1px solid #BFDBFE;
          border-radius: 16px;
          padding: 26px;
          transition: transform 0.2s ease;
        }

        .capability-white-box:hover {
          transform: translateY(-3px);
          border-color: #93C5FD;
        }

        .cap-number-pill {
          font-size: 0.75rem;
          font-weight: 800;
          color: #2563EB;
          background: #DBEAFE;
          width: fit-content;
          padding: 2px 10px;
          border-radius: 6px;
          margin-bottom: 12px;
        }

        .capability-white-box h4 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0B1F4D;
          margin-bottom: 8px;
        }

        .capability-white-box p {
          font-size: 0.85rem;
          color: #64748B;
          line-height: 1.55;
          margin: 0;
        }

        /* ===== FAQ ACCORDION ===== */
        .faq-accordion-list {
          max-width: 760px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-row-item {
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.2s ease;
        }

        .faq-row-item.open {
          border-color: #93C5FD;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.06);
        }

        .faq-toggle-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 22px;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          gap: 16px;
        }

        .faq-q-text {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0B1F4D;
        }

        .faq-icon-sign {
          font-size: 1.35rem;
          font-weight: 700;
          color: #2563EB;
          line-height: 1;
        }

        .faq-answer-body {
          padding: 0 22px 20px;
          border-top: 1px solid #F1F5F9;
        }

        .faq-answer-body p {
          font-size: 0.875rem;
          color: #64748B;
          line-height: 1.65;
          margin: 12px 0 0;
        }

        /* ===== DEVELOPER CARD ===== */
        .dev-card {
          max-width: 820px;
          margin: 0 auto;
          background: #ffffff;
          border: 1px solid #E2E8F0;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 6px 28px rgba(37, 99, 235, 0.07);
        }

        .dev-card-inner {
          display: flex;
          gap: 28px;
          padding: 32px;
          align-items: flex-start;
        }

        .dev-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
          min-width: 140px;
        }

        .dev-avatar-wrap {
          width: 124px;
          height: 124px;
          border-radius: 50%;
          overflow: hidden;
          border: 3.5px solid #93C5FD;
          box-shadow: 0 6px 20px rgba(37, 99, 235, 0.2);
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .dev-avatar {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .dev-name-block {
          text-align: center;
        }

        .dev-name {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0B1F4D;
        }

        .dev-title {
          font-size: 0.775rem;
          font-weight: 600;
          color: #2563EB;
          margin-top: 3px;
        }

        .dev-school {
          font-size: 0.72rem;
          color: #64748B;
          margin-top: 2px;
          line-height: 1.4;
        }

        .dev-bio {
          flex: 1;
        }

        .dev-bio p {
          font-size: 0.92rem;
          color: #475569;
          line-height: 1.75;
          margin-bottom: 14px;
          text-align: left;
        }

        .dev-bio p:last-child {
          margin-bottom: 0;
        }

        .dev-bio strong {
          color: #0B1F4D;
          font-weight: 700;
        }

        .dev-socials {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid #F1F5F9;
        }

        .dev-social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 15px 12px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #475569;
          text-decoration: none;
          border-right: 1px solid #F1F5F9;
          transition: all 0.22s ease;
        }

        .dev-social-btn:last-child {
          border-right: none;
        }

        /* Default icon colors to official brand identity */
        .dev-github svg { color: #181717; transition: transform 0.2s ease, color 0.2s ease; }
        .dev-linkedin svg { color: #0A66C2; transition: transform 0.2s ease, color 0.2s ease; }
        .dev-facebook svg { color: #1877F2; transition: transform 0.2s ease, color 0.2s ease; }
        .dev-instagram svg { color: #E4405F; transition: transform 0.2s ease, color 0.2s ease; }

        /* Brand Colors & backgrounds on hover / pointer focus */
        .dev-github:hover {
          background: #24292F;
          color: #ffffff !important;
        }
        .dev-github:hover svg {
          color: #ffffff;
          transform: scale(1.12);
        }

        .dev-linkedin:hover {
          background: #0A66C2;
          color: #ffffff !important;
        }
        .dev-linkedin:hover svg {
          color: #ffffff;
          transform: scale(1.12);
        }

        .dev-facebook:hover {
          background: #1877F2;
          color: #ffffff !important;
        }
        .dev-facebook:hover svg {
          color: #ffffff;
          transform: scale(1.12);
        }

        .dev-instagram:hover {
          background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
          color: #ffffff !important;
        }
        .dev-instagram:hover svg {
          color: #ffffff;
          transform: scale(1.12);
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1200px) {
          .about-hero-owl-img {
            width: 390px;
          }
          .about-hero-right {
            margin-right: 20px;
          }
        }

        @media (max-width: 1024px) {
          .about-hero-owl-img {
            width: 340px;
          }
          .about-hero-right {
            margin-right: 0;
          }
        }

        @media (max-width: 900px) {
          .about-hero-container {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 28px;
          }
          .about-hero-left {
            max-width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .about-hero-cta-row {
            justify-content: center;
          }
          .about-hero-right {
            align-self: center;
            margin-right: 0;
          }
          .about-hero-owl-img {
            width: 280px;
          }
          .about-hero-title {
            font-size: 2.15rem;
          }
          .trust-badges-grid {
            grid-template-columns: 1fr;
          }
          .mission-vision-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .about-hero-section {
            padding: 32px 0 24px;
          }
          .about-hero-title {
            font-size: 1.75rem;
          }
          .about-hero-owl-img {
            width: 220px;
          }
          .about-hero-cta-row {
            flex-direction: column;
            width: 100%;
          }
          .about-btn-primary, .about-btn-outline {
            width: 100%;
            text-align: center;
            justify-content: center;
          }
          .section-title-dark {
            font-size: 1.6rem;
          }
          .dev-card-inner {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 30px 20px 24px;
            gap: 22px;
          }
          .dev-left {
            min-width: unset;
            width: 100%;
            margin-bottom: 4px;
          }
          .dev-avatar-wrap {
            width: 110px;
            height: 110px;
          }
          .dev-name {
            font-size: 1.2rem;
            margin-top: 4px;
          }
          .dev-title {
            font-size: 0.85rem;
          }
          .dev-school {
            font-size: 0.8rem;
          }
          .dev-bio {
            width: 100%;
          }
          .dev-bio p {
            font-size: 0.9rem;
            line-height: 1.75;
            text-align: justify;
            text-justify: inter-word;
          }
          .dev-socials {
            grid-template-columns: repeat(2, 1fr);
          }
          .dev-social-btn {
            padding: 16px 12px;
            font-size: 0.875rem;
          }
          .dev-social-btn:nth-child(2) {
            border-right: none;
          }
          .dev-social-btn:nth-child(3) {
            border-top: 1px solid #F1F5F9;
          }
          .dev-social-btn:nth-child(4) {
            border-top: 1px solid #F1F5F9;
          }
        }
      `}</style>
    </div>
  )
}
