import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { BankDeckIndex } from '@/components/bank/bank-session'
export const metadata = { title: 'فلاش كاردس', description: '2000 فلاش كارد للمراجعة والتسميع.' }
export default function Page() { return <div className="min-h-dvh flex flex-col"><SiteHeader /><main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10"><BankDeckIndex mode="flashcards" /></main><SiteFooter /></div> }

