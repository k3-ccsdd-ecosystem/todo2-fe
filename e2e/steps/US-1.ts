import { expect } from "@playwright/test";
import { Given, resetTodos, seedTodos, Then, When } from "./world.ts";

Given("タスクが 3 件登録されている", async ({ world }) => {
  world.seededTitles = ["牛乳を買う", "部屋を掃除する", "本を返す"];
  await resetTodos();
  await seedTodos(world.seededTitles);
});

Given("タスクが 1 件も登録されていない", async () => {
  await resetTodos();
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
