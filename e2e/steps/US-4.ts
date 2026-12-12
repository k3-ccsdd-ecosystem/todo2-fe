import { expect } from "@playwright/test";
import { Given, resetTodos, seedTodos, Then, When } from "./world.ts";

Given("タスクが一覧にある", async ({ page, world }) => {
  world.seededTitles = ["牛乳を買う", "部屋を片付ける", "本を返す"];
  await resetTodos();
  await seedTodos(world.seededTitles);
  await page.goto("/");
});

Given("タスクが 3 件一覧にある", async ({ page, world }) => {
  world.seededTitles = ["牛乳を買う", "部屋を片付ける", "本を返す"];
  await resetTodos();
  await seedTodos(world.seededTitles);
  await page.goto("/");
});

When("そのタスクを削除する", async ({ page, world }) => {
  world.targetTitle = world.seededTitles[0] ?? "";
  const target = page.getByRole("listitem").filter({ hasText: world.targetTitle });
  await expect(target).toBeVisible();
  world.beforeCount = await page.getByRole("listitem").count();
  await target.getByRole("button", { name: "削除" }).click();
});

When("そのうち 1 件を削除する", async ({ page, world }) => {
  world.targetTitle = world.seededTitles[0] ?? "";
  world.remainingTitles = world.seededTitles.slice(1);
  const target = page.getByRole("listitem").filter({ hasText: world.targetTitle });
  await expect(target).toBeVisible();
  world.beforeCount = await page.getByRole("listitem").count();
  await target.getByRole("button", { name: "削除" }).click();
});

Then("そのタスクが一覧から消える", async ({ page, world }) => {
  await expect(page.getByRole("listitem").filter({ hasText: world.targetTitle })).toHaveCount(0);
});

Then("一覧のタスクの件数が 1 件減る", async ({ page, world }) => {
  await expect(page.getByRole("listitem")).toHaveCount(world.beforeCount - 1);
});

Then("削除したタスクだけが一覧から消える", async ({ page, world }) => {
  await expect(page.getByRole("listitem").filter({ hasText: world.targetTitle })).toHaveCount(0);
});

Then("残りの 2 件は一覧に残る", async ({ page, world }) => {
  for (const title of world.remainingTitles) {
    await expect(page.getByRole("listitem").filter({ hasText: title })).toBeVisible();
  }
});
