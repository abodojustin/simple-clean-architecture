import { TodoRepository } from "../repositories/todo-repository"

export class ListTodosUseCase {
  constructor(private repo: TodoRepository) {}

  async execute() {
    return this.repo.findAll()
  }
}