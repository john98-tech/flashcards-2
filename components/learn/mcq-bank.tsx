'use client'

import { useState } from 'react'
import type { Mcq } from '@/lib/learn/types'
import { McqPractice } from './mcq-practice'
import { cn } from '@/lib/utils'

const BATCH = 25

/**
 * Large MCQ bank shown in batches of 25 so a 100-question deck stays
 * readable on a phone while every question remains one tap away.
 */
export function McqBank({ mcqs, title }: { mcqs: Mcq[]; title: string }) {
  const batches = Math.ceil(mcqs.length / BATCH)
  const [batch, setBatch] = useState(0)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={`${title} question batches`}>
        {Array.from({ length: batches }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={batch === i}
            onClick={() => setBatch(i)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
              batch === i
                ? 'border-primary bg-primary text-primary-foreground'
                : 'hover:border-primary/60 hover:text-primary',
            )}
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
