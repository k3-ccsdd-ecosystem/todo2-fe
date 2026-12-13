import { expect } from "@playwright/test";
import { seedTodos } from "./shared/todos.ts";
import { Given, Then, When } from "./world.ts";

Given("未完了のタスクが一覧にある", async ({ page, request, world }) => {
  world.seededTitles = await seedTodos(request, "未完了のタスクが 3 件一覧にある");
  await page.goto("/");
});

Given("未完了のタスクが 3 件一覧にある", async ({ page, request, world }) => {
  world.seededTitles = await seedTodos(request, "未完了のタスクが 3 件一覧にある");
  await page.goto("/");
});

When("そのタスクを完了にする", async ({ page, world }) => {
  world.targetTitle = world.seededTitles[0] ?? "";
  await page
    .getByRole("listitem")
    .filter({ hasText: world.targetTitle })
    .getByRole("checkbox")
    .click();
});

When("そのうち 1 件を完了にする", async ({ page, world }) => {
  world.targetTitle = world.seededTitles[0] ?? "";
  world.remainingTitles = world.seededTitles.slice(1);
  await page
    .getByRole("listitem")
    .filter({ hasText: world.targetTitle })
    .getByRole("checkbox")
    .click();
});

Then("一覧でそのタスクが完了の状態になる", async ({ page, world }) => {
  await expect(
    page.getByRole("listitem").filter({ hasText: world.targetTitle }).getByRole("checkbox"),
  ).toBeChecked();
});

Then("完了にしたタスクだけが完了の状態になる", async ({ page, world }) => {
  await expect(
    page.getByRole("listitem").filter({ hasText: world.targetTitle }).getByRole("checkbox"),
  ).toBeChecked();
});

Then("残りの 2 件は未完了の状態のままになる", async ({ page, world }) => {
  for (const title of world.remainingTitles) {
    await expect(
      page.getByRole("listitem").filter({ hasText: title }).getByRole("checkbox"),
    ).not.toBeChecked();
  }
});
