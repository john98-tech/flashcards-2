export type LessonSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type LessonTable = {
  title: string
  headers: string[]
  rows: string[][]
}

export type Mcq = {
  question: string
  options: string[]
  /** Index of the correct option. */
  answer: number
  explanation: string
}

export type Lesson = {
  slug: string
  title: string
  subject: string
  /** Estimated reading time in minutes. */
  minutes: number
  intro: string
  sections: LessonSection[]
  table?: LessonTable
  keyPoints: string[]
  traps: string[]
  summary: string
  mcqs: Mcq[]
}
