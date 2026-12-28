import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { Hero3D, StudyCursor, StudyHubHead } from '@/components/study-styles'
import { TOTAL_BANK_MCQ, TOTAL_FLASHCARDS } from '@/lib/learn/bank'

export const metadata: Metadata = {
  title: 'Kart w Ketab | Medical Flashcards and MCQ Practice',
  description:
    'Memorize your medical textbook word for word: 1000 free flashcards and 1000 MCQs with explanations across biochemistry, blood and physiology. No account needed.',
}

/**
 * Homepage in the «موقع الطلاب» Space's own code: its .hero (with the DNA
 * canvas), .btn and .tag classes from app/studyhub.css. Minimal text, big
 * titles, two full-width stacked blocks, footer, and NO menu — "Let's go"
 * opens the study shell at /study.
 */
export default function HomePage() {
  return (
    <div dir="ltr" lang="en" className="studyhub">
      <StudyHubHead />
      <StudyCursor />
      <main className="home-main">
        <div className="hero">
          <div className="hero-copy">
            <span className="tag">Kart w Ketab</span>
            <h1>Learn it once. Remember it for good.</h1>
            <p>Memorize it. Word for word.</p>
            <div className="hero-ctas">
              <Link className="btn amber" href="/study">
                Let&apos;s go →
              </Link>
            </div>
          </div>
          <div className="hero-stage">
            <Hero3D />
            <div className="hero-hint">Move your mouse — it follows</div>
          </div>
        </div>

        <Reveal>
          <Link href="/learn/flashcards" className="home-block dark">
            <span className="tag">Flashcards</span>
            <h2 style={{ marginTop: 16 }}>Flashcards</h2>
            <p>{TOTAL_FLASHCARDS} cards. Flip. Remember.</p>
            <span className="go">Start drilling →</span>
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <Link href="/learn/mcq" className="home-block light">
            <span className="tag amber">MCQ</span>
            <h2 style={{ marginTop: 16 }}>MCQ</h2>
            <p>{TOTAL_BANK_MCQ} questions. Explained.</p>
            <span className="go">Test yourself →</span>
          </Link>
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  )
}
