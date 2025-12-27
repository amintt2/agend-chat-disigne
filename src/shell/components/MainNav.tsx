import React from 'react'
import {
  MessageSquare,
  FolderOpen,
  User,
  Layout,
  Store,
  Settings,
  HelpCircle,
  Cpu
} from 'lucide-react'
import type { NavigationItem } from './AppShell'

interface MainNavProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Game Session': MessageSquare,
  'Session Management': FolderOpen,
  'Character & Inventory': User,
  'Dynamic Components': Layout,
  'Community Store': Store,
  'Model': Cpu,
  'Settings': Settings,
  'Help': HelpCircle,
}

export function MainNav({ items, onNavigate }: MainNavProps) {
  return (
    <nav className="flex-1 overflow-y-auto p-4">
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = iconMap[item.label] || MessageSquare
          const isActive = item.isActive

          return (
            <li key={item.href}>
              <button
                onClick={() => onNavigate?.(item.href)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                  text-sm font-medium transition-colors
                  ${
                    isActive
                      ? 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 border-l-2 border-violet-500'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }
                `}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-violet-600 dark:text-violet-400' : ''}`} />
                <span className="truncate">{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
