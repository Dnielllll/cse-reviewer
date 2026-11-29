import { useState } from 'react'

const TABS = [
  {
    id: 'math',
    label: '📐 Math Formulas',
    items: [
      { title: 'Percentage', body: 'Part = Rate × Base  |  % Change = ((New − Old) / Old) × 100%' },
      { title: 'Simple Interest', body: 'I = P × r × t  (Principal × Rate × Time in years)' },
      { title: 'Speed, Distance, Time', body: 'Distance = Speed × Time  |  Average Speed = Total Distance / Total Time' },
      { title: 'Work Problem', body: '1/A + 1/B = 1/Together  (e.g., if A takes 4h and B takes 6h: 1/4 + 1/6 = 5/12 → 2.4h)' },
      { title: 'Age Problem Tip', body: 'Always set up a table for Past, Present, and Future ages using one variable (x).' },
    ],
  },
  {
    id: 'grammar',
    label: '📖 Grammar Rules',
    items: [
      { title: 'Subject-Verb Agreement', body: 'Each, every, everyone, neither, either, one of the + plural noun → SINGULAR verb.' },
      { title: 'A number vs. The number', body: '"A number of students ARE..." (plural)  |  "The number of students IS..." (singular).' },
      { title: 'Intervening Phrases', body: 'Ignore phrases like "along with", "as well as", "together with" when matching subject & verb.' },
      { title: 'Pronoun Case', body: 'Use "I/he/she" as subjects; use "me/him/her" after prepositions (e.g., "between you and me").' },
      { title: 'Parallelism', body: 'Items in a list must share the same grammatical form (e.g., sorting, encoding, and answering).' },
    ],
  },
  {
    id: 'consti',
    label: '🏛️ 1987 Constitution',
    items: [
      { title: 'Bill of Rights (Art. III)', body: 'Due process, equal protection, freedom of speech, right against unreasonable searches/seizures.' },
      { title: 'Suffrage (Art. V)', body: 'Filipino citizen, at least 18 years old, resident of PH for 1 year & 6 months in the voting place.' },
      { title: '3 Branches of Government', body: 'Legislative (Congress), Executive (President), Judiciary (Supreme Court).' },
      { title: 'Impeachable Officials', body: 'President, VP, Supreme Court Justices, Constitutional Commission Members, Ombudsman.' },
    ],
  },
  {
    id: 'ra6713',
    label: '⚖️ RA 6713',
    items: [
      { title: '8 Norms of Conduct', body: 'Commitment to public interest, Professionalism, Justness & sincerity, Political neutrality, Responsiveness, Nationalism, Commitment to democracy, Simple living.' },
      { title: 'SALN Filing', body: 'Within 30 days after assumption of office, on or before April 30 every year, and within 30 days after separation.' },
      { title: 'Prohibition on Gifts', body: 'Public officials shall not solicit or accept any gift, favor, or loan in the course of official duties.' },
    ],
  },
]

export default function CheatSheetModal({ open, onClose }) {
  const [activeTab, setActiveTab] = useState('math')
  if (!open) return null

  const current = TABS.find((t) => t.id === activeTab) || TABS[0]

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.55)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          maxWidth: '640px',
          width: '100%',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(11, 31, 77, 0.25)',
          border: '1px solid #E2E8F0',
        }}
      >
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0B1F4D' }}>
              📚 CSE Quick-Reference Cheat Sheet
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#64748B' }}>
              High-yield formulas, grammar rules, and statutory highlights
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#F1F5F9',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              color: '#475569',
            }}
          >
            ×
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', padding: '12px 24px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', flexWrap: 'wrap' }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '9999px',
                border: activeTab === t.id ? '1px solid #2563EB' : '1px solid #E2E8F0',
                background: activeTab === t.id ? '#EFF6FF' : '#FFFFFF',
                color: activeTab === t.id ? '#2563EB' : '#475569',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ padding: '20px 24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {current.items.map((item, idx) => (
            <div key={idx} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px 16px' }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0B1F4D', marginBottom: '4px' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                {item.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
