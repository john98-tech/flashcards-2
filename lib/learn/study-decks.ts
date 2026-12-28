import { BANK_DECKS } from './bank'
import type { StudyDeck } from '@/components/study-shell'

export const STUDY_DECKS: Record<'flashcards' | 'mcq', StudyDeck[]> = {
  flashcards: BANK_DECKS.map((d) => ({ slug: d.slug, subject: d.subject, topic: d.topic, count: d.flashcards.length })),
  mcq: BANK_DECKS.map((d) => ({ slug: d.slug, subject: d.subject, topic: d.topic, count: d.mcqs.length })),
}
