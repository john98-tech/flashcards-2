import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Layers, ListChecks } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { Logo } from '@/components/logo'
import { StudyStyles } from '@/components/study-styles'
import { TOTAL_BANK_MCQ, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: 'Kart w Ketab | Medical Flashcards and MCQ Practice',
  description:
    'Memorize your medical textbook word for word: 1000 free flashcards and 1000 MCQs with explanations across biochemistry, blood and physiology. No account needed.',
}

export default function HomePage() {
  return (
    <div dir="ltr" lang="en" className="study-scope flex min-h-dvh flex-col">
      <StudyStyles />
      <main className="flex-1">
        <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-20 pt-20 text-center sm:pt-28">
          <Logo size={64} className="size-16" />
          <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-[#17252B] sm:text-7xl">
            Kart w Ketab
          </h1>
          <p className="mt-4 text-lg text-slate-600 sm:text-xl">Memorize it. Word for word.</p>
          <Link
            href="/study"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#D99A2B] px-8 py-4 text-lg font-bold text-[#2A1D05] shadow-lg shadow-[#D99A2B]/25 transition hover:bg-[#E8AC3E]"
          >
            Let&apos;s go <ArrowRight className="size-5" aria-hidden />
          </Link>
        </section>

        <section aria-label="Study sections" className="mx-auto w-full max-w-5xl px-4 pb-24">
          <Reveal>
            <Link
              href="/learn/flashcards"
              className="group block w-full rounded-[2rem] bg-[#10282D] px-6 py-14 text-white shadow-xl transition hover:bg-[#0E4A4F] sm:px-12 sm:py-20"
            >
              <Layers className="size-10 text-teal-300" aria-hidden />
              <span className="mt-6 block text-4xl font-extrabold tracking-tight sm:text-6xl">Flashcards</span>
              <span className="mt-3 block text-lg text-teal-100/80">{TOTAL_FLASHCARDS} cards. Flip. Remember.</span>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-teal-300">
                Start drilling <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={120} className="mt-6">
            <Link
              href="/learn/mcq"
              className="group block w-full rounded-[2rem] border border-teal-100 bg-white px-6 py-14 shadow-xl shadow-teal-900/5 transition hover:border-teal-300 sm:px-12 sm:py-20"
            >
              <ListChecks className="size-10 text-teal-700" aria-hidden />
              <span className="mt-6 block text-4xl font-extrabold tracking-tight text-[#17252B] sm:text-6xl">MCQ</span>
              <span className="mt-3 block text-lg text-slate-600">{TOTAL_BANK_MCQ} questions. Explained.</span>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-teal-700">
                Test yourself <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
