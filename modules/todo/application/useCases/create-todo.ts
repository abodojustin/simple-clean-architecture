import { Todo } from "../../domain/entities/todo"
import { TodoTitle } from "../../domain/valueObjects/todo-title"
import { TodoRepository } from "../repositories/todo-repository"

export class CreateTodoUseCase {
  constructor(private repo: TodoRepository) {}

  async execute(title: string) {
    const todoTitle = TodoTitle.create(title)
    const todo = Todo.create(todoTitle)

    await this.repo.save(todo)

    return todo
  }
}