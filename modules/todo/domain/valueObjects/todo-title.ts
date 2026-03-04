export class TodoTitle {
  private constructor(private readonly value: string) {}

  static create(value: string): TodoTitle {
    if (!value || value.trim().length < 3) {
      throw new Error("Title must be at least 3 characters")
    }
    return new TodoTitle(value.trim())
  }

  getValue(): string {
    return this.value
  }
}