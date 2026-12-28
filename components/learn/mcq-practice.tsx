'use client'

import { useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { Mcq } from '@/lib/learn/types'
import { cn } from '@/lib/utils'

/**
 * Public MCQ practice set: pick an answer, get instant feedback with an
 * explanation, and see a running score. No account needed.
 */
export function McqPractice({ mcqs, title }: { mcqs: Mcq[]; title: string }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => mcqs.map(() => null))

  const answered = picked.filter((p) => p !== null).length
  const correct = picked.filter((p, i) => p === mcqs[i].answer).length

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {answered === 0
            ? `${mcqs.length} questions. Choose an answer to see the explanation right away.`
            : `Answered ${answered} of ${mcqs.length} · Correct ${correct}`}
        </p>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => setPicked(mcqs.map(() => null))}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Try again
          </button>
        )}
      </div>

      {mcqs.map((mcq, qi) => {
        const choice = picked[qi]
        const done = choice !== null
        return (
          <fieldset key={qi} className="rounded-2xl border bg-background/60 p-5">
            <legend className="sr-only">{`${title} question ${qi + 1}`}</legend>
            <p className="font-semibold leading-relaxed">
              <span className="me-2 text-primary">{qi + 1}.</span>
              {mcq.question}
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {mcq.options.map((option, oi) => {
                const isAnswer = oi === mcq.answer
                const isPicked = oi === choice
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={done}
                    onClick={() =>
                      setPicked((prev) => prev.map((p, i) => (i === qi ? oi : p)))
                    }
                    className={cn(
                      'flex items-start gap-2 rounded-xl border px-4 py-3 text-start text-sm leading-relaxed transition-colors',
                      !done && 'hover:border-primary/60 hover:bg-accent/50',
                      done && isAnswer && 'border-emerald-500/60 bg-emerald-500/10 font-semibold',
                      done && isPicked && !isAnswer && 'border-destructive/60 bg-destructive/10',
                      done && !isPicked && !isAnswer && 'opacity-60',
                    )}
                  >
                    <span className="font-bold text-muted-foreground">
                      {String.fromCharCode(65 + oi)}.
                    </span>
                    <span className="flex-1">{option}</span>
                    {done && isAnswer && (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />
                    )}
                    {done && isPicked && !isAnswer && (
                      <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                    )}
                  </button>
                )
              })}
            </div>
            {done && (
              <p className="mt-4 rounded-xl border border-primary/20 bg-accent/60 px-4 py-3 text-sm leading-relaxed text-accent-foreground">
                <strong>{choice === mcq.answer ? 'Correct. ' : 'Not quite. '}</strong>
                {mcq.explanation}
              </p>
            )}
          </fieldset>
        )
      })}

      {answered === mcqs.length && (
        <p className="rounded-2xl border bg-card/80 px-5 py-4 text-center font-semibold">
          You scored {correct} / {mcqs.length}
          {correct === mcqs.length
            ? ' — full marks. Move on to the next lesson.'
            : correct >= mcqs.length - 1
              ? ' — nearly there. Re-read the explanation you missed.'
              : ' — go back over the key points above, then try again.'}
        </p>
      )}
    </div>
  )
}
