'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Home, Menu, Trophy, X, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'الرئيسية', icon: Home },
  { href: '/#flashcards', label: 'الكروت', icon: BookOpen },
  { href: '/quiz', label: 'تحدي الأسئلة', icon: Trophy },
  { href: '/active-recall', label: 'التسميع النشط', icon: Zap },
  { href: '/about', label: 'عن الموقع', icon: null },
]

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // "/#flashcards" shares the home pathname, so it never auto-highlights.
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : href === '/#flashcards' ? false : pathname.startsWith(href)

  return (
    <>
      <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 lg:flex">
        {LINKS.map((link) => {
          const active = isActive(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-semibold transition-colors',
                active ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
              )}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
        aria-expanded={open}
        className="flex size-9 items-center justify-center rounded-full border bg-card/70 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
      >
        {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
      </button>

      {open && (
        <nav
          aria-label="قائمة الجوال"
          className="absolute inset-x-0 top-full z-40 border-b bg-card/95 px-4 py-3 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                      active ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                    )}
                  >
                    {Icon && <Icon className="size-4" aria-hidden />}
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </>
  )
}
