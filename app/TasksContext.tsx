'use client';

import { createContext, useContext, useReducer, ReactNode, Dispatch } from 'react';

type Task = {
  id: number;
  text: string;
  done: boolean;
};

type Action =
  | { type: 'added'; text: string }
  | { type: 'changed'; task: Task }
  | { type: 'deleted'; id: number };

const TasksContext = createContext<Task[]>([]);
const TasksDispatchContext = createContext<Dispatch<Action>>(() => {});

let nextId = 0;

function tasksReducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'added':
      return [
        ...tasks,
        { id: nextId++, text: action.text, done: false }
      ];
    case 'changed':
      return tasks.map(t => 
        t.id === action.task.id ? action.task : t
      );
    case 'deleted':
      return tasks.filter(t => t.id !== action.id);
    default:
      return tasks;
  }
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}

export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}