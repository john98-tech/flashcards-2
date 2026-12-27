import type { Metadata } from 'next'
import { BookOpen } from 'lucide-react'
import { PageShell } from '@/components/legal-page'
import { GLOSSARY } from '@/lib/learn/glossary'

export const metadata: Metadata = {
  title: 'Medical Glossary: Biochemistry, Blood and Physiology Terms | Kart w Ketab',
  description:
    'Plain-language definitions of key medical terms for students: albumin, hemostasis, chemiosmosis, oncotic pressure, Km, negative feedback and more.',
}

export default function GlossaryPage() {
  const terms = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term))
  return (
    <PageShell
      icon={BookOpen}
      eyebrow="Glossary"
      title="Medical terms, in plain words"
      intro="Lectures move fast, and one unfamiliar word can hide a whole slide. This glossary gives short, exact definitions of the terms that appear again and again in biochemistry, blood and physiology. Read the definition, then say it back in your own words — if you cannot, that term belongs on a flashcard."
      meta={`${terms.length} terms · biochemistry, blood, physiology`}
    >
      <div className="flex flex-col gap-10">
        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">Why definitions matter in medical exams</h2>
          <div className="mt-3 flex flex-col gap-3 leading-relaxed text-foreground/85">
            <p>
              Many exam questions are definition questions in disguise. A stem describes a process
              and asks what it is called, or names a term and asks which statement about it is true.
              Students who know the story of a topic but not its exact vocabulary lose these marks,
              while students who can state each term precisely collect them quickly.
            </p>
            <p>
              Use this page actively: cover the definition, recall it, then check. The terms you
              miss are the ones to drill with the fill-in-the-blank decks, where the missing word is
              exactly the word the book uses.
            </p>
          </div>
        </section>

        <dl className="grid gap-4 sm:grid-cols-2">
          {terms.map((item) => (
            <div key={item.term} className="rounded-3xl border bg-card/80 p-5 shadow-sm">
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold">{item.term}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.subject}
                </span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground/85">{item.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </PageShell>
  )
}
