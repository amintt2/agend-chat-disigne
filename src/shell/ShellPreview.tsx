import { AppShell } from './components/AppShell'

export default function ShellPreview() {
  const navigationItems = [
    { label: 'Game Session', href: '/game-session', isActive: true },
    { label: 'Session Management', href: '/session-management' },
    { label: 'Character & Inventory', href: '/character-inventory' },
    { label: 'Dynamic Components', href: '/dynamic-components' },
    { label: 'Community Store', href: '/community-store' },
    { label: 'Model', href: '/model' },
    { label: 'Settings', href: '/settings' },
    { label: 'Help', href: '/help' },
  ]

  const user = {
    name: 'Alex Morgan',
    email: 'alex@example.com',
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
      `}</style>
      <AppShell
        navigationItems={navigationItems}
        user={user}
        onNavigate={(href) => console.log('Navigate to:', href)}
        onLogout={() => console.log('Logout')}
      >
        <div className="p-8 max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-4 text-zinc-900 dark:text-zinc-100" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Game Session
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            This is the main content area. Section screen designs will render here within the application shell.
          </p>

          <div className="grid gap-6">
            <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Chat Panel
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                Primary conversation interface with the AI game master
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Dynamic Components
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                Contextual UI elements appear here based on gameplay (inventory, stats, mini-games)
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                AI Reasoning
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                Optional panel showing the AI's thought process during gameplay
              </p>
            </div>
          </div>
        </div>
      </AppShell>
    </>
  )
}
