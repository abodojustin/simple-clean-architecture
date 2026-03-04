"use client";

import { trpc } from '../utils/trpc';
import TodoItem from './todo-item';

export default function TodoList() {
  const { data: todos, isLoading } = trpc.todo.list.useQuery();

  // console.log("todos", todos);

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      {todos?.map((todo: any) => (
        <TodoItem key={todo.id} {...todo} />
      ))}
    </div>
  );
}