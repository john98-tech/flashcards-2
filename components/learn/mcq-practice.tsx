'use client'

import { useState } from 'react'
import type { Mcq } from '@/lib/learn/types'
import { awardStudy } from '@/components/study-styles'

/**
 * Public MCQ practice in the Space's own MCQ markup (.mcq-wrap / .mcq /
 * .options / .option.correct|.wrong|.dim / .feedback / .mcq-score):
 * pick an answer, get instant feedback with an explanation, running score.
 * No account needed.
 */
export function McqPractice({ mcqs, title }: { mcqs: Mcq[]; title: string }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => mcqs.map(() => null))

  const answered = picked.filter((p) => p !== null).length
  const correct = picked.filter((p, i) => p === mcqs[i].answer).length

  function pick(qi: number, oi: number) {
    if (picked[qi] !== null) return
    setPicked((prev) => prev.map((p, i) => (i === qi ? oi : p)))
    awardStudy({ xp: oi === mcqs[qi].answer ? 2 : 1, done: 1 })
  }

  return (
    <div className="card mcq-wrap" style={{ marginTop: 0 }}>
      <h3>{title}</h3>
      <p className="sub">
        {answered === 0
          ? `${mcqs.length} questions. Choose an answer to see the explanation right away.`
          : `Answered ${answered} of ${mcqs.length} · Correct ${correct}`}
        {answered > 0 && (
          <>
            {' '}
            <button
              type="button"
              className="btn secondary"
              style={{ padding: '5px 12px', fontSize: 12.5 }}
              onClick={() => setPicked(mcqs.map(() => null))}
            >
              Try again
            </button>
          </>
        )}
      </p>

      {mcqs.map((mcq, qi) => {
        const choice = picked[qi]
        const done = choice !== null
        return (
          <div className="mcq" key={qi}>
            <div className="qnum">
              Question {qi + 1} of {mcqs.length}
            </div>
            <p className="question">{mcq.question}</p>
            <div className="options">
              {mcq.options.map((option, oi) => {
                const isAnswer = oi === mcq.answer
                const isPicked = oi === choice
                const cls = !done
                  ? 'option'
                  : isAnswer
                    ? 'option correct'
                    : isPicked
                      ? 'option wrong'
                      : 'option dim'
                return (
                  <button
                    key={oi}
                    type="button"
                    className={cls}
                    disabled={done}
                    onClick={() => pick(qi, oi)}
                  >
                    <span className="key">{String.fromCharCode(65 + oi)}</span>
                    <span>{option}</span>
                  </button>
                )
              })}
            </div>
            {done && (
              <div className={`feedback ${choice === mcq.answer ? 'good' : 'bad'}`}>
                <strong>{choice === mcq.answer ? 'Correct. ' : 'Not quite. '}</strong>
                {mcq.explanation}
              </div>
            )}
          </div>
        )
      })}

      {answered === mcqs.length && mcqs.length > 0 && (
        <div className="mcq-score">
          <span>
            You scored {correct} / {mcqs.length}
            {correct === mcqs.length
              ? ' — full marks. Move on to the next lesson.'
              : correct >= mcqs.length - 1
                ? ' — nearly there. Re-read the explanation you missed.'
                : ' — go back over the key points above, then try again.'}
          </span>
          <span>{Math.round((correct / mcqs.length) * 100)}%</span>
        </div>
      )}
    </div>
  )
}
