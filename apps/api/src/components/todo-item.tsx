interface TodoItemProps {
  id: number;
  props: {
    createdAt: string;
    status: boolean;
    title : {
      value: string;
    }
  };
}

export default function TodoItem(todo: TodoItemProps) {
  return (
    <div key={todo.id} className="flex items-center justify-between p-2 bg-white shadow rounded mb-2">
      <span className={todo?.props?.status ? 'line-through text-gray-400' : ''}>{todo?.props?.title?.value}</span>
      <input type="checkbox" checked={todo?.props?.status} readOnly className="w-4 h-4" />
    </div>
  );
}