import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { notFound } from 'next/navigation'
import { BankFlashcards } from '@/components/bank/bank-session'
import { BANK_DECKS, getBankDeck } from '@/lib/bank'
export function generateStaticParams() { return BANK_DECKS.map((d) => ({ deck: d.slug })) }
export default async function Page({ params }: { params: Promise<{ deck: string }> }) {
  const deck = getBankDeck((await params).deck); if (!deck) notFound()
  return <div className="min-h-dvh flex flex-col"><SiteHeader /><main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10"><BankFlashcards deck={deck} /></main><SiteFooter /></div>
}

