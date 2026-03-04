import { TodoStatus } from "../enums/todo-status"
import { TodoTitle } from "../valueObjects/todo-title"

export interface TodoProps {
  title: TodoTitle
  status: TodoStatus
  createdAt: Date
}

export class Todo {
  private constructor(
    public readonly id: string,
    private props: TodoProps
  ) {}

  static create(title: TodoTitle): Todo {
    return new Todo(crypto.randomUUID(), {
      title,
      status: TodoStatus.PENDING,
      createdAt: new Date(),
    })
  }

  static reconstitute(
    id: string,
    props: TodoProps
  ): Todo {
    return new Todo(id, props)
  }

  complete() {
    if (this.props.status === TodoStatus.COMPLETED) {
      throw new Error("Todo already completed")
    }
    this.props.status = TodoStatus.COMPLETED
  }

  get title() {
    return this.props.title.getValue()
  }

  get status() {
    return this.props.status
  }

  get createdAt() {
    return this.props.createdAt
  }
}