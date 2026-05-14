import { useTelegramInit } from './hooks/useTelegramInit'
import { Header } from './components/layout/Header'
import { BottomNav } from './components/layout/BottomNav'
import { ClockWidget } from './components/widgets/ClockWidget'
import { TodoList } from './components/widgets/TodoList'
import { NewsFeed } from './components/widgets/NewsFeed'

function App() {
  const { user } = useTelegramInit()

  // Default name if not in Telegram or no user data
  const firstName = user?.first_name || 'Ibrohim'

  return (
    <div className="min-h-screen pb-24 relative selection:bg-[var(--color-accent-purple)] selection:text-white">
      {/* Background decorations for extra premium feel */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--color-accent-purple)] blur-[120px] opacity-20 mix-blend-screen" />
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[40%] rounded-full bg-[var(--color-accent-blue)] blur-[120px] opacity-10 mix-blend-screen" />
      </div>

      <div className="max-w-md mx-auto w-full h-full relative z-10 flex flex-col gap-6 px-4">
        <Header firstName={firstName} />

        {/* Space for widgets to be injected */}
        <main className="flex flex-col gap-6 w-full relative z-20 pb-10">
          <ClockWidget />

          <TodoList />

          <NewsFeed />
        </main>

        <BottomNav />
      </div>
    </div>
  )
}

export default App
