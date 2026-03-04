import { TodoRepository } from "../repositories/todo-repository"

export class CompleteTodoUseCase {
  constructor(private repo: TodoRepository) {}

  async execute(id: string) {
    const todo = await this.repo.findById(id)
    if (!todo) throw new Error("Todo not found")

    todo.complete()
    await this.repo.save(todo)

    return todo
  }
}