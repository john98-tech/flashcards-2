'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, FolderOpen, Layers, TrendingUp, Trophy, Zap } from 'lucide-react'
import Link from 'next/link'
import { GroupBrowser } from '@/components/group-browser'
import { RedeemForm } from '@/components/redeem-form'
import type { DeckGroup, DeckSummary } from '@/lib/decks'
import { useDemoState } from '@/lib/demo-tour'
import { sfx, unlockAudio } from '@/lib/sound'

type BrowserDeck = DeckSummary & { open: boolean }
type BrowserGroup = DeckGroup & { decks: BrowserDeck[] }

type Props = {
  groups: BrowserGroup[]
  hasPaid: boolean
  bankStats: { decks: number; flashcards: number; mcqs: number }
}

export function HomeHub({ groups, hasPaid, bankStats }: Props) {
  const demo = useDemoState()
  const [showCards, setShowCards] = useState(false)
  const [progress, setProgress] = useState<{ known: number; decks: number } | null>(null)
  const cardsVisible = showCards || demo.active

  const totalDecks = groups.reduce((sum, group) => sum + group.decks.length, 0)
  const totalCards = groups.reduce(
    (sum, group) => sum + group.decks.reduce((deckSum, deck) => deckSum + deck.cardCount, 0),
    0,
  )

  useEffect(() => {
    try {
      let known = 0
      let decks = 0
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (!key?.startsWith('sammaa-progress-')) continue
        const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
        const ids = Array.isArray(saved)
          ? saved
          : saved && typeof saved === 'object' && 'known' in saved && Array.isArray(saved.known)
            ? saved.known
            : []
        if (ids.length > 0) {
          known += ids.length
          decks += 1
        }
      }
      setProgress({ known, decks })
    } catch {
      setProgress({ known: 0, decks: 0 })
    }
  }, [])

  useEffect(() => {
    if (window.location.hash === '#flashcards' || new URLSearchParams(window.location.search).has('group')) {
      setShowCards(true)
    }
  }, [])

  const openCards = useCallback(() => {
    unlockAudio()
    sfx.unlock()
    setShowCards(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const backToHub = useCallback(() => {
    sfx.whoosh()
    setShowCards(false)
  }, [])

  if (cardsVisible) {
    return (
      <div className="home-enter">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={backToHub}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur transition-all hover:border-primary/40 hover:bg-accent/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden />
            رجوع
          </button>
          {hasPaid && <RedeemForm className="w-full rounded-xl border bg-card p-4 md:max-w-sm" />}
        </div>
        <GroupBrowser groups={groups} />
      </div>
    )
  }

  return (
    <div className="hub-wrap">
      <div className="hub-hero">
        <span className="hub-badge">Kart w Ketab</span>
        <h1 className="hub-title text-gradient" dir="rtl">ابدأ مذاكرتك</h1>
        <p className="hub-sub" dir="rtl">كل الكروت والمواد في مكان واحد</p>
      </div>
      <div className="hub-grid">
        <HubCard onClick={openCards} />
        <HubQuizCard />
      </div>

      <div className="flex flex-wrap justify-center gap-3" dir="rtl">
        <Link href="/bank/flashcards" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85">2000 فلاش كارد</Link>
        <Link href="/quiz" className="rounded-full border bg-card px-5 py-2 text-sm font-semibold transition-colors hover:border-primary/40">2000 سؤال MCQ</Link>
      </div>

      {/* Live stats: original decks + question/flashcard bank */}
      <div className="grid grid-cols-3 gap-3 text-center" dir="rtl">
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-bold text-primary" dir="ltr">{(totalDecks + bankStats.decks).toLocaleString('en-US')}</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">مجموعة كروت وأسئلة</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-bold text-primary" dir="ltr">{(totalCards + bankStats.flashcards).toLocaleString('en-US')}</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">فلاش كارد</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-2xl font-bold text-primary" dir="ltr">{bankStats.mcqs.toLocaleString('en-US')}</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">سؤال MCQ</p>
        </div>
      </div>

      {/* Your progress */}
      {progress && progress.known > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-card p-5" dir="rtl">
          <p className="flex items-center gap-2 font-semibold">
            <TrendingUp className="size-5 text-primary" aria-hidden />
            تقدمك: أتقنت {progress.known} كارت في {progress.decks} {progress.decks === 1 ? 'مجموعة' : 'مجموعات'}
          </p>
          <button
            type="button"
            onClick={openCards}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
          >
            كمّل مذاكرة
          </button>
        </div>
      )}

      {/* All features */}
      <section dir="rtl">
        <h2 className="text-center text-xl font-bold sm:text-2xl">كل اللي في الموقع</h2>
        <p className="mt-1 text-center text-sm text-muted-foreground">كل أداة في مكانها — دوس على أي واحدة وابدأ على طول.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={openCards}
            className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 text-right transition-colors hover:border-primary/40"
          >
            <span className="grid size-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <BookOpen className="size-5" aria-hidden />
            </span>
            <span className="font-bold">تسميع بالفلاش كاردس</span>
            <span className="text-sm leading-relaxed text-muted-foreground">جمل الكتاب زي ما هي، والكلمات المهمة فاضية — راجع وسمّع على نفسك.</span>
          </button>
          <Link
            href="/quiz"
            className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 text-right transition-colors hover:border-primary/40"
          >
            <span className="grid size-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <Trophy className="size-5" aria-hidden />
            </span>
            <span className="font-bold">أسئلة MCQ</span>
            <span className="text-sm leading-relaxed text-muted-foreground">2000 سؤال اختيار من متعدد بنفس طريقة الفلاش كاردس.</span>
          </Link>
          <Link
            href="/active-recall"
            className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 text-right transition-colors hover:border-primary/40"
          >
            <span className="grid size-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <Zap className="size-5" aria-hidden />
            </span>
            <span className="font-bold">التسميع النشط</span>
            <span className="text-sm leading-relaxed text-muted-foreground">اختبر نفسك من غير ما تشوف الإجابة — الطريقة الأقوى لتثبيت المعلومة.</span>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section dir="rtl">
        <h2 className="text-center text-xl font-bold sm:text-2xl">ازاي تبدأ؟</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { icon: FolderOpen, title: '1. اختار المادة', desc: 'اختار المادة والمجموعة اللي عايز تراجعها من الكروت.' },
            { icon: Layers, title: '2. ذاكر بالكروت', desc: 'راجع الجمل وسمّع الكلمات الفاضية لحد ما تتقنها.' },
            { icon: Trophy, title: '3. اختبر نفسك', desc: 'ادخل أسئلة MCQ واكسب نقاط ونافس زمايلك.' },
          ].map((step) => (
            <div key={step.title} className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-5 text-center">
              <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                <step.icon className="size-5" aria-hidden />
              </span>
              <p className="font-bold">{step.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function HubQuizCard() {
  const ref = useRef<HTMLElement | null>(null)

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--rx', `${(0.5 - y) * 9}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 11}deg`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <a
      href="/quiz"
      ref={(node) => { ref.current = node }}
      onClick={() => {
        unlockAudio()
        sfx.success()
      }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="hub-card hub-card-teal"
      data-tour="hub-quiz"
      data-n="02"
    >
      <span className="hub-card-glow" aria-hidden />
      <span className="hub-icon"><Trophy className="size-8" aria-hidden /></span>
      <span className="hub-card-title" dir="rtl">أسئلة MCQ</span>
      <span className="hub-card-desc" dir="rtl">2000 سؤال MCQ بنفس ستايل الكروت وزرايرها.</span>
      <span className="hub-cta" dir="rtl">
        ابدأ الأسئلة
        <ArrowRight className="size-4 rotate-180" aria-hidden />
      </span>
    </a>
  )
}

function HubCard({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLElement | null>(null)

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--rx', `${(0.5 - y) * 9}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 11}deg`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <button
      type="button"
      ref={(node) => { ref.current = node }}
      onClick={() => {
        unlockAudio()
        sfx.success()
        onClick()
      }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="hub-card hub-card-teal"
      data-tour="hub-cards"
      data-n="01"
    >
      <span className="hub-card-glow" aria-hidden />
      <span className="hub-icon"><Layers className="size-8" aria-hidden /></span>
      <span className="hub-card-title" dir="rtl">تسميع بالفلاش كاردس</span>
      <span className="hub-card-desc" dir="rtl">كروت تفاعلية فيها الجمل زي الكتاب والكلمات المهمة فاضية للمراجعة والتسميع.</span>
      <span className="hub-cta" dir="rtl">
        ابدأ بالكروت
        <ArrowRight className="size-4 rotate-180" aria-hidden />
      </span>
    </button>
  )
}
