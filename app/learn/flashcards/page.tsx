import type { Metadata } from 'next'
import Link from 'next/link'
import { StudyShell } from '@/components/study-shell'
import { STUDY_DECKS } from '@/lib/learn/study-decks'
import { BANK_DECKS, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: '1000 Free Medical Flashcards by Topic | Kart w Ketab',
  description:
    'One thousand free flashcards for medical students across biochemistry, blood and physiology: flip each card, mark what you know, and drill what you miss. No account needed.',
}

const SUBJECT_ORDER = ['Biochemistry', 'Blood', 'Physiology']

export default function FlashcardsPage() {
  return (
    <StudyShell
      section="flashcards"
      decks={STUDY_DECKS}
      eyebrow="Flashcards"
      title={`${TOTAL_FLASHCARDS} flashcards, topic by topic`}
      intro="Ten decks of one hundred cards each, covering the biochemistry, blood and physiology facts examiners return to again and again. Flip a card only after you have said the answer out loud, mark it known or still learning, and shuffle the deck to stop yourself memorizing the order instead of the facts. Everything is free and needs no account."
      meta={`${TOTAL_FLASHCARDS} cards · ${BANK_DECKS.length} decks · free, no login`}
    >
      <div className="card keypoints" style={{ marginTop: 0 }}>
        <h3>How to use these decks</h3>
        <ul>
          <li>
            Work one deck at a time and be honest with the two buttons. A card you half-know is a
            card you do not know yet: mark it still learning and let it come back. The cards you
            keep missing are a map of exactly what to re-read in the lessons before your next
            session.
          </li>
          <li>
            Short daily sessions beat one long cram. Twenty cards a day, every day, with the missed
            ones repeated, will carry a whole subject into long-term memory far better than a
            single heroic night before the exam.
          </li>
        </ul>
      </div>

      <div className="section-head">
        <div>
          <h2>Your decks</h2>
          <p>Grouped by subject, one hundred cards each.</p>
        </div>
      </div>
      <div className="card module-card">
        {SUBJECT_ORDER.map((subject) => (
          <div className="subject" key={subject} style={{ borderTop: 'none', marginTop: 0 }}>
            <div className="subject-head">
              <h4>{subject}</h4>
              <span>
                {BANK_DECKS.filter((d) => d.subject === subject).length} decks
              </span>
            </div>
            {BANK_DECKS.filter((deck) => deck.subject === subject).map((deck) => (
              <Link key={deck.slug} href={`/learn/flashcards/${deck.slug}`} className="topic-row">
                <span className="state" aria-hidden />
                <span>{deck.topic}</span>
                <span className="kind">Flashcards</span>
                <span className="mins">{deck.flashcards.length} cards</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </StudyShell>
  )
}
