import chunk01 from './chunk-01.json'
import chunk02 from './chunk-02.json'
import chunk03 from './chunk-03.json'
import chunk04 from './chunk-04.json'
import chunk05 from './chunk-05.json'
import chunk06 from './chunk-06.json'
import chunk07 from './chunk-07.json'
import chunk08 from './chunk-08.json'
import chunk09 from './chunk-09.json'
import chunk10 from './chunk-10.json'
import type { Mcq } from '../types'

export type Flashcard = { front: string; back: string }

export type BankDeck = {
  slug: string
  subject: string
  topic: string
  flashcards: Flashcard[]
  mcqs: Mcq[]
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const RAW = [chunk01, chunk02, chunk03, chunk04, chunk05, chunk06, chunk07, chunk08, chunk09, chunk10]

export const BANK_DECKS: BankDeck[] = RAW.map((deck) => ({
  slug: slugify(deck.topic),
  subject: deck.subject,
  topic: deck.topic,
  flashcards: deck.flashcards,
  mcqs: deck.mcqs,
}))

export const TOTAL_FLASHCARDS = BANK_DECKS.reduce((sum, deck) => sum + deck.flashcards.length, 0)
export const TOTAL_BANK_MCQ = BANK_DECKS.reduce((sum, deck) => sum + deck.mcqs.length, 0)

export function getDeck(slug: string): BankDeck | undefined {
  return BANK_DECKS.find((deck) => deck.slug === slug)
}
