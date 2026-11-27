'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, FolderOpen, Layers, Lock, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DeckGroup, DeckSummary } from '@/lib/decks'
import { demoDeckSummary, demoGroup } from '@/lib/demo-data'
import { useDemoState } from '@/lib/demo-tour'

type BrowserDeck = DeckSummary & { open: boolean }
type BrowserGroup = DeckGroup & { decks: BrowserDeck[] }

export function GroupBrowser({ groups: realGroups }: { groups: BrowserGroup[] }) {
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const groupId = new URLSearchParams(window.location.search).get('group')
    if (groupId) setSelectedGroupId(groupId)
  }, [])

  useEffect(() => {
    try {
      const savedGroupId = sessionStorage.getItem('flashcards-return-group')
      if (savedGroupId && realGroups.some((group) => group.id === savedGroupId)) {
        setSelectedGroupId(savedGroupId)
      }
      sessionStorage.removeItem('flashcards-return-group')
    } catch {
      // Browsing still works if session storage is unavailable.
    }
  }, [realGroups])
  const [deckProgress, setDeckProgress] = useState<Record<string, { completed: number; percent: number }>>({})

  const refreshProgress = useCallback(() => {
    try {
      const next: Record<string, { completed: number; percent: number }> = {}
      for (const group of realGroups) {
        for (const deck of group.decks) {
          const raw = localStorage.getItem(`sammaa-progress-${deck.id}`)
          const saved: unknown = raw ? JSON.parse(raw) : []
          // StudySession stores progress as an object with a `known` array; older saves may be arrays.
          const savedIds = Array.isArray(saved)
            ? saved
            : saved && typeof saved === 'object' && 'known' in saved && Array.isArray(saved.known)
              ? saved.known
              : []
          const known = new Set(savedIds.filter((id): id is string => typeof id === 'string'))
          const completed = Math.min(known.size, deck.cardCount)
          next[deck.id] = { completed, percent: deck.cardCount > 0 ? Math.round((completed / deck.cardCount) * 100) : 0 }
        }
      }
      setDeckProgress(next)
    } catch {
      // Progress indicators should never prevent the deck browser from rendering.
    }
  }, [realGroups])

  useEffect(() => {
    const groupFromUrl = new URLSearchParams(window.location.search).get('group')
    if (groupFromUrl) setSelectedGroupId(groupFromUrl)
  }, [])

  useEffect(() => {
    refreshProgress()
    const onStorage = () => refreshProgress()
    const onVisible = () => {
      if (document.visibilityState === 'visible') refreshProgress()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', onStorage)
    window.addEventListener('focus', onStorage)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', onStorage)
      window.removeEventListener('focus', onStorage)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [refreshProgress])
  const demo = useDemoState()
  // While the guided tour runs, only the tutorial's demo group is listed.
  const groups: BrowserGroup[] = demo.active
    ? [{ ...demoGroup, decks: [{ ...demoDeckSummary, open: demo.unlocked }] }]
    : realGroups
  const selectedGroup = groups.find((group) => group.id === selectedGroupId)
  const q = query.trim().toLowerCase()
  const matches = (text: string) => q === '' || text.toLowerCase().includes(q)
  const visibleGroups = groups.filter(
    (group) =>
      matches(group.name) ||
      group.decks.some((deck) => matches(deck.title) || matches(deck.subject)),
  )
  const visibleDecks = selectedGroup
    ? selectedGroup.decks.filter(
        (deck) => matches(deck.title) || matches(deck.subject) || matches(deck.description),
      )
    : []

  const searchBox = (
    <div className="relative" dir="rtl">
      <Search className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث عن مادة أو مجموعة كروت..."
        aria-label="ابحث عن مادة أو مجموعة كروت"
        className="w-full rounded-full border bg-card py-2.5 pl-4 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40"
      />
    </div>
  )

  if (groups.length === 0) {
    return (
      <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
        No decks published yet.
      </p>
    )
  }

  if (selectedGroup) {
    return (
      <section key={selectedGroup.id} className="group-view-enter">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <FolderOpen className="size-5" aria-hidden />
            </span>
            <h2 className="truncate text-xl font-bold sm:text-2xl" dir="auto">{selectedGroup.name}</h2>
          </div>
          <button
            type="button"
            onClick={() => setSelectedGroupId(null)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur transition-all hover:border-primary/40 hover:bg-accent/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden />
            رجوع
          </button>
        </div>
        <div className="mb-5">{searchBox}</div>
        {visibleDecks.length === 0 ? (
          <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            مفيش نتائج مطابقة لـ «{query}» — جرّب كلمة تانية.
          </p>
        ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDecks.map((deck, index) => (
            <li key={deck.id} className="group-card-enter" style={{ animationDelay: `${Math.min(index * 65, 390)}ms` }}>
              <Link
                href={`/decks/${deck.id}?group=${encodeURIComponent(selectedGroup.id)}`}
                onClick={() => {
                  try {
                    sessionStorage.setItem('flashcards-return-group', selectedGroup.id)
                  } catch {
                    // The deck remains accessible if session storage is unavailable.
                  }
                }}
                data-tour="deck-card"
                data-tour-action="open-deck"
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-muted" aria-hidden>
                  <div
                    className="h-full rounded-r-full bg-primary transition-[width] duration-700 ease-out"
                    style={{ width: `${deckProgress[deck.id]?.percent ?? 0}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="w-fit rounded-md bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                    {deck.subject}
                  </span>
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 text-xs font-medium',
                      deck.isFree ? 'bg-success/15 text-success' : 'bg-highlight text-highlight-foreground',
                    )}
                  >
                    {deck.isFree ? 'Free' : deck.open ? 'Unlocked' : 'Paid'}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold" dir="auto">{deck.title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground" dir="auto">
                  {deck.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span dir="ltr" className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground">
                    <Layers className="size-4 shrink-0" aria-hidden />
                    <span>{deck.cardCount} cards · {deck.blankCount} blanks</span>
                  </span>
                  {deck.open ? (
                    <span className="flex items-center gap-1 font-medium text-primary">
                      Start
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 font-medium text-muted-foreground">
                      <Lock className="size-4" aria-hidden /> Locked
                    </span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
        )}
      </section>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {searchBox}
      {visibleGroups.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          مفيش نتائج مطابقة لـ «{query}» — جرّب كلمة تانية.
        </p>
      ) : (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {visibleGroups.map((group, index) => {
        const cardCount = group.decks.reduce((sum, deck) => sum + deck.cardCount, 0)
        return (
          <li key={group.id} className="group-card-enter" style={{ animationDelay: `${Math.min(index * 90, 450)}ms` }}>
            <button
              type="button"
              onClick={() => setSelectedGroupId(group.id)}
              data-tour="group-card"
              data-tour-action="open-group"
              aria-label={`Open ${group.name}, ${group.decks.length} ${group.decks.length === 1 ? 'deck' : 'decks'}`}
              className="group relative flex h-full min-h-48 w-full flex-col overflow-hidden rounded-xl border bg-card p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="group-card-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex w-full items-start justify-between gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-accent text-primary shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                  <FolderOpen className="size-5" aria-hidden />
                </span>
                <span className="rounded-md border bg-background/80 px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                  {group.decks.length} {group.decks.length === 1 ? 'deck' : 'decks'}
                </span>
              </div>
              <div className="relative mt-5 flex-1">
                <p className="text-xs font-semibold text-primary">Study collection</p>
                <h2 className="mt-1 text-xl font-bold leading-snug" dir="auto">{group.name}</h2>
              </div>
              <div className="relative mt-4 flex w-full items-center justify-between border-t border-border/70 pt-3 text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Layers className="size-4" aria-hidden />
                  {cardCount} cards
                </span>
                <span className="flex items-center gap-1 font-medium text-primary">
                  Browse group
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </button>
          </li>
        )
      })}
    </ul>
      )}
    </div>
  )
}