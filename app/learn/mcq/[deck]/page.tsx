import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Layers, ListChecks } from 'lucide-react'
import { StudyShell } from '@/components/study-shell'
import { STUDY_DECKS } from '@/lib/learn/study-decks'
import { McqBank } from '@/components/learn/mcq-bank'
import { BANK_DECKS, getDeck } from '@/lib/learn/bank'

export function generateStaticParams() {
  return BANK_DECKS.map((deck) => ({ deck: deck.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ deck: string }>
}): Promise<Metadata> {
  const { deck: slug } = await params
  const deck = getDeck(slug)
  if (!deck) return {}
  return {
    title: `${deck.topic} MCQs (${deck.mcqs.length} Questions) | Kart w Ketab`,
    description: `Free ${deck.subject.toLowerCase()} multiple-choice questions on ${deck.topic.toLowerCase()}: ${deck.mcqs.length} exam-style MCQs with instant feedback and explanations.`,
  }
}

export default async function McqDeckPage({ params }: { params: Promise<{ deck: string }> }) {
  const { deck: slug } = await params
  const deck = getDeck(slug)
  if (!deck) notFound()

  return (
    <StudyShell section="mcq" decks={STUDY_DECKS} activeDeck={deck.slug}
      eyebrow={`${deck.subject} MCQ bank`}
      title={deck.topic}
      intro={`One hundred ${deck.subject.toLowerCase()} questions on ${deck.topic.toLowerCase()}, in batches of twenty-five. Pick an answer to see the explanation right away, and keep going until the batch score stops surprising you.`}
      meta={`${deck.mcqs.length} questions · instant explanations · free, no login`}
    >
      <div className="flex flex-col gap-10">
        <McqBank mcqs={deck.mcqs} title={deck.topic} />

        <Link
          href={`/learn/flashcards/${deck.slug}`}
          className="group flex items-center gap-4 rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
        >
          <Layers className="size-6 shrink-0 text-primary" aria-hidden />
          <span>
            <span className="font-bold group-hover:text-primary">
              Drill the facts: {deck.flashcards.length} flashcards on {deck.topic.toLowerCase()}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Flip, shuffle, and mark what you know before your next attempt.
            </span>
          </span>
        </Link>
      </div>
    </StudyShell>
  )
}
