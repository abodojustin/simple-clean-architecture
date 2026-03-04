import { Todo } from "../../domain/entities/todo"
import { TodoStatus } from "../../domain/enums/todo-status"
import { TodoTitle } from "../../domain/valueObjects/todo-title"

export class TodoMapper {

  static toDomain(raw: any): Todo {
    return Todo.reconstitute(
      raw.id,
      {
        title: TodoTitle.create(raw.title),
        status: raw.status as TodoStatus,
        createdAt: new Date(raw.created_at),
      }
    )
  }

  static toPersistence(todo: Todo) {
    return {
      id: todo.id,
      title: todo.title,
      status: todo.status,
      created_at: todo.createdAt,
    }
  }
}