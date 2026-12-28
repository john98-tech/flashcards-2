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
import chunk11 from './chunk-11.json'
import chunk12 from './chunk-12.json'
import chunk13 from './chunk-13.json'
import chunk14 from './chunk-14.json'
import chunk15 from './chunk-15.json'
import chunk16 from './chunk-16.json'
import chunk17 from './chunk-17.json'
import chunk18 from './chunk-18.json'
import chunk19 from './chunk-19.json'
import chunk20 from './chunk-20.json'

export type BankFlashcard = { front: string; back: string }
export type BankMcq = { question: string; options: string[]; answer: number; explanation: string }
export type BankDeck = { slug: string; subject: string; topic: string; flashcards: BankFlashcard[]; mcqs: BankMcq[] }

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const RAW = [chunk01, chunk02, chunk03, chunk04, chunk05, chunk06, chunk07, chunk08, chunk09, chunk10, chunk11, chunk12, chunk13, chunk14, chunk15, chunk16, chunk17, chunk18, chunk19, chunk20]
export const BANK_DECKS: BankDeck[] = RAW.map((d) => ({ slug: slugify(d.topic), subject: d.subject, topic: d.topic, flashcards: d.flashcards, mcqs: d.mcqs }))
export const TOTAL_BANK_FLASHCARDS = BANK_DECKS.reduce((s, d) => s + d.flashcards.length, 0)
export const TOTAL_BANK_MCQ = BANK_DECKS.reduce((s, d) => s + d.mcqs.length, 0)
export const getBankDeck = (slug: string) => BANK_DECKS.find((d) => d.slug === slug)
