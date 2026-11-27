import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { QuizLobby } from '@/components/quiz/quiz-lobby'

export const metadata: Metadata = {
  title: 'تحدي الأسئلة',
  description:
    'مباريات لايف وتحدي بالنقاط وملك القمة — اختبر نفسك قدام زمايلك واكسب نقاط. الدخول مجاني والنقاط افتراضية.',
}

export default function QuizPage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <QuizLobby />
      </main>
      <SiteFooter />
    </div>
  )
}
