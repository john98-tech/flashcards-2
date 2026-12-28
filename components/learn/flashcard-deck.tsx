'use client'

import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, X } from 'lucide-react'
import type { Flashcard } from '@/lib/learn/bank'
import { cn } from '@/lib/utils'

/**
 * Public flashcard deck: flip a card, mark it known or still learning,
 * shuffle, and track progress. No account needed.
 */
export function FlashcardDeck({ cards, title }: { cards: Flashcard[]; title: string }) {
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState<Set<number>>(new Set())
  const [learning, setLearning] = useState<Set<number>>(new Set())

  const cardIndex = order[pos]
  const card = cards[cardIndex]
  const done = known.size + learning.size

  const progress = useMemo(
    () => (cards.length === 0 ? 0 : Math.round((done / cards.length) * 100)),
    [cards.length, done],
  )

  function go(next: number) {
    setPos(((next % order.length) + order.length) % order.length)
    setFlipped(false)
  }

  function mark(isKnown: boolean) {
    setKnown((prev) => {
      const next = new Set(prev)
      if (isKnown) next.add(cardIndex)
      else next.delete(cardIndex)
      return next
    })
    setLearning((prev) => {
      const next = new Set(prev)
      if (isKnown) next.delete(cardIndex)
      else next.add(cardIndex)
      return next
    })
    go(pos + 1)
  }

  function shuffle() {
    const next = cards.map((_, i) => i)
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[next[i], next[j]] = [next[j], next[i]]
    }
    setOrder(next)
    setPos(0)
    setFlipped(false)
  }

  function reset() {
    setOrder(cards.map((_, i) => i))
    setPos(0)
    setFlipped(false)
    setKnown(new Set())
    setLearning(new Set())
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>
          Card {pos + 1} of {cards.length} · Known {known.size} · Still learning {learning.size}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={shuffle}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors hover:text-primary"
          >
            <Shuffle className="size-3.5" aria-hidden /> Shuffle
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors hover:text-primary"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Restart
          </button>
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={`${title} flashcard ${pos + 1}: ${flipped ? 'answer shown, tap to see question' : 'tap to reveal answer'}`}
        className={cn(
          'flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-3xl border p-8 text-center shadow-sm transition-colors',
          flipped ? 'border-primary/40 bg-accent/60' : 'bg-card/80 hover:border-primary/50',
        )}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {flipped ? 'Answer' : 'Question'}
        </span>
        <span className="max-w-2xl text-xl font-semibold leading-relaxed text-balance">
          {flipped ? card.back : card.front}
        </span>
        <span className="text-sm text-muted-foreground">
          {flipped ? 'Tap to flip back' : 'Say the answer out loud, then tap to check'}
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(pos - 1)}
          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden /> Previous
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => mark(false)}
            className="inline-flex items-center gap-1.5 rounded-full border border-destructive/40 px-4 py-2 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
          >
            <X className="size-4" aria-hidden /> Still learning
          </button>
          <button
            type="button"
            onClick={() => mark(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/50 px-4 py-2 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/10 dark:text-emerald-400"
          >
            <Check className="size-4" aria-hidden /> I know this
          </button>
        </div>
        <button
          type="button"
          onClick={() => go(pos + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:text-primary"
        >
          Next <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>

      {done === cards.length && (
        <p className="rounded-2xl border bg-card/80 px-5 py-4 text-center font-semibold">
          Deck finished: {known.size} known, {learning.size} still learning. Shuffle and redo the
          ones you missed — that repetition is where the memory is built.
        </p>
      )}
    </div>
  )
}
