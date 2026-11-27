import Link from 'next/link'
import { LogOut, ShieldCheck } from 'lucide-react'
import { Logo } from '@/components/logo'
import { SettingsMenu } from '@/components/settings-menu'
import { SiteNav } from '@/components/site-nav'
import { ThemeToggle } from '@/components/theme-toggle'
import { getSession } from '@/lib/auth'
import { signOut } from '@/app/auth/actions'

export async function SiteHeader({ children }: { children?: React.ReactNode }) {
  const session = await getSession()

  return (
    <header className="sticky top-0 z-40 border-b bg-card/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="group flex items-center gap-2 min-w-0 text-base font-bold sm:text-lg">
          <Logo size={32} className="size-7 shrink-0 sm:size-8" />
          <span className="text-gradient truncate">Kart w Ketab</span>
        </Link>
        <SiteNav />
        <div className="flex items-center gap-2 md:gap-3">
          {children}
          {session?.isAdmin && (
            <Link
              href="/admin"
              className="hidden items-center gap-1 rounded-full bg-highlight px-3 py-1 text-xs font-semibold text-highlight-foreground sm:flex"
            >
              <ShieldCheck className="size-3.5" aria-hidden /> Admin
            </Link>
          )}
          {session && (
            <span className="hidden max-w-40 truncate text-xs text-muted-foreground md:inline" title={session.email}>
              {session.email}
            </span>
          )}
          <ThemeToggle />
          <SettingsMenu showTutorialButton={!!session} />
          {session ? (
            <form action={signOut}>
              <button
                type="submit"
                aria-label="تسجيل الخروج"
                className="flex min-h-9 items-center gap-1.5 rounded-full border bg-card/70 px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LogOut className="size-4" aria-hidden />
                <span className="hidden sm:inline">تسجيل الخروج</span>
                <span className="sm:hidden">خروج</span>
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="flex min-h-9 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="hidden sm:inline">تسجيل الدخول</span>
              <span className="sm:hidden">دخول</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
