import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ListChecks } from 'lucide-react'
import { PageShell } from '@/components/legal-page'
import { LESSONS, SUBJECTS, TOTAL_MCQ } from '@/lib/learn'

export const metadata: Metadata = {
  title: 'MCQ Practice Sets with Explanations | Kart w Ketab',
  description:
    'Free multiple-choice practice for medical students: biochemistry, blood and physiology question sets with instant feedback and explanations for every answer.',
}

export default function PracticePage() {
  return (
    <PageShell
      icon={ListChecks}
      eyebrow="MCQ practice"
      title="Test yourself, topic by topic"
      intro="Every lesson on Kart w Ketab ends with a short MCQ set. Pick a topic, answer the questions, and read the explanation for each one — including the ones you got right, because the explanation often contains the exact fact the examiner was testing. All sets are free and need no account."
      meta={`${TOTAL_MCQ} questions · ${LESSONS.length} topics · instant explanations`}
    >
      <div className="flex flex-col gap-12">
        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">How to get the most from these questions</h2>
          <div className="mt-3 flex flex-col gap-3 leading-relaxed text-foreground/85">
            <p>
              Answer before you look. The moment of trying to recall — even when you fail — is what
              makes the correct answer stick afterwards. If you read the options and immediately
              hunt for the one that looks familiar, you are training recognition, and recognition is
              exactly what disappears when the examiner rewords the question.
            </p>
            <p>
              When you miss a question, do not just note the right letter. Find the sentence in the
              lesson that contains the fact, say it out loud once, and then move on. A week later,
              redo the same set: questions you still miss are telling you precisely which flashcards
              to drill.
            </p>
          </div>
        </section>

        {SUBJECTS.map((subject) => (
          <section key={subject.name} aria-label={`${subject.name} practice sets`}>
            <h2 className="text-2xl font-bold">{subject.name}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {subject.lessons.map((lesson) => (
                <Link
                  key={lesson.slug}
                  href={`/learn/${lesson.slug}#practice`}
                  className="group flex items-center justify-between gap-4 rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
                >
                  <span>
                    <span className="font-bold leading-snug group-hover:text-primary">
                      {lesson.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {lesson.mcqs.length} questions with explanations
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
    </PageShell>
  )
}
