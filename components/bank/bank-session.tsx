'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Eye, FolderOpen, Layers, RotateCcw, Search, Shuffle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { BANK_DECKS, type BankDeck } from '@/lib/bank'

function Shell({ deck, title, index, total, progress, onPrev, onNext, children, footer }: any) {
  return (
    <div className="study-session-page flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={title === 'MCQ' ? '/quiz' : '/bank/flashcards'} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur transition-all hover:border-primary/40 hover:bg-accent/70 hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> رجوع
        </Link>
        <p className="text-sm text-muted-foreground" dir="ltr">{deck.subject} · {deck.topic}</p>
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span dir="ltr">{index + 1} / {total}</span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-success transition-all" style={{ width: `${progress}%` }} /></div>
        <span>{title}</span>
      </div>
      <article className="card-flip rounded-2xl border bg-card/95 p-4 shadow-lg backdrop-blur sm:p-6 md:p-8">
        <div className="mb-5 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <button type="button" onClick={onPrev} disabled={index === 0} aria-label="السابق" className="flex size-7 items-center justify-center rounded-full border transition-colors hover:bg-accent disabled:opacity-40"><ChevronRight className="size-4" aria-hidden /></button>
            <span className="px-1" dir="ltr">{index + 1} / {total}</span>
            <button type="button" onClick={onNext} aria-label="التالي" className="flex size-7 items-center justify-center rounded-full border transition-colors hover:bg-accent"><ChevronLeft className="size-4" aria-hidden /></button>
          </div>
        </div>
        {children}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-5">{footer}</div>
      </article>
    </div>
  )
}

export function BankFlashcards({ deck }: { deck: BankDeck }) {
  const [order, setOrder] = useState(() => deck.flashcards.map((_, i) => i))
  const [pos, setPos] = useState(0); const [open, setOpen] = useState(false)
  const [known, setKnown] = useState<Set<number>>(new Set()); const [done, setDone] = useState(false)
  const card = deck.flashcards[order[pos]]
  const go = (p: number) => { setPos(Math.max(0, Math.min(order.length - 1, p))); setOpen(false) }
  const rate = (ok: boolean) => { const s = new Set(known); ok ? s.add(order[pos]) : s.delete(order[pos]); setKnown(s); pos + 1 >= order.length ? setDone(true) : go(pos + 1) }
  if (done) return <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-10 text-center"><h2 className="text-xl font-bold">خلصت الجولة</h2><p className="text-muted-foreground">حفظت {known.size} من {order.length} كارت.</p><div className="flex flex-wrap justify-center gap-2"><Button onClick={() => { setDone(false); go(0) }}><RotateCcw aria-hidden /> من الأول</Button></div></div>
  return <Shell deck={deck} title="فلاش كاردس" index={pos} total={order.length} progress={(pos / order.length) * 100} onPrev={() => go(pos - 1)} onNext={() => go(pos + 1)}
    footer={open ? <div className="flex w-full gap-3"><Button size="lg" variant="outline" className="flex-1" onClick={() => rate(false)}><X aria-hidden /> لسه</Button><Button size="lg" className="flex-1 bg-success text-primary-foreground hover:bg-success/90" onClick={() => rate(true)}><Check aria-hidden /> حفظتها</Button></div>
      : <><span className="hidden text-xs text-muted-foreground sm:block">سمّع الإجابة في سرك وبعدين اكشفها</span><Button size="lg" className="w-full sm:w-auto" onClick={() => setOpen(true)}><Eye aria-hidden /> اكشف الإجابة</Button></>}>
    <div dir="ltr" className="space-y-6 text-left">
      <p className="text-base leading-[2.3] sm:text-lg md:text-xl">{card.front}</p>
      {open && <p className="word-pop rounded-md bg-highlight px-3 py-2 text-base font-semibold leading-[2] text-highlight-foreground sm:text-lg">{card.back}</p>}
      <Button variant="outline" size="sm" onClick={() => { setOrder([...order].sort(() => Math.random() - 0.5)); go(0) }}><Shuffle aria-hidden /> اخلط الكروت</Button>
    </div>
  </Shell>
}

export function BankMcq({ deck }: { deck: BankDeck }) {
  const [pos, setPos] = useState(0); const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0); const [answered, setAnswered] = useState<Set<number>>(new Set()); const [done, setDone] = useState(false)
  const q = deck.mcqs[pos]
  const go = (p: number) => { setPos(Math.max(0, Math.min(deck.mcqs.length - 1, p))); setPicked(null) }
  const pick = (i: number) => { if (picked !== null) return; setPicked(i); if (!answered.has(pos)) { setAnswered(new Set(answered).add(pos)); if (i === q.answer) setScore(score + 1) } }
  if (done) return <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-10 text-center"><h2 className="text-xl font-bold">خلصت الجولة</h2><p className="text-muted-foreground">جبت {score} من {answered.size} سؤال.</p><Button onClick={() => { setDone(false); setScore(0); setAnswered(new Set()); go(0) }}><RotateCcw aria-hidden /> من الأول</Button></div>
  return <Shell deck={deck} title="MCQ" index={pos} total={deck.mcqs.length} progress={(pos / deck.mcqs.length) * 100} onPrev={() => go(pos - 1)} onNext={() => go(pos + 1)}
    footer={<div className="flex w-full gap-3"><Button size="lg" variant="outline" className="flex-1" onClick={() => go(pos - 1)} disabled={pos === 0}>السابق</Button><Button size="lg" className="flex-1 bg-success text-primary-foreground hover:bg-success/90" onClick={() => pos + 1 >= deck.mcqs.length ? setDone(true) : go(pos + 1)}>{pos + 1 >= deck.mcqs.length ? 'النتيجة' : 'التالي'}</Button></div>}>
    <div dir="ltr" className="space-y-5 text-left">
      <p className="text-base leading-[2.3] sm:text-lg md:text-xl">{q.question}</p>
      <div className="grid gap-3">
        {q.options.map((opt, i) => <button key={i} type="button" onClick={() => pick(i)} className={cn('rounded-xl border bg-card px-4 py-3 text-left text-base transition-colors hover:border-primary/40', picked !== null && i === q.answer && 'border-success bg-success/15 font-semibold text-success', picked === i && i !== q.answer && 'border-destructive bg-destructive/10 text-destructive line-through', picked !== null && i !== q.answer && i !== picked && 'opacity-60')}>
          <span className="me-2 font-bold text-primary">{'ABCD'[i]}.</span>{opt}</button>)}
      </div>
      {picked !== null && <p className={cn('rounded-md px-3 py-2 leading-[2]', picked === q.answer ? 'bg-success/15 text-success' : 'bg-highlight text-highlight-foreground')}>{picked === q.answer ? 'صح! ' : 'غلط. '}{q.explanation}</p>}
      <p className="text-xs text-muted-foreground">النتيجة لحد دلوقتي: {score} / {answered.size}</p>
    </div>
  </Shell>
}

export function BankDeckIndex({ mode }: { mode: 'flashcards' | 'mcq' }) {
  const subjects = useMemo(() => [...new Set(BANK_DECKS.map((d) => d.subject))], [])
  if (mode === 'mcq') return <McqDeckBrowser subjects={subjects} />
  return <div dir="rtl" className="space-y-8">
    <div className="hub-hero"><span className="hub-badge">Kart w Ketab</span><h1 className="hub-title text-gradient">فلاش كاردس</h1><p className="hub-sub">1000 فلاش كارد للمراجعة والتسميع</p></div>
    {subjects.map((s) => <section key={s}><h2 className="mb-4 text-xl font-bold" dir="ltr">{s}</h2><div className="grid gap-4 sm:grid-cols-2">
      {BANK_DECKS.filter((d) => d.subject === s).map((d) => <Link key={d.slug} href={`/bank/flashcards/${d.slug}`} className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 text-right transition-colors hover:border-primary/40">
        <span className="font-bold" dir="ltr">{d.topic}</span><span className="text-sm text-muted-foreground">100 فلاش كارد</span></Link>)}
    </div></section>)}
  </div>
}

// MCQ decks page: same layout/flow as the flashcards decks view from the homepage
// (GroupBrowser): search, subject group cards, then deck cards with back button.
function McqDeckBrowser({ subjects }: { subjects: string[] }) {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const matches = (text: string) => q === '' || text.toLowerCase().includes(q)
  const groups = subjects.map((subject) => ({ subject, decks: BANK_DECKS.filter((d) => d.subject === subject) }))
  const visibleGroups = groups.filter((g) => matches(g.subject) || g.decks.some((d) => matches(d.topic)))
  const selected = groups.find((g) => g.subject === selectedSubject)
  const visibleDecks = selected ? selected.decks.filter((d) => matches(d.topic) || matches(d.subject)) : []
  const searchBox = (
    <div className="relative" dir="rtl">
      <Search className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث عن مادة أو مجموعة أسئلة..." aria-label="ابحث عن مادة أو مجموعة أسئلة" className="w-full rounded-full border bg-card py-2.5 pl-4 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40" />
    </div>
  )
  if (selected) {
    return (
      <section key={selected.subject} className="group-view-enter">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"><FolderOpen className="size-5" aria-hidden /></span>
            <h2 className="truncate text-xl font-bold sm:text-2xl" dir="auto">{selected.subject}</h2>
          </div>
          <button type="button" onClick={() => setSelectedSubject(null)} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur transition-all hover:border-primary/40 hover:bg-accent/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="size-4" aria-hidden /> رجوع
          </button>
        </div>
        <div className="mb-5">{searchBox}</div>
        {visibleDecks.length === 0 ? (
          <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">مفيش نتائج مطابقة لـ «{query}» — جرّب كلمة تانية.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDecks.map((deck, index) => (
              <li key={deck.slug} className="group-card-enter" style={{ animationDelay: `${Math.min(index * 65, 390)}ms` }}>
                <Link href={`/quiz/${deck.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-muted" aria-hidden><div className="h-full rounded-r-full bg-primary transition-[width] duration-700 ease-out" style={{ width: '0%' }} /></div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-fit rounded-md bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">{deck.subject}</span>
                    <span className="rounded-md bg-success/15 px-2 py-0.5 text-xs font-medium text-success">Free</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold" dir="auto">{deck.topic}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground" dir="auto">أسئلة اختيار من متعدد بإجابة فورية وشرح</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span dir="ltr" className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground"><Layers className="size-4 shrink-0" aria-hidden /><span>{deck.mcqs.length} questions</span></span>
                    <span className="flex items-center gap-1 font-medium text-primary">Start<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    )
  }
  return (
    <div className="flex flex-col gap-5">
      {searchBox}
      {visibleGroups.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">مفيش نتائج مطابقة لـ «{query}» — جرّب كلمة تانية.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, index) => {
            const questionCount = group.decks.reduce((sum, deck) => sum + deck.mcqs.length, 0)
            return (
              <li key={group.subject} className="group-card-enter" style={{ animationDelay: `${Math.min(index * 90, 450)}ms` }}>
                <button type="button" onClick={() => setSelectedSubject(group.subject)} aria-label={`Open ${group.subject}, ${group.decks.length} ${group.decks.length === 1 ? 'deck' : 'decks'}`} className="group relative flex h-full min-h-48 w-full flex-col overflow-hidden rounded-xl border bg-card p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="group-card-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex w-full items-start justify-between gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-accent text-primary shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground"><FolderOpen className="size-5" aria-hidden /></span>
                    <span className="rounded-md border bg-background/80 px-2.5 py-1 text-xs font-semibold text-muted-foreground">{group.decks.length} {group.decks.length === 1 ? 'deck' : 'decks'}</span>
                  </div>
                  <div className="relative mt-5 flex-1">
                    <p className="text-xs font-semibold text-primary">Study collection</p>
                    <h2 className="mt-1 text-xl font-bold leading-snug" dir="auto">{group.subject}</h2>
                  </div>
                  <div className="relative mt-4 flex w-full items-center justify-between border-t border-border/70 pt-3 text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Layers className="size-4" aria-hidden />{questionCount} questions</span>
                    <span className="flex items-center gap-1 font-medium text-primary">Browse group<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden /></span>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
