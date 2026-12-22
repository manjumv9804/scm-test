import { CheckCircle2, ListTodo } from 'lucide-react'
import FilterBar from './components/FilterBar'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import { useTodos } from './hooks/useTodos'

function App() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-purple-50 px-4 py-10 sm:py-16">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        <header className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-2 shadow-sm">
            <ListTodo className="h-6 w-6 text-purple-500" />
            <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">My Todos</h1>
          </div>
          <p className="text-xs text-slate-500 sm:text-sm">
            {allTodos.length === 0
              ? 'Stay organized — add a task to get started.'
              : completedCount === allTodos.length
                ? 'All done! Great work.'
                : `${activeCount} of ${allTodos.length} tasks remaining`}
          </p>
        </header>

        <main className="flex flex-col gap-5 rounded-2xl bg-white/80 p-5 shadow-lg backdrop-blur sm:p-6">
          <TodoInput onAdd={addTodo} />

          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />

          {allTodos.length > 0 && (
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          )}
        </main>

        {allTodos.length > 0 && completedCount === allTodos.length && (
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-purple-500">
            <CheckCircle2 className="h-4 w-4" />
            Everything is checked off!
          </div>
        )}

        <div className="flex justify-center"><p className="text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 rounded-md shadow-lg border-l-4 border-purple-light animate-pulse"><span className="icon-gradient-purple">✨ Built by HCL Mosaic Vibe Studio</span></p></div>
      </div>
    </div>
  )
}

export default App
