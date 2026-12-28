'use client'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { ArrowLeft, Layers, ListChecks, Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { StudyStyles } from '@/components/study-styles'

export type StudyDeck = { slug: string; subject: string; topic: string; count: number }
type Section = 'flashcards' | 'mcq'

const SECTIONS: { id: Section; label: string; icon: typeof Layers; href: string }[] = [
  { id: 'flashcards', label: 'Flashcards', icon: Layers, href: '/learn/flashcards' },
  { id: 'mcq', label: 'MCQ', icon: ListChecks, href: '/learn/mcq' },
]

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
  const [view, setView] = useState<Section | null>(section ?? null)
  const [open, setOpen] = useState(false)
  const subjects = view ? [...new Set(decks[view].map((d) => d.subject))] : []

  const menu = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2.5 px-5 pb-5 pt-6 font-bold text-white">
        <Logo size={30} className="size-8" />
        <span className="text-lg tracking-tight">Kart w Ketab</span>
      </Link>
      {view === null ? (
        <nav aria-label="Study sections" className="flex flex-col gap-2 px-3">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setView(s.id)}
              className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left font-semibold text-teal-50/90 transition hover:bg-white/10 hover:text-white"
            >
              <s.icon className="size-5 shrink-0" aria-hidden />
              {s.label}
            </button>
          ))}
        </nav>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col">
          <button
            type="button"
            onClick={() => setView(null)}
            className="mx-3 mb-3 flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <ArrowLeft className="size-4" aria-hidden /> Back
          </button>
          <p className="px-5 pb-2 text-xs font-semibold uppercase tracking-widest text-teal-200/70">
            {view === 'flashcards' ? 'Flashcards' : 'MCQ'} lessons
          </p>
          <nav aria-label="Lessons" className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
            {subjects.map((subject) => (
              <div key={subject} className="mb-4">
                <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-teal-200/50">{subject}</p>
                <ul className="flex flex-col gap-1">
                  {decks[view].filter((d) => d.subject === subject).map((d) => (
                    <li key={d.slug}>
                      <Link
                        href={`/learn/${view}/${d.slug}`}
                        onClick={() => setOpen(false)}
                        aria-current={activeDeck === d.slug && section === view ? 'page' : undefined}
                        className={`block rounded-xl px-3 py-2 text-sm leading-snug transition ${
                          activeDeck === d.slug && section === view
                            ? 'bg-teal-400/25 font-semibold text-white'
                            : 'text-teal-50/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {d.topic}
                        <span className="block text-xs text-teal-200/60">{d.count} {view === 'flashcards' ? 'cards' : 'questions'}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  )

  return (
    <div dir="ltr" lang="en" className="study-scope flex min-h-dvh flex-col lg:flex-row">
      <StudyStyles />
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 bg-[#10282D] lg:block">{menu}</aside>
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#10282D] px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2 font-bold text-white">
          <Logo size={26} className="size-7" /> Kart w Ketab
        </Link>
        <button type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu" className="rounded-xl bg-white/10 p-2 text-white">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>
      {open && <div className="bg-[#10282D] lg:hidden">{menu}</div>}
      <main className="min-w-0 flex-1 px-4 pb-16 pt-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17252B] sm:text-4xl">{title}</h1>
          {intro && <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{intro}</p>}
          {meta && (
            <p className="mt-4 inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">{meta}</p>
          )}
          <div className="mt-10">{children}</div>
        </div>
      </main>
    </div>
  )
}
