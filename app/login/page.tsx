'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailLoading, setEmailLoading] = useState(false)
  const [msg, setMsg] = useState('')

  async function handleGoogle() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback` }
    })
    if (error) { setMsg('Google sign-in failed: ' + error.message); setLoading(false) }
  }

  async function handleEmail() {
    if (!email || !email.includes('@')) { setMsg('Please enter a valid email'); return }
    setEmailLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback` }
    })
    setEmailLoading(false)
    if (error) setMsg('Error: ' + error.message)
    else setMsg('✓ Magic link sent to ' + email)
  }

  return (
    <div className="login-layout">
      {/* LEFT */}
      <div className="login-left">
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(42px,5vw,64px)', color: 'var(--cream)', lineHeight: 1.05, marginBottom: 32 }}>
            Your leads.<br /><em style={{ color: 'var(--chartreuse)' }}>Organized.</em>
          </h1>
          <div style={{ position: 'relative', height: 180, margin: '0 auto', maxWidth: 320 }}>
            {[
              { text: '📊 4,512 Leads Ready', bg: 'var(--chartreuse)', top: 0, left: 10, rotate: 4, anim: 'float 3s ease-in-out infinite' },
              { text: '📈 32.4% Response Rate', bg: 'var(--yellow)', top: 40, right: 0, rotate: -3, anim: 'float-alt 3.5s ease-in-out infinite' },
              { text: '✦ 219 AI Drafts', bg: 'var(--cream)', top: 90, left: 30, rotate: 2, anim: 'float 4s ease-in-out infinite .5s' },
            ].map(c => (
              <div key={c.text} style={{ position: 'absolute', top: c.top, left: (c as any).left, right: (c as any).right, background: c.bg, border: '3px solid var(--black)', borderRadius: 8, boxShadow: '5px 5px 0 var(--black)', padding: '12px 18px', transform: `rotate(${c.rotate}deg)`, animation: c.anim }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13 }}>{c.text}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Alien */}
        <div style={{ position: 'absolute', bottom: -20, left: 30, animation: 'float 3.5s ease-in-out infinite', opacity: .9 }}>
          <svg width="150" height="180" viewBox="0 0 130 155">
            <ellipse cx="65" cy="82" rx="40" ry="48" fill="#C8F135" stroke="#0D0D0D" strokeWidth="3"/>
            <circle cx="50" cy="72" r="12" fill="white" stroke="#0D0D0D" strokeWidth="2.5"/>
            <circle cx="50" cy="72" r="6" fill="#0D0D0D"/><circle cx="53" cy="69" r="2" fill="white"/>
            <circle cx="80" cy="72" r="12" fill="white" stroke="#0D0D0D" strokeWidth="2.5"/>
            <circle cx="80" cy="72" r="6" fill="#0D0D0D"/><circle cx="83" cy="69" r="2" fill="white"/>
            <line x1="65" y1="34" x2="58" y2="14" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="56" cy="11" r="6" fill="#FF5C00" stroke="#0D0D0D" strokeWidth="2.5"/>
            <path d="M50,92 Q65,102 80,92" stroke="#0D0D0D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
        {/* Dots */}
        <div style={{ position: 'absolute', top: 20, right: 20, opacity: .3 }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            {[10,30,50,70].flatMap(x => [10,30,50,70].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#C8F135"/>))}
          </svg>
        </div>
      </div>

      {/* RIGHT */}
      <div className="login-right">
        <div style={{ width: '100%', maxWidth: 400 }}>
          <Link href="/" style={{ background: 'none', border: 'none', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--gray)', cursor: 'pointer', marginBottom: 32, display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}>← Back</Link>
          <div style={{ background: 'var(--white)', border: '3px solid var(--black)', borderRadius: 10, boxShadow: '8px 8px 0 var(--black)', padding: '44px 40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
              <svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--orange)" stroke="var(--black)" strokeWidth="2"/><path d="M7 12l3 3 7-7" stroke="var(--black)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18 }}>Coldermail</span>
            </div>
            <h2 className="font-display" style={{ fontSize: 40, fontStyle: 'italic', marginBottom: 6 }}>Sign in.</h2>
            <p style={{ fontSize: 14, color: 'var(--gray)', marginBottom: 28 }}>One click. Your leads await.</p>

            <button className="btn btn-secondary btn-full" style={{ height: 56, fontSize: 15, marginBottom: 16, position: 'relative' }} onClick={handleGoogle} disabled={loading}>
              <svg width="20" height="20" viewBox="0 0 20 20"><path d="M19.6 10.23c0-.68-.06-1.36-.17-2H10v3.8h5.4a4.6 4.6 0 01-2 3.02v2.5h3.25c1.9-1.75 3-4.33 3-7.32z" fill="#4285F4"/><path d="M10 20c2.7 0 4.97-.89 6.63-2.42l-3.24-2.51c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.07v2.6A10 10 0 0010 20z" fill="#34A853"/><path d="M4.41 11.91A5.95 5.95 0 014.1 10c0-.66.11-1.3.31-1.91V5.49H1.07A10 10 0 000 10c0 1.61.39 3.14 1.07 4.51l3.34-2.6z" fill="#FBBC05"/><path d="M10 3.97c1.47 0 2.78.5 3.82 1.5l2.86-2.86C14.97.98 12.7 0 10 0A10 10 0 001.07 5.49l3.34 2.6C5.2 5.73 7.4 3.97 10 3.97z" fill="#EA4335"/></svg>
              {loading ? 'Signing in...' : 'Continue with Google'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0' }}>
              <div style={{ flex: 1, height: 1, background: '#ddd' }} />
              <span style={{ fontSize: 13, color: '#999' }}>or</span>
              <div style={{ flex: 1, height: 1, background: '#ddd' }} />
            </div>

            <input type="email" className="brutal-input" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom: 12 }} />
            <button className="btn btn-primary btn-full" style={{ height: 48, fontSize: 14 }} onClick={handleEmail} disabled={emailLoading}>
              {emailLoading ? 'Sending...' : 'Continue with Email →'}
            </button>

            {msg && <p style={{ textAlign: 'center', fontSize: 13, marginTop: 12, color: msg.startsWith('✓') ? 'green' : 'var(--red)' }}>{msg}</p>}
            <p style={{ textAlign: 'center', fontSize: 12, color: '#999', marginTop: 16 }}>No credit card required. Free forever.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
