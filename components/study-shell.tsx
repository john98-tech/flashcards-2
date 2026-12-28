'use client'

/**
 * The «موقع الطلاب» Space shell, mounted as-is: same .layout / aside#sidebar /
 * .brand / .side-progress / nav.main-nav / .nav-item / .side-continue /
 * header.topbar / .crumb / .search-wrap markup and classes from mwq-ltlb.html
 * (styled by app/studyhub.css, the Space's own stylesheet).
 * Adaptations for the real site only: the menu holds ONLY Flashcards + MCQ;
 * picking one swaps the menu to that section's 10 decks grouped by subject
 * with a Back button on top; progress/streak/XP persist in localStorage.
 */
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { StudyCursor, StudyHubHead } from '@/components/study-styles'

export type StudyDeck = { slug: string; subject: string; topic: string; count: number }
type Section = 'flashcards' | 'mcq'

const STORE = 'kart-studyhub-v1'
type Progress = { xp: number; streak: number; lastDay: string; due: number; done: number }
const DEFAULT_PROGRESS: Progress = { xp: 0, streak: 1, lastDay: '', due: 0, done: 0 }

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORE)
    if (!raw) return { ...DEFAULT_PROGRESS }
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULT_PROGRESS }
  }
}

function saveProgress(p: Progress) {
  try {
    localStorage.setItem(STORE, JSON.stringify(p))
  } catch {
    /* no-op */
  }
}

/* Space nav icons, verbatim SVG paths (Daily Review / Roadmap). */
function FlashcardsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 12a9 9 0 1 1-2.6-6.4" />
      <path d="M21 3v6h-6" />
    </svg>
  )
}
function McqIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="m3 6 1.2 1.2L7 4.5M3 12l1.2 1.2L7 10.5M3 18l1.2 1.2L7 16.5" />
    </svg>
  )
}

export function StudyShell({
  section,
  activeDeck,
  decks,
  eyebrow,
  title,
  intro,
  meta,
  children,
}: {
  section?: Section
  activeDeck?: string
  decks: Record<Section, StudyDeck[]>
  eyebrow: string
  title: string
  intro?: string
  meta?: string
  children: ReactNode
}) {
  const router = useRouter()
  const [view, setView] = useState<Section | null>(section ?? null)
  const [progress, setProgress] = useState<Progress>(DEFAULT_PROGRESS)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const sidebarRef = useRef<HTMLElement>(null)

  const totalItems = useMemo(
    () =>
      decks.flashcards.reduce((s, d) => s + d.count, 0) + decks.mcq.reduce((s, d) => s + d.count, 0),
    [decks],
  )
  const pct = totalItems ? Math.min(100, Math.round((progress.done / totalItems) * 100)) : 0
  const level = Math.floor(progress.xp / 100) + 1

  const nextDeck = useMemo(() => {
    if (section && activeDeck) {
      const list = decks[section]
      const idx = list.findIndex((d) => d.slug === activeDeck)
      if (idx >= 0 && idx + 1 < list.length) return { section, deck: list[idx + 1] }
      if (section === 'flashcards' && decks.mcq[0]) return { section: 'mcq' as Section, deck: decks.mcq[0] }
    }
    return decks.flashcards[0] ? { section: 'flashcards' as Section, deck: decks.flashcards[0] } : null
  }, [section, activeDeck, decks])

  useEffect(() => {
    const today = new Date().toDateString()
    setProgress((prev) => {
      const loaded = loadProgress()
      if (loaded.lastDay && loaded.lastDay !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString()
        loaded.streak = loaded.lastDay === yesterday ? loaded.streak + 1 : 1
      }
      loaded.lastDay = today
      saveProgress(loaded)
      return loaded
    })
    const onAward = (e: Event) => {
      const detail = (e as CustomEvent<{ xp?: number; done?: number; due?: number }>).detail || {}
      setProgress((prev) => {
        const next: Progress = {
          ...prev,
          xp: prev.xp + (detail.xp || 0),
          done: prev.done + (detail.done || 0),
          due: Math.max(0, prev.due + (detail.due || 0)),
          lastDay: new Date().toDateString(),
        }
        saveProgress(next)
        return next
      })
    }
    window.addEventListener('kart-study-award', onAward)
    return () => window.removeEventListener('kart-study-award', onAward)
  }, [])

  const subjects = view ? [...new Set(decks[view].map((d) => d.subject))] : []
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const all: { section: Section; deck: StudyDeck }[] = [
      ...decks.flashcards.map((deck) => ({ section: 'flashcards' as Section, deck })),
      ...decks.mcq.map((deck) => ({ section: 'mcq' as Section, deck })),
    ]
    return all
      .filter(
        ({ deck }) =>
          deck.topic.toLowerCase().includes(q) || deck.subject.toLowerCase().includes(q),
      )
      .slice(0, 8)
  }, [query, decks])

  /* toggleDrawer() from the Space: on small screens the sidebar sits below
   * the content, so the menu button scrolls to it. */
  const toggleDrawer = () => {
    sidebarRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  /* continueLearning() from the Space: jump to the next unfinished deck. */
  const continueLearning = () => {
    if (nextDeck) router.push(`/learn/${nextDeck.section}/${nextDeck.deck.slug}`)
  }

  return (
    <div dir="ltr" lang="en" className="studyhub">
      <StudyHubHead />
      <StudyCursor />
      <div className="layout">
        <aside id="sidebar" aria-label="Main navigation" ref={sidebarRef}>
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 0 4 5.5v14Z"
                  stroke="#fff"
                  strokeWidth="1.8"
                />
                <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" stroke="#E3B34E" strokeWidth="1.8" />
              </svg>
            </span>
            <span>
              <b>Kart w Ketab</b>
              <small>LEARNING PLATFORM</small>
            </span>
          </Link>

          <div className="side-progress">
            <div className="row">
              <span>Overall progress</span>
              <b id="sb-pct">{pct}%</b>
            </div>
            <div className="bar">
              <i id="sb-bar" style={{ width: `${pct}%` }} />
            </div>
            <div className="side-meta">
              <span>
                <b id="sb-streak">{progress.streak}</b>Day streak
              </span>
              <span>
                <b id="sb-xp">{progress.xp}</b>XP · Lv{' '}
                <span
                  id="sb-level"
                  style={{
                    display: 'inline',
                    background: 'none',
                    padding: 0,
                    fontSize: 15,
                    color: '#fff',
                  }}
                >
                  {level}
                </span>
              </span>
              <span>
                <b id="sb-due-chip">{progress.due}</b>Cards due
              </span>
            </div>
          </div>

          {view === null ? (
            <nav className="main-nav" aria-label="Sections">
              <div className="nav-label">Practice</div>
              <button
                type="button"
                className={`nav-item${section === 'flashcards' ? ' active' : ''}`}
                data-nav="flashcards"
                onClick={() => setView('flashcards')}
              >
                <FlashcardsIcon />
                Flashcards
                <span className="count">{decks.flashcards.reduce((s, d) => s + d.count, 0)}</span>
              </button>
              <button
                type="button"
                className={`nav-item${section === 'mcq' ? ' active' : ''}`}
                data-nav="mcq"
                onClick={() => setView('mcq')}
              >
                <McqIcon />
                MCQ
                <span className="count">{decks.mcq.reduce((s, d) => s + d.count, 0)}</span>
              </button>
            </nav>
          ) : (
            <nav className="main-nav" aria-label={`${view === 'flashcards' ? 'Flashcards' : 'MCQ'} lessons`}>
              <button type="button" className="nav-item" onClick={() => setView(null)}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <div className="nav-label">{view === 'flashcards' ? 'Flashcards' : 'MCQ'} lessons</div>
              {subjects.map((subject) => (
                <div key={subject}>
                  <div className="nav-label">{subject}</div>
                  {decks[view]
                    .filter((d) => d.subject === subject)
                    .map((d) => (
                      <Link
                        key={d.slug}
                        href={`/learn/${view}/${d.slug}`}
                        className={`nav-item${activeDeck === d.slug && section === view ? ' active' : ''}`}
                        aria-current={activeDeck === d.slug && section === view ? 'page' : undefined}
                      >
                        {d.topic}
                        <span className="count">{d.count}</span>
                      </Link>
                    ))}
                </div>
              ))}
            </nav>
          )}

          <div className="side-continue">
            <button type="button" onClick={continueLearning}>
              Continue learning →
            </button>
            <small id="sb-next">
              {nextDeck ? `Next: ${nextDeck.deck.topic}` : 'Pick up where you left off'}
            </small>
          </div>
        </aside>

        <div className="main-col">
          <header className="topbar">
            <div className="topbar-inner">
              <button className="menu-btn" onClick={toggleDrawer} aria-label="Open navigation">
                ☰
              </button>
              <div className="crumb" id="crumb">
                {eyebrow} &nbsp;/&nbsp; <b>{title}</b>
              </div>
              <div className="search-wrap">
                <input
                  id="search"
                  type="text"
                  placeholder="Search sections…"
                  autoComplete="off"
                  aria-label="Search sections"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setSearchOpen(true)
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                />
                {searchOpen && query.trim() && (
                  <div className="search-drop" id="search-drop">
                    {searchResults.length === 0 ? (
                      <button type="button">No sections match “{query.trim()}”</button>
                    ) : (
                      searchResults.map(({ section: s, deck }) => (
                        <button
                          key={`${s}-${deck.slug}`}
                          type="button"
                          onMouseDown={() => router.push(`/learn/${s}/${deck.slug}`)}
                        >
                          {deck.topic}
                          <small>
                            {deck.subject} · {s === 'flashcards' ? 'Flashcards' : 'MCQ'} · {deck.count}
                          </small>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </header>
          <main id="main">
            <div className="enter">
              <div className="page-head">
                <span className="tag">{eyebrow}</span>
                <h1 style={{ marginTop: 12 }}>{title}</h1>
                {intro && <p>{intro}</p>}
                {meta && (
                  <p style={{ marginTop: 12 }}>
                    <span className="tag amber">{meta}</span>
                  </p>
                )}
              </div>
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
