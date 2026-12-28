import type { Metadata } from 'next'
import Link from 'next/link'
import { Layers, ListChecks } from 'lucide-react'
import { StudyShell } from '@/components/study-shell'
import { STUDY_DECKS } from '@/lib/learn/study-decks'
import { TOTAL_BANK_MCQ, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: 'Study | Kart w Ketab',
  description: 'Choose flashcards or MCQ practice across biochemistry, blood and physiology. Free, no account needed.',
}

export default function StudyPage() {
  return (
    <StudyShell decks={STUDY_DECKS} eyebrow="Study" title="Pick your section">
      <div className="grid gap-5 sm:grid-cols-2">
        <Link href="/learn/flashcards" className="group rounded-[1.75rem] bg-[#10282D] p-8 text-white shadow-lg transition hover:bg-[#0E4A4F]">
          <Layers className="size-9 text-teal-300" aria-hidden />
          <span className="mt-5 block text-3xl font-extrabold tracking-tight">Flashcards</span>
          <span className="mt-2 block text-teal-100/80">{TOTAL_FLASHCARDS} cards. Flip. Remember.</span>
        </Link>
        <Link href="/learn/mcq" className="group rounded-[1.75rem] border border-teal-100 bg-white p-8 shadow-lg shadow-teal-900/5 transition hover:border-teal-300">
          <ListChecks className="size-9 text-teal-700" aria-hidden />
          <span className="mt-5 block text-3xl font-extrabold tracking-tight text-[#17252B]">MCQ</span>
          <span className="mt-2 block text-slate-600">{TOTAL_BANK_MCQ} questions. Explained.</span>
        </Link>
      </div>
    </StudyShell>
  )
}
