import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Layers, ListChecks } from 'lucide-react'
import { StudyShell } from '@/components/study-shell'
import { STUDY_DECKS } from '@/lib/learn/study-decks'
import { FlashcardDeck } from '@/components/learn/flashcard-deck'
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
    title: `${deck.topic} Flashcards (${deck.flashcards.length} Cards) | Kart w Ketab`,
    description: `Free ${deck.subject.toLowerCase()} flashcards on ${deck.topic.toLowerCase()}: ${deck.flashcards.length} flip cards with answers, shuffle and progress tracking for medical students.`,
  }
}

export default async function FlashcardDeckPage({
  params,
}: {
  params: Promise<{ deck: string }>
}) {
  const { deck: slug } = await params
  const deck = getDeck(slug)
  if (!deck) notFound()

  return (
    <StudyShell section="flashcards" decks={STUDY_DECKS} activeDeck={deck.slug}
      eyebrow={`${deck.subject} flashcards`}
      title={deck.topic}
      intro={`One hundred ${deck.subject.toLowerCase()} flashcards on ${deck.topic.toLowerCase()}. Say each answer out loud before you flip the card, then mark it honestly — the cards you miss are the ones worth repeating tomorrow.`}
      meta={`${deck.flashcards.length} cards · free, no login`}
    >
      <div className="flex flex-col gap-10">
        <FlashcardDeck cards={deck.flashcards} title={deck.topic} />

        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">All {deck.flashcards.length} cards in this deck</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            The full list, for a quick scan before a lecture or a last review before the exam. Open
            any card to see its answer.
          </p>
          <ol className="mt-5 flex flex-col gap-2">
            {deck.flashcards.map((card, i) => (
              <li key={i}>
                <details className="rounded-2xl border bg-background/60 px-4 py-3">
                  <summary className="cursor-pointer font-medium leading-relaxed">
                    <span className="me-2 text-primary">{i + 1}.</span>
                    {card.front}
                  </summary>
                  <p className="mt-2 leading-relaxed text-foreground/85">{card.back}</p>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <Link
          href={`/learn/mcq/${deck.slug}`}
          className="group flex items-center gap-4 rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
        >
          <ListChecks className="size-6 shrink-0 text-primary" aria-hidden />
          <span>
            <span className="font-bold group-hover:text-primary">
              Now test it: {deck.mcqs.length} MCQs on {deck.topic.toLowerCase()}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Same topic, exam style, with an explanation for every answer.
            </span>
          </span>
        </Link>
      </div>
    </StudyShell>
  )
}
