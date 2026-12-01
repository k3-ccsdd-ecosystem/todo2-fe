import { test as base, createBdd } from "playwright-bdd";

// 手元で起動する BE（playwright.config.ts と同じポート）
const BE_URL = "http://localhost:3000";

/** シナリオ内でステップ間に引き継ぐ値 */
export type World = {
  /** Given で BE に登録したタスク名 */
  seededTitles: string[];
  /** 追加したタスク名 */
  addedTitle: string;
  /** 操作の対象にしたタスク名 */
  targetTitle: string;
  /** 対象以外のタスク名 */
  remainingTitles: string[];
  /** 操作の前のタスクの件数 */
  beforeCount: number;
};

export const test = base.extend<{ world: World }>({
  // biome-ignore lint/correctness/noEmptyPattern: Playwright のフィクスチャは第 1 引数の分割代入を要する
  world: async ({}, use) => {
    await use({
      seededTitles: [],
      addedTitle: "",
      targetTitle: "",
      remainingTitles: [],
      beforeCount: 0,
    });
  },
});

export const { Given, When, Then } = createBdd(test);

/** BE のタスクをすべて消して空にする */
export async function resetTodos() {
  const response = await globalThis.fetch(`${BE_URL}/todos`);
  const todos = (await response.json()) as { todoId: number }[];
  for (const todo of todos) {
    await globalThis.fetch(`${BE_URL}/todos/${todo.todoId}`, { method: "DELETE" });
  }
}

/** BE にタスクを登録する */
export async function seedTodos(titles: string[]) {
  for (const title of titles) {
    await globalThis.fetch(`${BE_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todoTitle: title }),
    });
  }
}
