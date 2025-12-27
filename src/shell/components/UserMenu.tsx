import { useState } from 'react'
import { LogOut, ChevronDown } from 'lucide-react'
import type { User } from './AppShell'

interface UserMenuProps {
  user: User
  onLogout?: () => void
}

export function UserMenu({ user, onLogout }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-violet-500 dark:bg-violet-600 flex items-center justify-center">
            <span className="text-xs font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {getInitials(user.name)}
            </span>
          </div>
        )}

        {/* User name */}
        <div className="text-left hidden sm:block">
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100" style={{ fontFamily: 'Inter, sans-serif' }}>
            {user.name}
          </div>
          {user.email && (
            <div className="text-xs text-zinc-500 dark:text-zinc-400" style={{ fontFamily: 'Inter, sans-serif' }}>
              {user.email}
            </div>
          )}
        </div>

        <ChevronDown className={`w-4 h-4 text-zinc-500 dark:text-zinc-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-zinc-900 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-800 py-1 z-20">
            <button
              onClick={() => {
                onLogout?.()
                setIsOpen(false)
              }}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
