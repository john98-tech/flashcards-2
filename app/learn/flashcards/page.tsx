import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Layers } from 'lucide-react'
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
    <StudyShell section="flashcards" decks={STUDY_DECKS}
      eyebrow="Flashcards"
      title={`${TOTAL_FLASHCARDS} flashcards, topic by topic`}
      intro="Ten decks of one hundred cards each, covering the biochemistry, blood and physiology facts examiners return to again and again. Flip a card only after you have said the answer out loud, mark it known or still learning, and shuffle the deck to stop yourself memorizing the order instead of the facts. Everything is free and needs no account."
      meta={`${TOTAL_FLASHCARDS} cards · ${BANK_DECKS.length} decks · free, no login`}
    >
      <div className="flex flex-col gap-12">
        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">How to use these decks</h2>
          <div className="mt-3 flex flex-col gap-3 leading-relaxed text-foreground/85">
            <p>
              Work one deck at a time and be honest with the two buttons. A card you half-know is a
              card you do not know yet: mark it still learning and let it come back. The cards you
              keep missing are a map of exactly what to re-read in the lessons before your next
              session.
            </p>
            <p>
              Short daily sessions beat one long cram. Twenty cards a day, every day, with the
              missed ones repeated, will carry a whole subject into long-term memory far better
              than a single heroic night before the exam.
            </p>
          </div>
        </section>

        {SUBJECT_ORDER.map((subject) => (
          <section key={subject} aria-label={`${subject} flashcard decks`}>
            <h2 className="text-2xl font-bold">{subject}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {BANK_DECKS.filter((deck) => deck.subject === subject).map((deck) => (
                <Link
                  key={deck.slug}
                  href={`/learn/flashcards/${deck.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
                >
                  <span>
                    <span className="font-bold leading-snug group-hover:text-primary">
                      {deck.topic}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {deck.flashcards.length} flashcards · flip, shuffle, track progress
                    </span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </StudyShell>
  )
}
