import type { Metadata } from 'next'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { PageShell } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'How to Study Medicine with Flashcards: Active Recall Method | Kart w Ketab',
  description:
    'A practical study method for medical students: active recall with fill-in-the-blank flashcards, spaced repetition, handling mistakes, and planning revision before exams.',
}

const SECTIONS: { title: string; paragraphs: string[]; bullets?: string[] }[] = [
  {
    title: 'The problem: reading feels like learning, but it is not',
    paragraphs: [
      'Every medical student knows the feeling: you read a chapter twice, everything looks familiar, and you close the book satisfied. A week later, in the exam, the same facts will not come. The problem is not intelligence or effort. Reading produces recognition — the words look known when they are in front of you — while exams test recall, producing the words when nothing is in front of you. These are different skills, and only one of them is trained by rereading.',
      'Active recall is the deliberate practice of pulling information out of memory before checking it. It feels harder than reading, and that difficulty is exactly why it works: each successful retrieval strengthens the memory far more than another pass of the eyes over the page.',
    ],
  },
  {
    title: 'Why fill-in-the-blank cards fit medical textbooks',
    paragraphs: [
      'Medical exams, especially in the early years, reward precision: the exact enzyme, the exact percentage, the exact direction of a change. A fill-in-the-blank card built from a textbook sentence trains precisely that. The sentence gives you the context of the book; the hidden words are the facts the examiner can ask about. When you complete the sentence correctly, you have rehearsed the fact in the form in which you will need it.',
      'This is different from a card that asks a vague question with a paragraph for an answer. One blank, one fact, one clear right or wrong. Short cards also mean fast sessions: you can clear fifty cards in the time one long card takes to grade yourself honestly.',
    ],
    bullets: [
      'One blank should hide one fact: a name, a number, a direction, a site.',
      'If you keep missing the same card, the sentence is probably hiding two facts at once — split it mentally and learn each half.',
      'Say the missing word out loud before revealing it. Speaking forces a real answer; silent nodding does not.',
    ],
  },
  {
    title: 'Spacing: the same cards, at growing intervals',
    paragraphs: [
      'Memory fades on a curve: fast at first, then slower. Reviewing a card just before you would forget it flattens that curve each time, until the fact becomes durable. In practice this means short, repeated sessions beat one long session before the exam, even when total study time is identical.',
      'A simple schedule that fits a student week: learn a deck today, repeat it tomorrow, again after three days, again after a week, then once more before the exam. Cards you answer instantly and correctly every time can be left for the longest interval. Cards you miss go back to tomorrow, no matter how annoying that feels — they are telling you the truth about what is not yet learned.',
    ],
  },
  {
    title: 'What to do with mistakes',
    paragraphs: [
      'A wrong answer is the most valuable event in a study session, because it shows you a gap while there is still time to fix it. The mistake students make is clicking past it. Instead, stop for ten seconds: read the full sentence, find the fact in the lesson or book, and ask why your answer was wrong. Was it a similar-sounding term, like fibrin instead of fibrinogen? A reversed direction, like increases instead of decreases? A number from a different table?',
      'Naming the type of mistake matters, because examiners build distractors from exactly these confusions. If you know you mix up two terms, you will slow down when both appear as options — and that pause is often worth the mark.',
    ],
    bullets: [
      'Similar terms: learn the pair together and state the difference in one sentence.',
      'Reversed directions: attach the fact to a mechanism, not just a word — why does it increase?',
      'Numbers: group them in a table and learn the table as a picture, not as isolated digits.',
    ],
  },
  {
    title: 'A weekly routine that actually fits',
    paragraphs: [
      'You do not need a perfect system; you need one you will still be using in month three. Attach cards to moments that already exist: twenty minutes after lectures to learn the new deck, ten minutes in the morning to repeat yesterday, and one longer session on the weekend to clear everything you marked as difficult.',
      'Pair each new topic with understanding first. Read the lesson, answer its MCQ set, and only then drill the cards. Cards without understanding become sounds you memorize and forget; understanding without cards becomes knowledge you cannot produce under pressure. The two together are the whole method.',
    ],
  },
  {
    title: 'The last two weeks before the exam',
    paragraphs: [
      'Stop adding new material early enough to repeat everything at least twice. Switch from learning mode to testing mode: full MCQ sets under time pressure, mixed topics instead of one subject at a time, and honest scoring. Mixed practice feels worse and works better, because the exam will not announce which chapter each question comes from.',
      'Keep a short list of your repeated mistakes and read it the night before and the morning of the exam. It is the highest-value page you own: every line on it is a mark you have already lost once in practice and do not need to lose again.',
    ],
  },
]

export default function StudyTipsPage() {
  return (
    <PageShell
      icon={Sparkles}
      eyebrow="Study method"
      title="How to memorize your textbook word for word"
      intro="Kart w Ketab was built around one observation: medical students do not fail because the material is impossible, they fail because reading feels like learning while memory quietly fades. This page explains the method behind the flashcards — active recall, spacing, and honest handling of mistakes — so you can use any deck on the site the way it was designed to be used."
      meta="Active recall · spaced repetition · exam revision"
    >
      <div className="flex flex-col gap-10">
        <article className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-10">
          {SECTIONS.map((section, i) => (
            <section key={section.title} className="border-b py-8 first:pt-0 last:border-b-0 last:pb-0">
              <h2 className="flex items-baseline gap-3 text-xl font-bold">
                <span className="text-sm font-semibold tabular-nums text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {section.title}
              </h2>
              <div className="mt-4 flex flex-col gap-4 leading-relaxed text-foreground/85">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 ps-6">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="ps-1">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </article>

        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">Put it into practice</h2>
          <p className="mt-3 leading-relaxed text-foreground/85">
            Pick one topic from the{' '}
            <Link href="/learn" className="font-medium text-primary underline underline-offset-4">
              free lessons
            </Link>
            , read it, answer its questions, then drill the matching deck from the{' '}
            <Link href="/" className="font-medium text-primary underline underline-offset-4">
              home page
            </Link>
            . Repeat the deck tomorrow. That single loop, done daily, is worth more than a weekend of
            rereading.
          </p>
        </section>
      </div>
    </PageShell>
  )
}
