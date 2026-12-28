'use client'

import { useMemo, useRef, useState } from 'react'
import type { Flashcard } from '@/lib/learn/bank'
import { awardStudy } from '@/components/study-styles'

/**
 * Public flashcard deck in the Space's own review markup (.perspective /
 * .flip-inner / .flip-face / .review-actions / .btn.know / .btn.dont):
 * flip a card, mark it known or still learning, shuffle, track progress.
 * No account needed.
 */
export function FlashcardDeck({ cards, title }: { cards: Flashcard[]; title: string }) {
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState<Set<number>>(new Set())
  const [learning, setLearning] = useState<Set<number>>(new Set())
  const awarded = useRef<Set<number>>(new Set())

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
    const firstMark = !known.has(cardIndex) && !learning.has(cardIndex)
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
    if (!awarded.current.has(cardIndex)) {
      awarded.current.add(cardIndex)
      awardStudy({ xp: isKnown ? 2 : 1, done: firstMark ? 1 : 0, due: isKnown ? 0 : 1 })
    } else if (!isKnown) {
      awardStudy({ due: 0 })
    }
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
    <div>
      <div className="review-progress">
        <span>
          Card {pos + 1} of {cards.length} · Known {known.size} · Still learning {learning.size}
        </span>
        <span>
          <button type="button" className="btn secondary" onClick={shuffle} style={{ padding: '7px 14px' }}>
            Shuffle
          </button>{' '}
          <button type="button" className="btn secondary" onClick={reset} style={{ padding: '7px 14px' }}>
            Restart
          </button>
        </span>
      </div>
      <div className="bar light" aria-hidden>
        <i style={{ width: `${progress}%` }} />
      </div>

      <div className="perspective" style={{ marginTop: 14 }}>
        <div
          className={`flip-inner${flipped ? ' flipped' : ''}`}
          role="button"
          tabIndex={0}
          aria-label={`${title} flashcard ${pos + 1}: ${flipped ? 'answer shown, tap to see question' : 'tap to reveal answer'}`}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setFlipped((f) => !f)
            }
          }}
        >
          <div className="flip-face flip-front">
            <span className="tag" style={{ alignSelf: 'center' }}>
              Question
            </span>
            <div className="big">{card.front}</div>
            <div className="hint">Say the answer out loud, then tap to check</div>
          </div>
          <div className="flip-face flip-back">
            <span className="tag amber" style={{ alignSelf: 'center' }}>
              Answer
            </span>
            <div className="big">{card.back}</div>
            <div className="hint">Tap to flip back</div>
          </div>
        </div>
      </div>

      <div className="review-actions">
        <button type="button" className="btn secondary" onClick={() => go(pos - 1)}>
          ← Previous
        </button>
        <button type="button" className="btn dont" onClick={() => mark(false)}>
          Still learning
        </button>
        <button type="button" className="btn know" onClick={() => mark(true)}>
          I know this
        </button>
        <button type="button" className="btn secondary" onClick={() => go(pos + 1)}>
          Next →
        </button>
      </div>

      {done === cards.length && (
        <div className="card complete-row done" style={{ marginTop: 18 }}>
          <div>
            <b>Deck finished</b>
            <span>
              {known.size} known, {learning.size} still learning. Shuffle and redo the ones you
              missed — that repetition is where the memory is built.
            </span>
          </div>
          <button type="button" className="btn" onClick={shuffle}>
            Shuffle and redo
          </button>
        </div>
      )}
    </div>
  )
}
