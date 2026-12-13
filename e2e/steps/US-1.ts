import { expect } from "@playwright/test";
import { seedTodos } from "./shared/todos.ts";
import { Given, Then, When } from "./world.ts";

Given("タスクが 3 件登録されている", async ({ request }) => {
  await seedTodos(request, "未完了のタスクが 3 件一覧にある");
});

Given("タスクが 1 件も登録されていない", async ({ request }) => {
  await seedTodos(request, "タスクが 1 件も登録されていない");
});

When("タスク一覧を開く", async ({ page }) => {
  await page.goto("/");
});

Then("一覧に 3 件のタスクが表示される", async ({ page }) => {
  await expect(page.getByRole("listitem")).toHaveCount(3);
});

Then("一覧には 1 件も表示されない", async ({ page }) => {
  await expect(page.getByRole("listitem")).toHaveCount(0);
});
