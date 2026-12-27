import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Clock3, GraduationCap, HelpCircle, Layers, ListChecks, Sparkles } from 'lucide-react'
import { PageShell } from '@/components/legal-page'
import { LESSONS, SUBJECTS, TOTAL_MCQ } from '@/lib/learn'
import { TOTAL_BANK_MCQ, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: 'Learn: Free Biochemistry, Blood and Physiology Lessons | Kart w Ketab',
  description:
    'Free study lessons for medical students: glycolysis, Krebs cycle, blood composition, hemostasis, cardiac cycle, acid-base balance and more, each with key points, exam traps and MCQ practice with explanations.',
}

const EXTRA = [
  {
    href: '/learn/flashcards',
    icon: Layers,
    title: 'Flashcard decks',
    text: `${TOTAL_FLASHCARDS} flashcards in ten topic decks: flip, shuffle, and mark what you know.`,
  },
  {
    href: '/learn/mcq',
    icon: ListChecks,
    title: 'MCQ bank',
    text: `${TOTAL_BANK_MCQ} exam-style questions across ten topics, each with an instant explanation.`,
  },
  {
    href: '/learn/practice',
    icon: ListChecks,
    title: 'MCQ practice sets',
    text: `${TOTAL_MCQ} questions across ${LESSONS.length} topics, each with an instant explanation. No account needed.`,
  },
  {
    href: '/learn/glossary',
    icon: BookOpen,
    title: 'Medical glossary',
    text: 'Short, plain definitions of the terms that keep appearing in biochemistry, blood and physiology lectures.',
  },
  {
    href: '/learn/study-tips',
    icon: Sparkles,
    title: 'How to study with flashcards',
    text: 'A practical method for memorizing textbooks word for word: active recall, spacing, and what to do with mistakes.',
  },
  {
    href: '/learn/faq',
    icon: HelpCircle,
    title: 'Frequently asked questions',
    text: 'What Kart w Ketab is, who it is for, what is free, and how the decks and lessons fit together.',
  },
]

export default function LearnPage() {
  return (
    <PageShell
      icon={GraduationCap}
      eyebrow="Learn"
      title="Free lessons for medical students"
      intro="Short, structured lessons in biochemistry, blood and physiology, written for students who need the facts exactly as their books state them. Every lesson ends with the key points, the traps examiners love, and MCQ practice with explanations. Everything on this page is free and open — no account needed."
      meta={`${LESSONS.length} lessons · ${TOTAL_FLASHCARDS} flashcards · ${TOTAL_BANK_MCQ + TOTAL_MCQ} MCQ questions · free, no login`}
    >
      <div className="flex flex-col gap-12">
        {SUBJECTS.map((subject) => (
          <section key={subject.name} aria-label={subject.name}>
            <h2 className="text-2xl font-bold">{subject.name}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{subject.blurb}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subject.lessons.map((lesson) => (
                <Link
                  key={lesson.slug}
                  href={`/learn/${lesson.slug}`}
                  className="group flex flex-col rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {lesson.subject}
                  </span>
                  <span className="mt-2 font-bold leading-snug group-hover:text-primary">
                    {lesson.title}
                  </span>
                  <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {lesson.intro}
                  </span>
                  <span className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="size-3.5" aria-hidden /> {lesson.minutes} min read
                    </span>
                    <span>{lesson.mcqs.length} MCQ</span>
                    <ArrowRight
                      className="ms-auto size-4 text-primary transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section aria-label="More study resources">
          <h2 className="text-2xl font-bold">More ways to study</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {EXTRA.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex gap-4 rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="font-bold group-hover:text-primary">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">How the lessons and the flashcards work together</h2>
          <div className="mt-3 flex flex-col gap-3 leading-relaxed text-foreground/85">
            <p>
              Reading a lesson once gives you understanding; it does not give you memory. That is why
              Kart w Ketab pairs every topic with fill-in-the-blank flashcards taken from textbook
              sentences: the key words are hidden, and you have to recall them instead of just
              recognizing them on the page.
            </p>
            <p>
              A simple routine that works: read the lesson here, answer its MCQ set, then drill the
              matching flashcard deck until you can complete every sentence without hesitation. Come
              back to the same deck after a day, then after a week. The facts that survive that
              spacing are the ones still there on exam day.
            </p>
            <p>
              Start with the lesson list above, or go straight to the{' '}
              <Link href="/" className="font-medium text-primary underline underline-offset-4">
                flashcard decks
              </Link>{' '}
              on the home page.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
