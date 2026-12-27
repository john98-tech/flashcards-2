import { BIOCHEM_LESSONS } from './biochem'
import { BLOOD_LESSONS } from './blood'
import { PHYSIOLOGY_LESSONS } from './physiology'
import type { Lesson } from './types'

export type { Lesson, Mcq } from './types'

export const LESSONS: Lesson[] = [...BIOCHEM_LESSONS, ...BLOOD_LESSONS, ...PHYSIOLOGY_LESSONS]

export const SUBJECTS: { name: string; blurb: string; lessons: Lesson[] }[] = [
  {
    name: 'Biochemistry',
    blurb:
      'The chemical pathways that power the cell: how glucose is broken down, how ATP is made, how enzymes are controlled, and what vitamins actually do.',
    lessons: BIOCHEM_LESSONS,
  },
  {
    name: 'Blood',
    blurb:
      'What blood is made of and what each part does: plasma proteins, red and white cells, platelets, clotting, blood groups, and anemia.',
    lessons: BLOOD_LESSONS,
  },
  {
    name: 'Physiology',
    blurb:
      'How the body works as a system: membranes and transport, the heart, breathing, the kidney, acid-base balance, and hormones.',
    lessons: PHYSIOLOGY_LESSONS,
  },
]

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug)
}

export const TOTAL_MCQ = LESSONS.reduce((sum, lesson) => sum + lesson.mcqs.length, 0)
