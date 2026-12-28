'use client'

import { useState } from 'react'
import type { Mcq } from '@/lib/learn/types'
import { McqPractice } from './mcq-practice'

const BATCH = 25

/**
 * Large MCQ bank shown in batches of 25 (Space .tabs/.tab markup) so a
 * 100-question deck stays readable on a phone while every question
 * remains one tap away.
 */
export function McqBank({ mcqs, title }: { mcqs: Mcq[]; title: string }) {
  const batches = Math.ceil(mcqs.length / BATCH)
  const [batch, setBatch] = useState(0)

  return (
    <div>
      <div className="tabs" role="tablist" aria-label={`${title} question batches`}>
        {Array.from({ length: batches }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={batch === i}
            onClick={() => setBatch(i)}
            className={`tab${batch === i ? ' active' : ''}`}
          >
            Questions {i * BATCH + 1}–{Math.min((i + 1) * BATCH, mcqs.length)}
          </button>
        ))}
      </div>
      <McqPractice
        key={batch}
        mcqs={mcqs.slice(batch * BATCH, (batch + 1) * BATCH)}
        title={`${title} batch ${batch + 1}`}
      />
    </div>
  )
}
