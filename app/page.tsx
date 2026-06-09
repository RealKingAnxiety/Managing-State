'use client';

import { useState } from 'react';
import { TasksProvider, useTasks, useTasksDispatch } from './TasksContext';

type Task = {
  id: number;
  text: string;
  done: boolean;
};

function AddTask() {
  const [text, setText] = useState('');
  const dispatch = useTasksDispatch();

  return (
    <div className="add-task">
      <input
        placeholder="Add task"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        onClick={() => {
          if (text.trim() !== '') {
            dispatch({ type: 'added', text: text.trim() });
            setText('');
          }
        }}
      >
        Add
      </button>
    </div>
  );
}

function TaskList() {
  const tasks = useTasks();
  return (
    <ul className="task-list">
      {tasks.map((task: Task) => (
        <Task key={task.id} task={task} />
      ))}
    </ul>
  );
}

function Task({ task }: { task: Task }) {
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useTasksDispatch();

  let content;
  if (isEditing) {
    content = (
      <>
        <input
          value={task.text}
          onChange={e => {
            dispatch({
              type: 'changed',
              task: { ...task, text: e.target.value }
            });
          }}
        />
        <button onClick={() => setIsEditing(false)}>Save</button>
      </>
    );
  } else {
    content = (
      <>
        {task.text}
        <button onClick={() => setIsEditing(true)}>Edit</button>
      </>
    );
  }

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.done}
        onChange={e => {
          dispatch({
            type: 'changed',
            task: { ...task, done: e.target.checked }
          });
        }}
      />
      {content}
      <button onClick={() => dispatch({ type: 'deleted', id: task.id })}>
        Delete
      </button>
    </li>
  );
}

export default function TaskApp() {
  return (
    <TasksProvider>
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-8">My Tasks</h1>
        <AddTask />
        <TaskList />
      </div>
    </TasksProvider>
  );
}