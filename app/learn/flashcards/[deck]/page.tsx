import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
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
    <StudyShell
      section="flashcards"
      decks={STUDY_DECKS}
      activeDeck={deck.slug}
      eyebrow={`${deck.subject} flashcards`}
      title={deck.topic}
      intro={`One hundred ${deck.subject.toLowerCase()} flashcards on ${deck.topic.toLowerCase()}. Say each answer out loud before you flip the card, then mark it honestly — the cards you miss are the ones worth repeating tomorrow.`}
      meta={`${deck.flashcards.length} cards · free, no login`}
    >
      <FlashcardDeck cards={deck.flashcards} title={deck.topic} />

      <div className="card resource" style={{ marginTop: 22 }}>
        <h3>All {deck.flashcards.length} cards in this deck</h3>
        <p>
          The full list, for a quick scan before a lecture or a last review before the exam. Open
          any card to see its answer.
        </p>
        <div className="card-list" style={{ marginTop: 10 }}>
          {deck.flashcards.map((card, i) => (
            <details key={i}>
              <summary>
                <span className="num">{i + 1}.</span>
                {card.front}
              </summary>
              <p>{card.back}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="card continue-card">
        <div className="grow">
          <span className="tag amber">MCQ</span>
          <h3>Now test it: {deck.mcqs.length} MCQs on {deck.topic.toLowerCase()}</h3>
          <p>Same topic, exam style, with an explanation for every answer.</p>
        </div>
        <Link className="btn" href={`/learn/mcq/${deck.slug}`}>
          Open MCQs →
        </Link>
      </div>
    </StudyShell>
  )
}
