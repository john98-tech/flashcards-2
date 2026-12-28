import type { Metadata } from 'next'
import Link from 'next/link'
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
    <StudyShell
      section="mcq"
      decks={STUDY_DECKS}
      eyebrow="MCQ bank"
      title={`${TOTAL_BANK_MCQ} MCQs, topic by topic`}
      intro="Ten sets of one hundred questions each, in the style examiners actually use: one best answer, plausible distractors, and an explanation for every question — including the ones you got right, because the explanation often holds the exact fact the next question will test. Answer in batches of twenty-five and watch your score build. Everything is free and needs no account."
      meta={`${TOTAL_BANK_MCQ} questions · ${BANK_DECKS.length} topics · instant explanations`}
    >
      <div className="card keypoints" style={{ marginTop: 0 }}>
        <h3>How to get the most from this bank</h3>
        <ul>
          <li>
            Commit to an answer before you tap. Trying to recall — even when you fail — is what
            makes the correct answer stick, while hunting for the option that merely looks familiar
            trains recognition, and recognition disappears the moment the examiner rewords the
            question.
          </li>
          <li>
            When you miss a question, read the explanation, say the key fact out loud once, and note
            the topic. A week later, redo the same batch: the questions you still miss tell you
            precisely which flashcard deck to drill next.
          </li>
        </ul>
      </div>

      <div className="section-head">
        <div>
          <h2>Your question sets</h2>
          <p>Grouped by subject, one hundred questions each.</p>
        </div>
      </div>
      <div className="card module-card">
        {SUBJECT_ORDER.map((subject) => (
          <div className="subject" key={subject} style={{ borderTop: 'none', marginTop: 0 }}>
            <div className="subject-head">
              <h4>{subject}</h4>
              <span>{BANK_DECKS.filter((d) => d.subject === subject).length} sets</span>
            </div>
            {BANK_DECKS.filter((deck) => deck.subject === subject).map((deck) => (
              <Link key={deck.slug} href={`/learn/mcq/${deck.slug}`} className="topic-row">
                <span className="state" aria-hidden />
                <span>{deck.topic}</span>
                <span className="kind">MCQ</span>
                <span className="mins">{deck.mcqs.length} questions</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </StudyShell>
  )
}
