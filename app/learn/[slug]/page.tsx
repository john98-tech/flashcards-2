import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, GraduationCap, ListChecks } from 'lucide-react'
import { PageShell } from '@/components/legal-page'
import { McqPractice } from '@/components/learn/mcq-practice'
import { LESSONS, getLesson } from '@/lib/learn'

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ slug: lesson.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const lesson = getLesson(slug)
  if (!lesson) return {}
  return {
    title: `${lesson.title} | Kart w Ketab`,
    description: lesson.intro,
  }
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lesson = getLesson(slug)
  if (!lesson) notFound()

  const index = LESSONS.findIndex((l) => l.slug === slug)
  const prev = index > 0 ? LESSONS[index - 1] : null
  const next = index < LESSONS.length - 1 ? LESSONS[index + 1] : null
  const related = LESSONS.filter((l) => l.subject === lesson.subject && l.slug !== slug).slice(0, 3)

  return (
    <PageShell
      icon={GraduationCap}
      eyebrow={`${lesson.subject} lesson`}
      title={lesson.title}
      intro={lesson.intro}
      meta={`${lesson.minutes} min read · ${lesson.mcqs.length} MCQ with explanations · free`}
    >
      <div className="flex flex-col gap-10">
        <article className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-10">
          {lesson.sections.map((section, i) => (
            <section
              key={section.heading}
              className="border-b py-8 first:pt-0 last:border-b-0 last:pb-0"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold">
                <span className="text-sm font-semibold tabular-nums text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {section.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-4 leading-relaxed text-foreground/85">
                {section.paragraphs.map((paragraph, pi) => (
                  <p key={pi}>{paragraph}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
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

          {lesson.table && (
            <section className="border-t py-8">
              <h2 className="text-xl font-bold">{lesson.table.title}</h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border">
                <table className="w-full min-w-[32rem] text-start text-sm">
                  <thead>
                    <tr className="bg-accent/60">
                      {lesson.table.headers.map((header) => (
                        <th key={header} className="px-4 py-3 text-start font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lesson.table.rows.map((row, ri) => (
                      <tr key={ri} className={ri % 2 ? 'bg-background/50' : ''}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={
                              ci === 0
                                ? 'px-4 py-3 font-medium'
                                : 'px-4 py-3 text-foreground/85'
                            }
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </article>

        <section className="grid gap-4 md:grid-cols-2" aria-label="Key points and exam traps">
          <div className="rounded-3xl border bg-card/80 p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <CheckCircle2 className="size-5 text-emerald-600" aria-hidden /> Key points to memorize
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground/85">
              {lesson.keyPoints.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border bg-card/80 p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <AlertTriangle className="size-5 text-amber-600" aria-hidden /> Exam traps
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground/85">
              {lesson.traps.map((trap) => (
                <li key={trap} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden />
                  {trap}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8" aria-label="Summary">
          <h2 className="text-lg font-bold">Summary</h2>
          <p className="mt-3 leading-relaxed text-foreground/85">{lesson.summary}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock3 className="size-4" aria-hidden />
            Now test yourself below, then drill the matching flashcards on the home page while the
            lesson is still fresh.
          </p>
        </section>

        <section
          id="practice"
          className="scroll-mt-24 rounded-3xl border bg-card/80 p-6 shadow-sm sm:p-8"
          aria-label="MCQ practice"
        >
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <ListChecks className="size-5 text-primary" aria-hidden /> MCQ practice: {lesson.title}
          </h2>
          <div className="mt-5">
            <McqPractice mcqs={lesson.mcqs} title={lesson.title} />
          </div>
        </section>

        {related.length > 0 && (
          <section aria-label="Related lessons">
            <h2 className="text-xl font-bold">More {lesson.subject} lessons</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/learn/${item.slug}`}
                  className="group rounded-3xl border bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/50"
                >
                  <span className="font-bold leading-snug group-hover:text-primary">{item.title}</span>
                  <span className="mt-2 block text-xs text-muted-foreground">
                    {item.minutes} min · {item.mcqs.length} MCQ
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="Lesson navigation">
          {prev ? (
            <Link
              href={`/learn/${prev.slug}`}
              className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-2 text-sm font-semibold transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4" aria-hidden /> {prev.title}
            </Link>
          ) : (
            <span />
          )}
          <Link
            href="/learn"
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            All lessons
          </Link>
          {next ? (
            <Link
              href={`/learn/${next.slug}`}
              className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-2 text-sm font-semibold transition-colors hover:text-primary"
            >
              {next.title} <ArrowRight className="size-4" aria-hidden />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </PageShell>
  )
}
