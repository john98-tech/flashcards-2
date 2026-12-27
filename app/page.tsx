import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, GraduationCap, HelpCircle, Layers, ListChecks, Sparkles } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { HomeHub } from '@/components/home-hub'
import { getDeckGroups, getDeckSummaries } from '@/lib/decks'
import { canOpen, getAccess } from '@/lib/access'
import { LESSONS, SUBJECTS, TOTAL_MCQ } from '@/lib/learn'
import { TOTAL_BANK_MCQ, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: 'Kart w Ketab | Medical Flashcards, Free Lessons and MCQ Practice',
  description:
    'Memorize your medical textbook word for word with fill-in-the-blank flashcards, free biochemistry, blood and physiology lessons, and MCQ practice with explanations.',
}

// Home page now loads flashcards only; the removed study sections are not passed to HomeHub.
export default async function HomePage() {
  const [decks, groups, access] = await Promise.all([getDeckSummaries(), getDeckGroups(), getAccess()])
  const hasPaid = decks.some((d) => !d.isFree)

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <HomeHub
          hasPaid={hasPaid}
          groups={groups
            .map((group) => ({
              ...group,
              decks: decks
                .filter((deck) => deck.groupId === group.id)
                .map((deck) => ({ ...deck, open: canOpen(deck, access) }))
                .sort((a, b) => {
                  const subjectOrder = (title: string) => {
                    const normalized = title.toLowerCase()
                    if (normalized.startsWith('cho chemistry')) return 0
                    if (normalized.startsWith('lipid chemistry')) return 1
                    if (normalized.startsWith('protein chemistry')) return 2
                    if (normalized.startsWith('enzyme chemistry')) return 3
                    if (normalized.startsWith('molecular biology')) return 4
                    if (normalized.startsWith('cell signaling')) return 5
                    return Number.MAX_SAFE_INTEGER
                  }
                  const subjectA = subjectOrder(a.title)
                  const subjectB = subjectOrder(b.title)
                  if (subjectA !== subjectB) return subjectA - subjectB

                  const partOrder = (title: string) => {
                    const match = title.match(/\\bPart\\s+(\\d+)\\s*([A-Z])?\\b/i)
                    if (!match) return { number: Number.MAX_SAFE_INTEGER, suffix: '' }
                    return { number: Number(match[1]), suffix: (match[2] ?? '').toUpperCase() }
                  }
                  const partA = partOrder(a.title)
                  const partB = partOrder(b.title)
                  if (partA.number !== partB.number) return partA.number - partB.number
                  const suffixOrder = (suffix: string) => suffix ? suffix.charCodeAt(0) - 64 : 0
                  return suffixOrder(partA.suffix) - suffixOrder(partB.suffix)
                }),
            }))
            .filter((group) => group.decks.length > 0)}
        />

        <section aria-label="Free lessons" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Free, no account needed
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Learn the topic, then drill the cards
              </h2>
            </div>
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 rounded-full border bg-card/80 px-4 py-2 text-sm font-semibold transition-colors hover:text-primary"
            >
              All {LESSONS.length} lessons <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            Kart w Ketab pairs fill-in-the-blank flashcards with structured lessons in biochemistry,
            blood and physiology. Read a lesson to understand the mechanism, answer its MCQ set to
            find your gaps, then drill the matching deck until every textbook sentence comes back
            word for word. The lessons, {TOTAL_FLASHCARDS} flashcards, {TOTAL_BANK_MCQ + TOTAL_MCQ}{' '}
            practice questions, glossary and study guide are open to everyone.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECTS.flatMap((subject) => subject.lessons.slice(0, 2)).map((lesson) => (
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
                <span className="mt-4 text-xs text-muted-foreground">
                  {lesson.minutes} min read · {lesson.mcqs.length} MCQ with explanations
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                href: '/learn/flashcards',
                icon: Layers,
                title: 'Flashcard decks',
                text: `${TOTAL_FLASHCARDS} flashcards across ten topic decks.`,
              },
              {
                href: '/learn/mcq',
                icon: ListChecks,
                title: 'MCQ bank',
                text: `${TOTAL_BANK_MCQ} questions with instant explanations.`,
              },
              {
                href: '/learn/practice',
                icon: ListChecks,
                title: 'MCQ practice',
                text: `${TOTAL_MCQ} lesson questions with instant explanations.`,
              },
              {
                href: '/learn/glossary',
                icon: BookOpen,
                title: 'Medical glossary',
                text: 'Key terms defined in plain words.',
              },
              {
                href: '/learn/study-tips',
                icon: Sparkles,
                title: 'Study method',
                text: 'Active recall and spacing, explained practically.',
              },
              {
                href: '/learn/faq',
                icon: HelpCircle,
                title: 'FAQ',
                text: 'What is free, who it is for, how it works.',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
              >
                <item.icon className="size-5 text-primary" aria-hidden />
                <span className="mt-3 block font-bold group-hover:text-primary">{item.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <GraduationCap className="size-5 text-primary" aria-hidden />
              Why word for word?
            </h3>
            <p className="mt-3 leading-relaxed text-foreground/85">
              Medical exams reward precision: the exact enzyme, the exact percentage, the exact
              direction of a change. Reading a chapter twice makes it look familiar, but familiarity
              is not memory. Hiding the key words of a textbook sentence and forcing yourself to
              recall them trains the exact skill the exam tests — producing the fact when nothing is
              in front of you. That is the whole idea behind every deck and lesson on this site.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
