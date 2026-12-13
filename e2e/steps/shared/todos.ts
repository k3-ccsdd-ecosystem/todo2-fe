import { type APIRequestContext, expect } from "@playwright/test";
import { BE_URL } from "../../../scripts/e2e-backend.ts";
import { mockState } from "../../../scripts/e2e-data.ts";

/**
 * 画面仕様 SCR-1 の「状態」のモックデータのタスクを、契約の POST /todos で BE に登録する。
 * 値と件数は docs/03-ui/mock-data/SCR-1.json の states[state] の todos を使う（契約の要求にある todoTitle だけを送る）。
 * 登録したタスク名を、登録した順で返す（以降のステップで対象を選ぶのに使う）。
 */
export async function seedTodos(request: APIRequestContext, state: string): Promise<string[]> {
  const { todos } = mockState("SCR-1", state) as { todos: { todoTitle: string }[] };
  for (const todo of todos) {
    const response = await request.post(`${BE_URL}/todos`, {
      data: { todoTitle: todo.todoTitle },
    });
    expect(response.ok()).toBe(true);
  }
  return todos.map((todo) => todo.todoTitle);
}
