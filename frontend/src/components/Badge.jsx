const COLORS = {
  primary: { bg: 'rgba(11,31,77,0.1)', color: 'var(--color-primary)' },
  secondary: { bg: 'rgba(37,99,235,0.1)', color: 'var(--color-secondary)' },
  success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--color-success)' },
  error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--color-error)' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--color-warning)' },
  gray: { bg: 'var(--color-border)', color: 'var(--color-text-gray)' },
}

export default function Badge({ children, variant = 'primary', size = 'md' }) {
  const c = COLORS[variant] || COLORS.primary
  const pad = size === 'sm' ? '3px 10px' : '5px 14px'
  const fs = size === 'sm' ? '0.75rem' : '0.8125rem'

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: pad,
        fontSize: fs,
        fontWeight: 600,
        borderRadius: 'var(--radius-full)',
        background: c.bg,
        color: c.color,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  )
}
