import { useState } from 'react'

const CONTACTS = {
  email: { label: 'Email', value: 'zhukeying1234@163.com' },
  phone: { label: 'Phone', value: '13529114893' },
  wechat: { label: 'WeChat', value: '13529114893' },
} as const

type ContactKey = keyof typeof CONTACTS

function ContactIcon({ kind }: { kind: ContactKey }) {
  if (kind === 'email') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" /></svg>
  if (kind === 'phone') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.8 4.8 5.2c-.9.6-.8 2.1-.4 3.2 1.8 4.7 5.5 8.4 10.2 10.2 1.1.4 2.6.5 3.2-.4l1.4-2.2-4-2.4-1.5 1.6a14 14 0 0 1-4.7-4.7l1.6-1.5-2.4-4z" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.5 3v-3H4z" /><circle cx="9" cy="11" r=".8" /><circle cx="12" cy="11" r=".8" /><circle cx="15" cy="11" r=".8" /></svg>
}

export default function ContactButtons() {
  const [active, setActive] = useState<ContactKey | null>(null)
  const current = active ? CONTACTS[active] : null

  return (
    <div className="contact-wrap">
      <div className="contact-buttons" aria-label="联系方式">
        {(Object.keys(CONTACTS) as ContactKey[]).map((kind) => (
          <button
            className={'contact-button' + (active === kind ? ' is-active' : '')}
            key={kind}
            type="button"
            aria-label={CONTACTS[kind].label}
            aria-expanded={active === kind}
            onClick={() => setActive(active === kind ? null : kind)}
          >
            <ContactIcon kind={kind} />
            <span>{CONTACTS[kind].label}</span>
          </button>
        ))}
      </div>
      {current && (
        <div className="contact-info" role="status" aria-live="polite">
          <span>{current.label}: </span>
          {active === 'email' ? <a href="mailto:zhukeying1234@163.com">{current.value}</a> :
            active === 'phone' ? <a href="tel:13529114893">{current.value}</a> :
              <span>{current.value}</span>}
        </div>
      )}
    </div>
  )
}
