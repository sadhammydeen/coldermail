'use client'
import Link from 'next/link'

export default function LandingPage() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <div style={{ background: 'var(--cream)' }}>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', cursor: 'pointer' }}>
          <svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="12" fill="var(--orange)" stroke="var(--black)" strokeWidth="2.5"/><path d="M8 14l4 4 8-8" stroke="var(--black)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 22 }}>Coldermail</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <button className="nav-link" onClick={() => scrollTo('features')} style={{ background: 'none', border: 'none' }}>Features</button>
          <button className="nav-link" onClick={() => scrollTo('how-it-works')} style={{ background: 'none', border: 'none' }}>How it Works</button>
          <button className="nav-link" onClick={() => scrollTo('pricing')} style={{ background: 'none', border: 'none' }}>Pricing</button>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/login" className="btn btn-secondary btn-sm">Login</Link>
          <Link href="/login" className="btn btn-primary btn-sm">Get Started Free →</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', padding: '60px 0', overflow: 'hidden', position: 'relative' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', display: 'flex', alignItems: 'center', gap: 60, width: '100%' }}>
          <div style={{ flex: 1, maxWidth: 580 }}>
            <div style={{ marginBottom: 24 }}>
              <span className="badge badge-chartreuse" style={{ fontSize: 12, padding: '7px 14px', boxShadow: '3px 3px 0 var(--black)' }}>★ Reddit → Revenue Pipeline</span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(48px,5.5vw,76px)', lineHeight: 1.05, marginBottom: 24 }}>
              Stop losing<br />
              <span className="wavy-wrap" style={{ color: 'var(--orange)' }}>Reddit leads
                <svg viewBox="0 0 240 10" preserveAspectRatio="none"><path d="M0,5 C24,0 48,10 72,5 C96,0 120,10 144,5 C168,0 192,10 216,5 C226,2 234,7 240,5" stroke="#FF5C00" strokeWidth="3" fill="none" strokeLinecap="round"/></svg>
              </span><br />
              to chaos.
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: '#333', maxWidth: 480, marginBottom: 36 }}>
              <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 52, float: 'left', marginRight: 6, marginTop: -6, color: 'var(--orange)', lineHeight: .85 }}>C</span>
              oldermail scrapes Reddit for high-intent buyers, parses your messy CSVs in seconds, and turns raw posts into a clean, trackable sales pipeline — all in one brutally simple dashboard.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 36 }}>
              <Link href="/dashboard" className="btn btn-primary">Import Your First CSV →</Link>
              <Link href="/dashboard" className="btn btn-secondary">See Live Demo</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex' }}>
                {['SR','MK','AJ'].map((initials, i) => (
                  <div key={initials} style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid var(--black)', marginLeft: i === 0 ? 0 : -10, background: i === 0 ? 'var(--chartreuse)' : i === 1 ? 'var(--yellow)' : 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12 }}>{initials}</div>
                ))}
              </div>
              <span style={{ fontSize: 13, color: 'var(--gray)' }}>Join <strong>2,400+</strong> founders already finding leads on Reddit</span>
            </div>
          </div>

          {/* HERO RIGHT */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: -32, left: -40, background: 'var(--yellow)', border: '3px solid var(--black)', borderRadius: 8, boxShadow: '4px 4px 0 var(--black)', padding: '10px 14px', transform: 'rotate(6deg)', zIndex: 10 }} className="animate-float-alt">
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13 }}>4,512 leads scraped ↑</span>
              </div>
              <div className="hero-card">
                <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                  <span className="badge badge-chartreuse" style={{ fontSize: 10 }}>Leads: 4,512</span>
                  <span className="badge badge-yellow" style={{ fontSize: 10 }}>Drafts: 219</span>
                  <span className="badge badge-orange" style={{ fontSize: 10 }}>Sent: 1,083</span>
                </div>
                <div style={{ border: '2px solid var(--black)', borderRadius: 6, overflow: 'hidden', marginBottom: 16 }}>
                  <div style={{ background: 'var(--black)', padding: '8px 12px', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 10, color: 'var(--cream)', letterSpacing: '.08em' }}>RECENT LEADS</div>
                  <div style={{ padding: '0 8px' }}>
                    {[['u/growth_hacker_99','r/SaaS','chartreuse'],['u/startup_ceo','r/Entrepreneur','orange'],['u/indie_maker','r/startups','yellow']].map(([user,sub,color]) => (
                      <div key={user} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px', borderBottom: '1px solid #eee' }}>
                        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>{user}</span>
                        <span className={`badge badge-${color}`} style={{ fontSize: 9, padding: '2px 6px' }}>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Link href="/dashboard" className="btn btn-dark btn-sm" style={{ width: '100%', justifyContent: 'center' }}>✦ Generate AI Draft</Link>
              </div>
              {/* Alien doodle */}
              <div style={{ position: 'absolute', top: -60, right: -50, zIndex: 20 }} className="animate-float">
                <svg width="130" height="155" viewBox="0 0 130 155">
                  <ellipse cx="68" cy="112" rx="28" ry="8" fill="rgba(0,0,0,0.15)"/>
                  <ellipse cx="65" cy="82" rx="40" ry="48" fill="#C8F135" stroke="#0D0D0D" strokeWidth="3"/>
                  <circle cx="50" cy="72" r="12" fill="white" stroke="#0D0D0D" strokeWidth="2.5"/><circle cx="50" cy="72" r="6" fill="#0D0D0D"/><circle cx="53" cy="69" r="2" fill="white"/>
                  <circle cx="80" cy="72" r="12" fill="white" stroke="#0D0D0D" strokeWidth="2.5"/><circle cx="80" cy="72" r="6" fill="#0D0D0D"/><circle cx="83" cy="69" r="2" fill="white"/>
                  <line x1="65" y1="34" x2="58" y2="14" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round"/>
                  <circle cx="56" cy="11" r="6" fill="#FF5C00" stroke="#0D0D0D" strokeWidth="2.5"/>
                  <path d="M25,85 Q10,90 12,105" stroke="#0D0D0D" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <path d="M105,85 Q120,90 118,105" stroke="#0D0D0D" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <path d="M50,92 Q65,102 80,92" stroke="#0D0D0D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <rect x="0" y="0" width="88" height="30" rx="8" fill="white" stroke="#0D0D0D" strokeWidth="2.5"/>
                  <polygon points="20,30 14,42 28,30" fill="white" stroke="#0D0D0D" strokeWidth="1.5"/>
                  <text x="8" y="13" fontFamily="Syne,sans-serif" fontWeight="700" fontSize="8.5" fill="#0D0D0D">PSSST...</text>
                  <text x="8" y="25" fontFamily="Syne,sans-serif" fontWeight="700" fontSize="8.5" fill="#FF5C00">free leads!</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          {[['4,512+','Leads Scraped'],['32.4%','Avg Response Rate'],['219','AI Drafts / Day'],['2min','Avg Setup Time']].map(([num,label]) => (
            <div key={label} className="stat-item"><div className="stat-item-num">{num}</div><div className="stat-item-label">{label}</div></div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section style={{ padding: '80px 0' }} id="features">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11, color: 'var(--orange)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 12 }}>WHAT WE DO</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(36px,4vw,52px)', lineHeight: 1.1 }}>
            Everything you need.<br /><em style={{ color: 'var(--purple)' }}>Nothing you don't.</em>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, marginTop: 48 }}>
            {[
              { week: 'WEEK 4', bg: 'var(--chartreuse)', title: 'One-Click Login', desc: 'Sign in with Google. Your workspace is ready in 3 seconds. No passwords, no forms.' },
              { week: 'WEEK 6', bg: 'var(--orange)', title: 'CSV Drag & Drop', desc: 'Drop your messy Reddit scraper export. PapaParse handles the chaos browser-side.' },
              { week: 'WEEK 5', bg: 'var(--purple)', title: 'Bento Grid Dashboard', desc: 'Clean, card-based lead pipeline that collapses beautifully on mobile.' },
              { week: 'WEEK 8', bg: 'var(--yellow)', title: 'Live Status Tracking', desc: 'Mark leads New → Drafted → Sent → Rejected. Syncs to DB instantly via Supabase.' },
              { week: 'WEEK 3', bg: 'var(--chartreuse)', title: 'Row-Level Security', desc: 'PostgreSQL RLS ensures users only ever see their own leads. Zero data leaks.' },
              { week: 'WEEK 7', bg: 'var(--black)', title: 'Serverless & Fast', desc: 'Next.js edge functions + Vercel global CDN. Dashboard loads in under 1 second.' },
            ].map(f => (
              <div key={f.title} className="feature-card">
                <span className="week-badge">{f.week}</span>
                <div className="icon-box" style={{ background: f.bg, marginBottom: 18 }}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="9" stroke={f.bg === 'var(--black)' ? 'white' : '#0D0D0D'} strokeWidth="2.5"/><path d="M7 11l2.5 2.5 5.5-5.5" stroke={f.bg === 'var(--black)' ? 'white' : '#0D0D0D'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h3 className="font-ui" style={{ fontSize: 18, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '80px 0', background: 'var(--black)' }} id="how-it-works">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11, color: 'var(--orange)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 12 }}>THE PROCESS</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(36px,4vw,52px)', color: 'var(--cream)', lineHeight: 1.1 }}>
            From Reddit noise<br /><em style={{ color: 'var(--chartreuse)' }}>to closed deals.</em>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0, marginTop: 60, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 28, left: 'calc(12.5%)', width: '75%', height: 0, borderTop: '3px dashed var(--orange)' }} />
            {[['1','Export CSV','Use any Reddit scraper tool. Export raw CSV data with post content.'],
              ['2','Upload & Parse','Drag and drop. PapaParse cleans it instantly in your browser.'],
              ['3','Review Leads','Dashboard shows intent signals, subreddit, and post preview.'],
              ['4','Track & Close','Update status per lead. Build your pipeline. Close deals.'],
            ].map(([n,title,body]) => (
              <div key={n} style={{ textAlign: 'center', padding: '0 16px', position: 'relative' }}>
                <div className="step-num">{n}</div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: 'var(--cream)', marginBottom: 8 }}>{title}</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: '#888', lineHeight: 1.6 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding: '80px 0', position: 'relative' }} id="pricing">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11, color: 'var(--orange)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 12 }}>SIMPLE PRICING</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(36px,4vw,52px)' }}><em>No surprises.</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, maxWidth: 840, margin: '48px auto 0', alignItems: 'start' }}>
            <div className="card" style={{ padding: '40px 36px', textAlign: 'left' }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12, color: 'var(--gray)', letterSpacing: '.08em', marginBottom: 8 }}>FREE PLAN</div>
              <div className="font-display" style={{ fontSize: 72, fontWeight: 700, lineHeight: 1 }}>$0</div>
              <div style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 24 }}>Forever free</div>
              <div style={{ borderTop: '2px solid #eee', paddingTop: 20, marginBottom: 28 }}>
                {['500 leads per month','CSV upload & parsing','Basic status tracking','1 campaign'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
                    <div style={{ width: 20, height: 20, background: 'var(--chartreuse)', border: '2px solid var(--black)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 11 }}>✓</div>{f}
                  </div>
                ))}
              </div>
              <Link href="/login" className="btn btn-secondary btn-full">Get Started</Link>
            </div>
            <div className="card" style={{ background: 'var(--orange)', padding: '40px 36px', textAlign: 'left', transform: 'rotate(1.5deg)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%) rotate(-4deg)', background: 'var(--chartreuse)', border: '2.5px solid var(--black)', borderRadius: 6, padding: '5px 14px', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11, whiteSpace: 'nowrap', boxShadow: '3px 3px 0 var(--black)' }}>MOST POPULAR ★</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12, color: 'var(--black)', letterSpacing: '.08em', marginBottom: 8 }}>PRO PLAN</div>
              <div className="font-display" style={{ fontSize: 72, fontWeight: 700, lineHeight: 1 }}>$29</div>
              <div style={{ fontSize: 13, color: 'var(--black)', marginBottom: 24 }}>per month</div>
              <div style={{ borderTop: '2px solid rgba(0,0,0,.2)', paddingTop: 20, marginBottom: 28 }}>
                {['Unlimited leads','AI email draft generation','Advanced analytics','Unlimited campaigns','Priority support'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
                    <div style={{ width: 20, height: 20, background: 'var(--chartreuse)', border: '2px solid var(--black)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 11 }}>✓</div>{f}
                  </div>
                ))}
              </div>
              <Link href="/login" className="btn btn-dark btn-full" style={{ boxShadow: '4px 4px 0 var(--chartreuse)' }}>Upgrade to Pro →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32 }}>
            <div style={{ maxWidth: 360 }}>
              <div className="footer-logo">Coldermail</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: '#888', marginBottom: 24 }}>Turn Reddit noise into revenue.</div>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                {['Features','Pricing','GitHub','Privacy'].map(l => <span key={l} className="footer-link">{l}</span>)}
              </div>
            </div>
            <div className="animate-float-alt">
              <svg width="80" height="100" viewBox="0 0 80 100">
                <circle cx="40" cy="38" r="28" fill="#C8F135" stroke="#0D0D0D" strokeWidth="3"/>
                <circle cx="33" cy="38" r="5" fill="white" stroke="#0D0D0D" strokeWidth="2"/><circle cx="33" cy="38" r="2.5" fill="#0D0D0D"/>
                <circle cx="47" cy="38" r="5" fill="white" stroke="#0D0D0D" strokeWidth="2"/><circle cx="47" cy="38" r="2.5" fill="#0D0D0D"/>
                <rect x="29" y="64" width="22" height="8" rx="2" fill="#FF5C00" stroke="#0D0D0D" strokeWidth="2.5"/>
                <rect x="31" y="72" width="18" height="6" rx="2" fill="#FF5C00" stroke="#0D0D0D" strokeWidth="2.5"/>
              </svg>
            </div>
          </div>
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid #222', fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: '#444' }}>
            Built during Sprint 1 MVP · SRM Institute of Science and Technology · CSBS 2025–26 · Sadham Mydeen S · RA2311042010053
          </div>
        </div>
      </footer>
    </div>
  )
}
