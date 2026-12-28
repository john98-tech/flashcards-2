import type { Metadata } from 'next'
import Link from 'next/link'
import { StudyShell } from '@/components/study-shell'
import { Hero3D } from '@/components/study-styles'
import { STUDY_DECKS } from '@/lib/learn/study-decks'
import { BANK_DECKS, TOTAL_BANK_MCQ, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: 'Study | Kart w Ketab',
  description:
    'Choose flashcards or MCQ practice across biochemistry, blood and physiology. Free, no account needed.',
}

/**
 * The Space dashboard (hero + stats + continue card) inside its shell.
 * The sidebar menu holds only Flashcards and MCQ; picking one swaps the
 * menu to that section's lessons with a Back button on top.
 */
export default function StudyPage() {
  const first = BANK_DECKS[0]
  return (
    <StudyShell decks={STUDY_DECKS} eyebrow="Study" title="Pick your section">
      <div className="hero">
        <div className="hero-copy">
          <span className="tag">Kart w Ketab</span>
          <h1>Learn it once. Remember it for good.</h1>
          <p>
            {TOTAL_FLASHCARDS} flashcards and {TOTAL_BANK_MCQ} MCQs with explanations — biochemistry,
            blood and physiology, all in one calm place.
          </p>
          <div className="hero-ctas">
            <Link className="btn amber" href={`/learn/flashcards/${first.slug}`}>
              Continue learning →
            </Link>
            <Link className="btn secondary" href="/learn/flashcards">
              Browse decks
            </Link>
          </div>
        </div>
        <div className="hero-stage">
          <Hero3D />
          <div className="hero-hint">Move your mouse — it follows</div>
        </div>
      </div>

      <div className="stats">
        <div className="card stat">
          <b>{TOTAL_FLASHCARDS}</b>
          <span>Flashcards</span>
          <small>Flip, shuffle, mark what you know</small>
        </div>
        <div className="card stat">
          <b>{TOTAL_BANK_MCQ}</b>
          <span>MCQ questions</span>
          <small>Instant feedback and explanations</small>
        </div>
        <div className="card stat">
          <b>{BANK_DECKS.length}</b>
          <span>Topic decks</span>
          <small>Biochemistry, blood, physiology</small>
        </div>
        <div className="card stat">
          <b>Free</b>
          <span>No account</span>
          <small>Open a deck and start</small>
        </div>
      </div>

      <div className="section-head">
        <div>
          <h2>Pick your section</h2>
          <p>Two ways to drill the same facts.</p>
        </div>
      </div>
      <div className="grid-2">
        <div className="card module-card" style={{ marginBottom: 0 }}>
          <span className="tag">Flashcards</span>
          <div className="module-top">
            <div>
              <h3>{TOTAL_FLASHCARDS} flashcards</h3>
              <p>Ten decks of one hundred cards. Flip. Remember.</p>
            </div>
          </div>
          <p style={{ marginTop: 18 }}>
            <Link className="btn" href="/learn/flashcards">
              Start drilling →
            </Link>
          </p>
        </div>
        <div className="card module-card" style={{ marginBottom: 0 }}>
          <span className="tag amber">MCQ</span>
          <div className="module-top">
            <div>
              <h3>{TOTAL_BANK_MCQ} MCQs</h3>
              <p>Ten sets of one hundred questions, explained.</p>
            </div>
          </div>
          <p style={{ marginTop: 18 }}>
            <Link className="btn" href="/learn/mcq">
              Test yourself →
            </Link>
          </p>
        </div>
      </div>

      <div className="section-head">
        <div>
          <h2>Pick up where you left off</h2>
          <p>Your next deck, ready when you are.</p>
        </div>
      </div>
      <div className="card continue-card">
        <div className="grow">
          <span className="tag">{first.subject}</span> <span className="tag indigo">Flashcards</span>
          <h3>{first.topic}</h3>
          <p>{first.flashcards.length} cards. Say each answer out loud, then flip.</p>
        </div>
        <Link className="btn" href={`/learn/flashcards/${first.slug}`}>
          Open deck →
        </Link>
      </div>
    </StudyShell>
  )
}
