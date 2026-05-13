import { createContext, useContext, type ReactNode } from 'react';
import { useTodos } from '../hooks/useTodos';

type TodosContextType = ReturnType<typeof useTodos>;

const TodosContext = createContext<TodosContextType | null>(null);

export function TodosProvider({ children }: { children: ReactNode }) {
  const todos = useTodos();
  return <TodosContext.Provider value={todos}>{children}</TodosContext.Provider>;
}

export function useTodosContext() {
  const context = useContext(TodosContext);
  if (!context) {
    throw new Error('useTodosContext must be used within a TodosProvider');
  }
  return context;
}
