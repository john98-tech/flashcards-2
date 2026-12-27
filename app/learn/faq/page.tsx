import type { Metadata } from 'next'
import Link from 'next/link'
import { HelpCircle } from 'lucide-react'
import { PageShell } from '@/components/legal-page'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Kart w Ketab',
  description:
    'What Kart w Ketab is, who it is for, what is free, how fill-in-the-blank flashcards work, and how lessons, MCQ practice and decks fit together.',
}

const FAQS: { question: string; answer: string[] }[] = [
  {
    question: 'What is Kart w Ketab?',
    answer: [
      'Kart w Ketab — Arabic for "a card and a book" — is a study site for medical students. It turns textbook sentences into fill-in-the-blank flashcards: the sentence stays exactly as the book wrote it, and the key words are hidden so you must recall them. Around the decks, the site offers free structured lessons in biochemistry, blood and physiology, MCQ practice sets with explanations, a medical glossary, and a guide to the study method behind the cards.',
    ],
  },
  {
    question: 'Who is it for?',
    answer: [
      'Mainly first- and second-year medical students whose exams test precise facts from their course books: enzyme names, normal values, percentages, directions of change. If your lectures are in English and your book matters word for word, the decks and lessons are built for you. Students of pharmacy, dentistry, nursing and other health sciences will also find the biochemistry, blood and physiology material directly relevant.',
    ],
  },
  {
    question: 'What is free, and what needs an account?',
    answer: [
      'The Learn section is completely free and open: every lesson, every MCQ set, the glossary, the study guide and this FAQ can be read without an account. Some flashcard decks on the home page are free as well. Creating an account lets the site remember your progress — which cards you have mastered and which still need work — and unlocks the full deck library according to your access.',
    ],
  },
  {
    question: 'How do the fill-in-the-blank flashcards work?',
    answer: [
      'Each card shows a textbook sentence with its most important words hidden. You recall the missing word — by tapping to reveal one word at a time, or by typing your answer — then mark whether you knew it. Cards you miss return sooner; cards you know return later. This is active recall with spacing, the combination that memory research consistently shows beats rereading.',
    ],
  },
  {
    question: 'Why memorize word for word instead of just understanding?',
    answer: [
      'You need both, in the right order. Understanding comes first: the lessons explain mechanisms so facts have somewhere to attach. But understanding alone does not survive exam pressure, and many medical questions hinge on exact terms and numbers. Word-for-word recall of the key sentences is what turns "I understood this in October" into marks in January.',
    ],
  },
  {
    question: 'How should I combine lessons, MCQ sets and decks?',
    answer: [
      'For each topic: read the lesson, answer its MCQ set and read every explanation, then drill the matching flashcard deck the same day. Repeat the deck the next day and again after a week. In the final two weeks before an exam, switch to mixed MCQ sets under time pressure and keep a list of your repeated mistakes to review last.',
    ],
  },
  {
    question: 'Are the lessons a replacement for my textbook or lectures?',
    answer: [
      'No. The lessons are structured summaries that organize the facts, highlight what examiners test, and warn about common traps. Your course book and lectures remain the source your exam is written from, which is exactly why the flashcards keep the book sentences unchanged.',
    ],
  },
  {
    question: 'I found a mistake. How do I report it?',
    answer: [
      'Use the contact page or the WhatsApp button on the site and tell us the lesson or deck name and the sentence you believe is wrong. Medical accuracy matters more than pride here: corrections from students who are reading the same books are one of the fastest ways the material improves.',
    ],
  },
  {
    question: 'Does the site work on my phone?',
    answer: [
      'Yes. Lessons, MCQ sets and flashcards are designed to work on a phone browser, so short sessions fit into commutes and gaps between lectures. Keyboard shortcuts are available on desktop for faster card sessions.',
    ],
  },
  {
    question: 'How is my data handled?',
    answer: [
      'Account data is used to sign you in and store your study progress. The details — what is collected, why, and your choices — are written in the Privacy Policy linked in the footer of every page. If anything there is unclear, ask through the contact page before creating an account.',
    ],
  },
]

export default function FaqPage() {
  return (
    <PageShell
      icon={HelpCircle}
      eyebrow="FAQ"
      title="Frequently asked questions"
      intro={`Everything students usually ask about ${SITE.name}: what it is, what is free, how the flashcards work, and how to study with the lessons and question sets. If your question is not answered here, the contact page reaches a human.`}
      meta={`${FAQS.length} questions answered`}
    >
      <div className="flex flex-col gap-10">
        <article className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-10">
          {FAQS.map((faq, i) => (
            <section key={faq.question} className="border-b py-7 first:pt-0 last:border-b-0 last:pb-0">
              <h2 className="flex items-baseline gap-3 text-lg font-bold">
                <span className="text-sm font-semibold tabular-nums text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {faq.question}
              </h2>
              <div className="mt-3 flex flex-col gap-3 leading-relaxed text-foreground/85">
                {faq.answer.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">Still have a question?</h2>
          <p className="mt-3 leading-relaxed text-foreground/85">
            Head to the{' '}
            <Link href="/contact" className="font-medium text-primary underline underline-offset-4">
              contact page
            </Link>{' '}
            or start with the{' '}
            <Link href="/learn" className="font-medium text-primary underline underline-offset-4">
              free lessons
            </Link>{' '}
            and see whether the method fits the way you study.
          </p>
        </section>
      </div>
    </PageShell>
  )
}
