'use client'

import { Heart, Home, MapPin, Pill, Tag } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/buscar', label: 'Buscar', icon: Pill },
  { href: '/categorias', label: 'Categorias', icon: Tag },
  { href: '/abrigos', label: 'Abrigos', icon: MapPin },
]

interface NavLinkProps {
  item: NavItem
  isActive: boolean
  variant: 'desktop' | 'mobile'
}

function NavLink({ item, isActive, variant }: NavLinkProps) {
  const Icon = item.icon

  if (variant === 'mobile') {
    return (
      <Link
        href={item.href}
        className={cn(
          'group relative flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-all duration-200',
          isActive
            ? 'text-primary'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        {/* Icon with bounce effect */}
        <span
          className={cn(
            'relative transition-transform duration-200',
            isActive
              ? 'scale-110'
              : 'group-hover:scale-105 group-active:scale-95',
          )}
        >
          <Icon
            className={cn(
              'h-5 w-5 transition-all duration-200',
              isActive && 'drop-shadow-sm',
            )}
          />
        </span>

        {/* Label with fade effect */}
        <span
          className={cn(
            'text-[10px] font-medium tracking-wide transition-all duration-200',
            isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100',
          )}
        >
          {item.label}
        </span>
      </Link>
    )
  }

  return (
    <Link
      href={item.href}
      className={cn(
        'group relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
        isActive
          ? 'bg-primary/10 text-primary'
          : 'text-muted-foreground hover:bg-accent hover:text-foreground',
      )}
    >
      {/* Hover background effect */}
      <span
        className={cn(
          'absolute inset-0 rounded-lg bg-primary/5 transition-transform duration-200',
          isActive
            ? 'scale-100'
            : 'scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100',
        )}
      />

      <Icon
        className={cn(
          'relative h-4 w-4 transition-transform duration-200',
          'group-hover:scale-110 group-active:scale-95',
        )}
      />

      <span className="relative">{item.label}</span>
    </Link>
  )
}

export function Navbar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Desktop Header */}
      <header className="sticky top-0 z-50 hidden w-full border-b bg-background/80 backdrop-blur-lg supports-backdrop-filter:bg-background/60 md:block">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/25 transition-shadow duration-200 group-hover:shadow-red-500/40">
              <Heart className="h-5 w-5 text-white" fill="white" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500" />
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight">
                MedAbrigo
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Emergencial
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isActive(item.href)}
                variant="desktop"
              />
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Header (simplified) */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg supports-backdrop-filter:bg-background/60 md:hidden">
        <div className="container flex h-14 items-center justify-center">
          <Link
            href="/"
            className="flex items-center gap-2 transition-transform duration-200 active:scale-95"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-red-500 to-rose-600 shadow-md shadow-red-500/20">
              <Heart className="h-4 w-4 text-white" fill="white" />
            </span>
            <span className="text-base font-bold tracking-tight">
              MedAbrigo
            </span>
          </Link>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/80 backdrop-blur-lg supports-backdrop-filter:bg-background/60 md:hidden">
        {/* Safe area for iOS */}
        <div className="flex h-16 items-center justify-around pb-safe">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              isActive={isActive(item.href)}
              variant="mobile"
            />
          ))}
        </div>
      </nav>
    </>
  )
}
