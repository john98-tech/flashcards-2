'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Coins,
  Crown,
  Flag,
  Megaphone,
  Radio,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Swords,
  Timer,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/* ---------- Quick challenge: 10 demo questions from the Blood Module book ----------
   Source: "Blood, Lymph and Immune System", Alexandria Faculty of Medicine, 2026.
   Q1-Q5 are adapted from the book's own Practice Questions (pp. 101-102);
   Q6-Q10 are from the book's chapters (RBC lifespan, platelets, EPO, WBC, IgG). */

type Question = {
  q: string
  options: string[]
  answer: number
  explain: string
}

const QUESTIONS: Question[] = [
  {
    q: 'مريض عنده جلطة في الشريان التاجي، والدكتور اداله دواء مذيب للجلطة. الدواء ده بينشّط إيه؟',
    options: ['الهيبارين', 'البلازمينوجين', 'الثرومبين', 'البروثرومبين'],
    answer: 1,
    explain: 'الأدوية المذيبة للجلطة بتنشّط البلازمينوجين لبلازمين، والبلازمين بيكسر الفيبرين ويدوب الجلطة.',
  },
  {
    q: 'فيتامين K عامل مساعد لأي تفاعل في تصنيع عوامل التجلط؟',
    options: [
      'ميثلة بقايا السيرين',
      'جليكوزيلية بقايا الليسين',
      'جاما كربوكسيليشن لبقايا الجلوتاميت',
      'الفسفرة التأكسدية',
    ],
    answer: 2,
    explain: 'فيتامين K ضروري للجاما كربوكسيليشن بتاعة بقايا الجلوتاميت في العوامل II و VII و IX و X، عشان تقدر ترتبط بالكالسيوم وتشتغل.',
  },
  {
    q: 'ست عندها أنيميا نقص حديد، كرات الدم الحمرا في الفيلم هتبقى عاملة ازاي؟',
    options: ['ميجالوبلاستيك', 'نورموسيتيك', 'ميكروسيتيك', 'هيموليتيك'],
    answer: 2,
    explain: 'نقص الحديد بيعمل كرات دم صغيرة (microcytic) وشاحبة (hypochromic)، لأن الهيموجلوبين قليل.',
  },
  {
    q: 'تلف كرات الدم الحمرا وهي معدية في الشعيرات الدموية الضيقة بيحصل بسبب خلل في إيه؟',
    options: ['الأكتين والميوسين', 'الميوسين والسبكترين', 'الميكروتيوبيولز والأنكيرين', 'الأكتين والسبكترين'],
    answer: 3,
    explain: 'شبكة السبكترين والأكتين تحت غشاء كرات الدم الحمرا هي اللي بتديها مرونتها عشان تعدي في الشعيرات الضيقة.',
  },
  {
    q: 'الصورة التخزينية للحديد في الجسم هي؟',
    options: ['الترانسفيرين', 'السيرولوبلازمين', 'الفيريتين', 'الفيروبورتين'],
    answer: 2,
    explain: 'الفيريتين هو مخزن الحديد داخل الخلايا، أما الترانسفيرين فهو الناقل اللي بيشيل الحديد في البلازما.',
  },
  {
    q: 'متوسط عمر كرات الدم الحمرا؟',
    options: ['7 أيام', '30 يوم', '120 يوم', 'سنة كاملة'],
    answer: 2,
    explain: 'كرات الدم الحمرا بتعيش حوالي 120 يوم، وبعدين بتتكسر في الطحال.',
  },
  {
    q: 'عدد الصفايح الدموية الطبيعي في الدم؟',
    options: ['50,000 – 100,000 /مم³', '150,000 – 400,000 /مم³', '500,000 – 800,000 /مم³', 'حوالي مليون /مم³'],
    answer: 1,
    explain: 'العدد الطبيعي للصفايح 150,000 – 400,000 /مم³، ولو قل عن 50,000 بيحصل نزيف.',
  },
  {
    q: 'معظم هرمون الإريثروبويتين (90%) بيتكون فين؟',
    options: ['الكبد', 'الكلية', 'الطحال', 'نخاع العظم'],
    answer: 1,
    explain: '90% من الإريثروبويتين بيتكون في الكلية استجابة لنقص الأكسجين، وهو اللي بيحفز نخاع العظم يعمل كرات دم حمرا.',
  },
  {
    q: 'أكتر نوع من كرات الدم البيضاء؟',
    options: ['النيتروفيل', 'الإيزينوفيل', 'البازوفيل', 'الليمفوسايت'],
    answer: 0,
    explain: 'النيتروفيل هو أكتر نوع، بيمثل 60–70% من العدد الكلي لكرات الدم البيضاء، وهو خط الدفاع الأول ضد البكتيريا.',
  },
  {
    q: 'أي جسم مضاد بيعبر المشيمة ويوفر مناعة سلبية للجنين؟',
    options: ['IgA', 'IgM', 'IgG', 'IgE'],
    answer: 2,
    explain: 'IgG هو أكتر جسم مضاد (حوالي 75%)، وهو الوحيد اللي بيعبر المشيمة ويدي الجنين مناعة سلبية.',
  },
]

const QUESTION_SECONDS = 15

const LEADERS = [
  { name: 'أحمد م.', points: 1240, streak: 12 },
  { name: 'سارة ع.', points: 1180, streak: 9 },
  { name: 'محمد خ.', points: 1095, streak: 7 },
  { name: 'نورا س.', points: 980, streak: 6 },
  { name: 'يوسف أ.', points: 920, streak: 5 },
]

type Phase = 'idle' | 'playing' | 'done'

export function QuizLobby() {
  const [registered, setRegistered] = useState(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [reported, setReported] = useState(false)
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS)
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const question = QUESTIONS[index]
  const isLast = index === QUESTIONS.length - 1

  useEffect(() => {
    if (phase !== 'playing' || answered) return
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current)
          setAnswered(true)
          setStreak(0)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [phase, answered, index])

  const startGame = () => {
    setPhase('playing')
    setIndex(0)
    setSelected(null)
    setAnswered(false)
    setReported(false)
    setTimeLeft(QUESTION_SECONDS)
    setScore(0)
    setCorrectCount(0)
    setStreak(0)
    setBestStreak(0)
  }

  const choose = (optionIndex: number) => {
    if (answered) return
    if (timerRef.current) clearInterval(timerRef.current)
    setSelected(optionIndex)
    setAnswered(true)
    if (optionIndex === question.answer) {
      const gained = 10 + timeLeft
      setScore((s) => s + gained)
      setCorrectCount((c) => c + 1)
      setStreak((s) => {
        const next = s + 1
        setBestStreak((b) => Math.max(b, next))
        return next
      })
    } else {
      setStreak(0)
    }
  }

  const nextQuestion = () => {
    if (isLast) {
      setPhase('done')
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
    setAnswered(false)
    setReported(false)
    setTimeLeft(QUESTION_SECONDS)
  }

  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link
          href="/"
          className="inline-flex w-fit min-h-10 items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-semibold text-muted-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-accent/70 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          رجوع للرئيسية
        </Link>
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/25 bg-accent px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" aria-hidden />
            قسم الأسئلة
          </span>
          <h1 className="text-3xl font-bold sm:text-4xl" dir="rtl">تحدي الأسئلة</h1>
          <p className="max-w-2xl leading-relaxed text-muted-foreground" dir="rtl">
            مباريات لايف، تحدي بالنقاط، وملك القمة — اختبر نفسك قدام زمايلك واكسب نقاط.
            الدخول مجاني دايمًا، والنقاط افتراضية.
          </p>
        </div>
      </div>

      {/* Prize pool */}
      <section className="rounded-2xl border border-primary/30 bg-card p-6 sm:p-8" dir="rtl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Coins className="size-4" aria-hidden />
              حصيلة جوائز الشهر
            </p>
            <p className="mt-2 text-4xl font-bold" dir="ltr">2,450 ج.م</p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              الحصيلة بتكبر مع إيرادات الإعلانات، وبتتوزع في آخر الشهر على كل اللاعبين
              حسب نقاطهم — يعني الكل بيكسب حاجة. الجوائز من الإعلانات والرعاة بس،
              ومحدش بيدفع جنيه واحد من جيبه.
            </p>
          </div>
          <div className="rounded-xl border bg-background/80 px-4 py-3 text-center">
            <p className="text-2xl font-bold text-primary" dir="ltr">50 ج.م</p>
            <p className="mt-1 text-xs text-muted-foreground">أقل مبلغ للصرف</p>
          </div>
        </div>
      </section>

      {/* Modes */}
      <section className="grid gap-4 md:grid-cols-3" dir="rtl">
        <ModeCard
          icon={<Radio className="size-6" aria-hidden />}
          title="مباراة لايف"
          desc="مباراة مجدولة للكل في نفس الوقت — اللي يغلط يطلع، واللي يفضل للآخر يكسب."
          meta={
            <>
              <CalendarClock className="size-4" aria-hidden />
              السبت القادم — 8:00 م
            </>
          }
          metaExtra={
            <>
              <Users className="size-4" aria-hidden />
              1,240 مسجل
            </>
          }
          action={
            registered ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
                <Check className="size-4" aria-hidden />
                تم تسجيلك — هنبعتلك تذكير
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setRegistered(true)}
                className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
              >
                سجّلني في المباراة
              </button>
            )
          }
        />
        <ModeCard
          icon={<Swords className="size-6" aria-hidden />}
          title="تحدي بالنقاط"
          desc="تحدى صاحبك جولة بجولة — ضاعف نقاطك في كل جولة صح، أو اخسرها لو غلطت."
          meta={
            <>
              <Zap className="size-4" aria-hidden />
              جولة سريعة — 10 أسئلة
            </>
          }
          metaExtra={
            <>
              <Timer className="size-4" aria-hidden />
              15 ثانية للسؤال
            </>
          }
          action={
            <button
              type="button"
              onClick={startGame}
              className="rounded-full border border-primary/45 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              ابدأ تحدي سريع
            </button>
          }
        />
        <ModeCard
          icon={<Crown className="size-6" aria-hidden />}
          title="ملك القمة"
          desc="بطل اليوم بيدافع عن عرشه — غلّبه في تحدي مباشر وخد مكانه على القمة."
          meta={
            <>
              <Crown className="size-4" aria-hidden />
              ملك اليوم: أحمد م.
            </>
          }
          metaExtra={
            <>
              <Trophy className="size-4" aria-hidden />
              1,240 نقطة
            </>
          }
          action={
            <button
              type="button"
              onClick={startGame}
              className="rounded-full border border-primary/45 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              تحدى الملك
            </button>
          }
        />
      </section>

      {/* Quick challenge game */}
      <section className="rounded-2xl border bg-card p-6 sm:p-8" dir="rtl">
        {phase === 'idle' && (
          <div className="flex flex-col items-start gap-4">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Zap className="size-5 text-primary" aria-hidden />
              جرّب التحدي السريع
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              10 أسئلة من كتاب وحدة الدم، 15 ثانية للسؤال، و10 نقاط للإجابة الصح زائد
              ثواني الوقت المتبقي. جرّب دلوقتي وشوف نتيجتك.
            </p>
            <p className="text-xs text-muted-foreground">
              المصدر: كتاب وحدة الدم والجهاز الليمفاوي والمناعي — كلية طب الإسكندرية 2026.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              ابدأ التحدي
            </button>
          </div>
        )}

        {phase === 'playing' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-muted-foreground">
                السؤال {index + 1} من {QUESTIONS.length}
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1.5 font-semibold text-primary">
                  <Coins className="size-4" aria-hidden />
                  {score} نقطة
                </span>
                <span className={cn('flex items-center gap-1.5 font-semibold', timeLeft <= 5 ? 'text-destructive' : 'text-muted-foreground')}>
                  <Timer className="size-4" aria-hidden />
                  {timeLeft} ث
                </span>
              </div>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div
                className={cn('h-full rounded-full transition-[width] duration-1000 ease-linear', timeLeft <= 5 ? 'bg-destructive' : 'bg-primary')}
                style={{ width: `${(timeLeft / QUESTION_SECONDS) * 100}%` }}
              />
            </div>
            <h2 className="text-xl font-bold leading-relaxed">{question.q}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === question.answer
                const isSelected = optionIndex === selected
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={answered}
                    onClick={() => choose(optionIndex)}
                    className={cn(
                      'rounded-xl border p-4 text-right text-sm font-medium leading-relaxed transition-all',
                      !answered && 'border-border bg-background/60 hover:border-primary/50 hover:bg-accent/50',
                      answered && isCorrect && 'border-primary bg-primary/15 text-foreground',
                      answered && isSelected && !isCorrect && 'border-destructive bg-destructive/15 text-foreground',
                      answered && !isSelected && !isCorrect && 'border-border bg-background/40 opacity-60',
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      {option}
                      {answered && isCorrect && <Check className="size-4 shrink-0 text-primary" aria-hidden />}
                      {answered && isSelected && !isCorrect && <X className="size-4 shrink-0 text-destructive" aria-hidden />}
                    </span>
                  </button>
                )
              })}
            </div>
            {answered && (
              <div className="flex flex-col gap-3 rounded-xl border bg-background/60 p-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selected === question.answer
                    ? `إجابة صح! كسبت ${10 + timeLeft} نقطة.`
                    : selected === null
                      ? 'خلص الوقت! '
                      : 'إجابة غلط. '}
                  {question.explain}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="w-fit rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
                  >
                    {isLast ? 'شوف نتيجتك' : 'السؤال اللي بعده'}
                  </button>
                  {reported ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                      <Check className="size-4" aria-hidden />
                      تم استلام بلاغك — هنراجع السؤال. شكرًا!
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setReported(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive/50 hover:text-destructive"
                    >
                      <Flag className="size-3.5" aria-hidden />
                      بلّغ عن السؤال
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {phase === 'done' && (
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-primary/15 text-primary">
              <Trophy className="size-8" aria-hidden />
            </span>
            <h2 className="text-2xl font-bold">نتيجتك: {score} نقطة</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              جاوبت صح على {correctCount} من {QUESTIONS.length} أسئلة
              {bestStreak > 1 ? `، وأطول سلسلة إجابات صح ليك كانت ${bestStreak} ورا بعض.` : '.'}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              <RotateCcw className="size-4" aria-hidden />
              العب تاني
            </button>
          </div>
        )}
      </section>

      {/* Leaderboard */}
      <section className="rounded-2xl border bg-card p-6 sm:p-8" dir="rtl">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Trophy className="size-5 text-primary" aria-hidden />
          أفضل اللاعبين الأسبوع ده
        </h2>
        <ul className="mt-5 flex flex-col divide-y divide-border">
          {LEADERS.map((player, rank) => (
            <li key={player.name} className="flex items-center justify-between gap-3 py-3">
              <span className="flex items-center gap-3">
                <span
                  className={cn(
                    'grid size-8 place-items-center rounded-full text-sm font-bold',
                    rank === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {rank + 1}
                </span>
                <span className="font-semibold">{player.name}</span>
                {rank === 0 && <Crown className="size-4 text-primary" aria-hidden />}
              </span>
              <span className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Zap className="size-4 text-primary" aria-hidden />
                  سلسلة {player.streak}
                </span>
                <span className="font-bold text-foreground" dir="ltr">{player.points}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Rules */}
      <section className="grid gap-3 sm:grid-cols-3" dir="rtl">
        <RuleNote
          icon={<ShieldCheck className="size-5 text-primary" aria-hidden />}
          title="الدخول مجاني دايمًا"
          text="محدش بيدفع جنيه واحد من جيبه — الجوائز من الإعلانات والرعاة بس."
        />
        <RuleNote
          icon={<Coins className="size-5 text-primary" aria-hidden />}
          title="النقاط افتراضية"
          text="النقاط للمنافسة والترتيب، ومش بتتصرف ولا بتتبدل بفلوس."
        />
        <RuleNote
          icon={<Megaphone className="size-5 text-primary" aria-hidden />}
          title="الأسئلة من كتاب وحدة الدم"
          text="الأسئلة مأخوذة من كتاب وحدة الدم والجهاز الليمفاوي والمناعي (كلية طب الإسكندرية 2026)، ولو لقيت سؤال غلط بلّغ عنه من زرار الإبلاغ."
        />
      </section>
    </div>
  )
}

function ModeCard({
  icon,
  title,
  desc,
  meta,
  metaExtra,
  action,
}: {
  icon: React.ReactNode
  title: string
  desc: string
  meta: React.ReactNode
  metaExtra: React.ReactNode
  action: React.ReactNode
}) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border bg-card p-6 transition-colors hover:border-primary/40">
      <span className="grid size-12 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      </div>
      <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">{meta}</span>
        <span className="flex items-center gap-1.5">{metaExtra}</span>
      </div>
      <div className="mt-auto pt-1">{action}</div>
    </article>
  )
}

function RuleNote({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border bg-card p-5">
      {icon}
      <p className="font-bold">{title}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  )
}
