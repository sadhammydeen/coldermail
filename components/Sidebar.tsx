'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="11" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="1" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="11" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/></svg> },
  { href: '/campaigns', label: 'Campaigns', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 9l6-6 6 6v7a1 1 0 01-1 1H3a1 1 0 01-1-1V9z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg> },
  { href: '/templates', label: 'Templates', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M5 6h8M5 9h6M5 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  { href: '/settings', label: 'Settings', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="2"/><path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.2 3.2l1.4 1.4M13.4 13.4l1.4 1.4M3.2 14.8l1.4-1.4M13.4 4.6l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  { href: '/planner', label: 'Sprint Log', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M5 9h3l2-4 2 8 2-4h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
]

export default function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11" fill="var(--orange)" stroke="var(--black)" strokeWidth="2.5"/><path d="M8 13l3 3 7-7" stroke="var(--black)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div>
          <div className="sidebar-logo-text">Coldermail</div>
          <svg width="88" height="8" viewBox="0 0 88 8" style={{ display: 'block', marginTop: 1 }}><path d="M0,4 C11,0 22,8 33,4 C44,0 55,8 66,4 C77,0 85,8 88,4" stroke="#FF5C00" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
        </div>
      </div>
      <nav style={{ flex: 1, paddingTop: 8 }}>
        {navItems.map(({ href, label, icon }) => (
          <Link key={href} href={href} className={`nav-item${pathname === href ? ' active' : ''}`} style={{ textDecoration: 'none' }}>
            {icon}{label}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <div style={{ position: 'absolute', top: -10, right: -10, animation: 'sparkle 1s ease-in-out infinite alternate' }}>
            <svg width="28" height="28" viewBox="0 0 28 28"><path d="M14,2 L16.5,10 L24,7 L19,13 L26,16 L18,17.5 L19,26 L14,20 L9,26 L10,17.5 L2,16 L9,13 L4,7 L11.5,10 Z" fill="#C8F135" stroke="#0D0D0D" strokeWidth="1.5" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--black)' }}>Upgrade to Pro</div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: 'var(--black)', opacity: .7, margin: '4px 0 10px' }}>Unlock unlimited AI drafts and advanced analytics.</div>
          <Link href="/settings" className="btn btn-sm" style={{ background: 'var(--white)', color: 'var(--black)', width: '100%', justifyContent: 'center', borderWidth: 2, textDecoration: 'none', display: 'flex' }}>View Plans</Link>
        </div>
      </div>
    </aside>
  )
}
