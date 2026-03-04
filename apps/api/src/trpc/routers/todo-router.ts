import { z } from "zod"
import { router, publicProcedure } from "../trpc"
import { CreateTodoUseCase } from "@/todo/application/useCases/create-todo"
import { ListTodosUseCase } from "@/todo/application/useCases/list-todos"
import { CompleteTodoUseCase } from "@/todo/application/useCases/complete-todo"

export const todoRouter = router({

  create: publicProcedure
    .input(z.object({ title: z.string().min(3) }))
    .mutation(async ({ input, ctx }) => {
      const useCase = new CreateTodoUseCase(ctx.todoRepository)
      return useCase.execute(input.title)
    }),

  list: publicProcedure
    .query(async ({ ctx }) => {
      const useCase = new ListTodosUseCase(ctx.todoRepository)
      return useCase.execute()
    }),

  complete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const useCase = new CompleteTodoUseCase(ctx.todoRepository)
      return useCase.execute(input.id)
    }),
})