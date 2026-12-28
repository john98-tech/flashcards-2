import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ListChecks } from 'lucide-react'
import { StudyShell } from '@/components/study-shell'
import { STUDY_DECKS } from '@/lib/learn/study-decks'
import { BANK_DECKS, TOTAL_BANK_MCQ } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: '1000 Free Medical MCQs with Explanations | Kart w Ketab',
  description:
    'One thousand free multiple-choice questions for medical students across biochemistry, blood and physiology, each with instant feedback and an explanation. No account needed.',
}

const SUBJECT_ORDER = ['Biochemistry', 'Blood', 'Physiology']

export default function McqBankPage() {
  return (
    <StudyShell section="mcq" decks={STUDY_DECKS}
      eyebrow="MCQ bank"
      title={`${TOTAL_BANK_MCQ} MCQs, topic by topic`}
      intro="Ten sets of one hundred questions each, in the style examiners actually use: one best answer, plausible distractors, and an explanation for every question — including the ones you got right, because the explanation often holds the exact fact the next question will test. Answer in batches of twenty-five and watch your score build. Everything is free and needs no account."
      meta={`${TOTAL_BANK_MCQ} questions · ${BANK_DECKS.length} topics · instant explanations`}
    >
      <div className="flex flex-col gap-12">
        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">How to get the most from this bank</h2>
          <div className="mt-3 flex flex-col gap-3 leading-relaxed text-foreground/85">
            <p>
              Commit to an answer before you tap. Trying to recall — even when you fail — is what
              makes the correct answer stick, while hunting for the option that merely looks
              familiar trains recognition, and recognition disappears the moment the examiner
              rewords the question.
            </p>
            <p>
              When you miss a question, read the explanation, say the key fact out loud once, and
              note the topic. A week later, redo the same batch: the questions you still miss tell
              you precisely which flashcard deck to drill next.
            </p>
          </div>
        </section>

        {SUBJECT_ORDER.map((subject) => (
          <section key={subject} aria-label={`${subject} MCQ sets`}>
            <h2 className="text-2xl font-bold">{subject}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {BANK_DECKS.filter((deck) => deck.subject === subject).map((deck) => (
                <Link
                  key={deck.slug}
                  href={`/learn/mcq/${deck.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
                >
                  <span>
                    <span className="font-bold leading-snug group-hover:text-primary">
                      {deck.topic}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {deck.mcqs.length} questions with explanations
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
