'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Home, Compass, Plus, Menu, X } from 'lucide-react';

export default function Navbar() {
  const path = usePathname();
  const [user,    setUser]    = useState('');
  const [editing, setEditing] = useState(false);
  const [draft,   setDraft]   = useState('');
  const [menu,    setMenu]    = useState(false);
  const [err,     setErr]     = useState('');

  useEffect(() => {
    const newKey = localStorage.getItem('bagwork_user');
    if (!newKey) {
      const old = localStorage.getItem('bagwork_user_old');
      if (old) { localStorage.setItem('bagwork_user', old); }
    }
    const s = localStorage.getItem('bagwork_user');
    if (s) setUser(s);
    else   setEditing(true);
  }, []);

  const save = () => {
    const v = draft.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 25);
    if (v.length < 2) { setErr('At least 2 characters'); return; }
    localStorage.setItem('bagwork_user', v);
    setUser(v);
    setEditing(false);
    setErr('');
  };

  const navLinks = [
    { href: '/',        label: 'Home',    Icon: Home    },
    { href: '/explore', label: 'Explore', Icon: Compass },
  ];

  return (
    <>
      {/* Username modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-bag-border2 rounded-2xl p-8 w-full max-w-sm shadow-2xl scale-in">
            <div className="w-10 h-10 rounded-xl bg-bag-accent flex items-center justify-center mb-5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold text-bag-text mb-1">Welcome to <span className="text-bag-accent">Bagwork</span></h2>
            <p className="text-bag-dim text-sm mb-5 leading-relaxed">
              Pick a username to join and create communities for BagsApp tokens.
            </p>
            <label className="label">Username</label>
            <input
              className="input mb-1"
              placeholder="e.g. bags_holder"
              value={draft}
              onChange={e => { setDraft(e.target.value); setErr(''); }}
              onKeyDown={e => e.key === 'Enter' && save()}
              maxLength={25}
              autoFocus
            />
            {err
              ? <p className="text-xs text-red-500 mb-4">{err}</p>
              : <p className="text-xs text-bag-muted mb-4">Letters, numbers, _ and - · 2–25 chars</p>
            }
            <button className="btn-primary w-full" onClick={save} disabled={draft.trim().length < 2}>
              Let's Go
            </button>
          </div>
        </div>
      )}

      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-bag-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

          <Link href="/" className="flex items-center shrink-0">
            <span className="font-bold text-[17px] tracking-tight">
              <span className="text-bag-text">Bag</span><span className="text-bag-accent">work</span>
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-0.5">
            {navLinks.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 ${
                  path === href
                    ? 'text-bag-accent bg-bag-accent/10'
                    : 'text-bag-dim hover:text-bag-text hover:bg-bag-surface'
                }`}
              >
                <Icon size={14} />
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/create"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-semibold border transition-all duration-150 ${
                path === '/create'
                  ? 'bg-bag-accent border-bag-accent text-white'
                  : 'border-bag-accent/50 text-bag-accent hover:bg-bag-accent hover:text-white'
              }`}
            >
              <Plus size={13} />
              Create
            </Link>

            {user ? (
              <button
                onClick={() => { setDraft(user); setEditing(true); }}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-bag-border hover:border-bag-border2 bg-white transition-all"
              >
                <div className="w-5 h-5 rounded-full bg-bag-accent flex items-center justify-center text-[10px] font-bold text-white uppercase">
                  {user[0]}
                </div>
                <span className="text-bag-text hidden sm:inline text-[13px] font-medium">{user}</span>
              </button>
            ) : (
              <button onClick={() => setEditing(true)} className="btn-secondary text-xs py-1.5 px-3">
                Set Username
              </button>
            )}

            <button className="sm:hidden p-2 text-bag-muted hover:text-bag-text transition-colors" onClick={() => setMenu(!menu)}>
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menu && (
          <div className="sm:hidden border-t border-bag-border bg-bag-surface px-4 py-3 flex flex-col gap-1 fade-up">
            {navLinks.map(({ href, label, Icon }) => (
              <Link key={href} href={href} onClick={() => setMenu(false)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  path === href ? 'text-bag-accent bg-bag-accent/10' : 'text-bag-dim hover:text-bag-text'
                }`}
              >
                <Icon size={15} />{label}
              </Link>
            ))}
            <Link href="/create" onClick={() => setMenu(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-bag-accent hover:bg-bag-accent/10 transition-colors"
            >
              <Plus size={15} />Create Community
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
