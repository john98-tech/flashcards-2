'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Eye, RotateCcw, Shuffle, X } from 'lucide-react'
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
  return <div dir="rtl" className="space-y-8">
    <div className="hub-hero"><span className="hub-badge">Kart w Ketab</span><h1 className="hub-title text-gradient">{mode === 'mcq' ? 'أسئلة MCQ' : 'فلاش كاردس'}</h1><p className="hub-sub">{mode === 'mcq' ? '1000 سؤال اختيار من متعدد بنفس طريقة الكروت' : '1000 فلاش كارد للمراجعة والتسميع'}</p></div>
    {subjects.map((s) => <section key={s}><h2 className="mb-4 text-xl font-bold" dir="ltr">{s}</h2><div className="grid gap-4 sm:grid-cols-2">
      {BANK_DECKS.filter((d) => d.subject === s).map((d) => <Link key={d.slug} href={mode === 'mcq' ? `/quiz/${d.slug}` : `/bank/flashcards/${d.slug}`} className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 text-right transition-colors hover:border-primary/40">
        <span className="font-bold" dir="ltr">{d.topic}</span><span className="text-sm text-muted-foreground">{mode === 'mcq' ? '100 سؤال MCQ' : '100 فلاش كارد'}</span></Link>)}
    </div></section>)}
  </div>
}
