import { expect } from "@playwright/test";
import { Given, resetTodos, seedTodos, Then, When } from "./world.ts";

Given("未完了のタスクが一覧にある", async ({ page, world }) => {
  world.seededTitles = ["牛乳を買う", "部屋を片付ける", "本を返す"];
  await resetTodos();
  await seedTodos(world.seededTitles);
  await page.goto("/");
});

Given("未完了のタスクが 3 件一覧にある", async ({ page, world }) => {
  world.seededTitles = ["牛乳を買う", "部屋を片付ける", "本を返す"];
  await resetTodos();
  await seedTodos(world.seededTitles);
  await page.goto("/");
});

When("そのタスクを完了にする", async ({ page, world }) => {
  world.targetTitle = world.seededTitles[0] ?? "";
  await page
    .getByRole("listitem")
    .filter({ hasText: world.targetTitle })
    .getByRole("button", { name: "完了" })
    .click();
});

When("そのうち 1 件を完了にする", async ({ page, world }) => {
  world.targetTitle = world.seededTitles[0] ?? "";
  world.remainingTitles = world.seededTitles.slice(1);
  await page
    .getByRole("listitem")
    .filter({ hasText: world.targetTitle })
    .getByRole("button", { name: "完了" })
    .click();
});

Then("一覧でそのタスクが完了の状態になる", async ({ page, world }) => {
  await expect(
    page
      .getByRole("listitem")
      .filter({ hasText: world.targetTitle })
      .getByRole("button", { name: "完了" }),
  ).toHaveAttribute("aria-pressed", "true");
});

Then("完了にしたタスクだけが完了の状態になる", async ({ page, world }) => {
  await expect(
    page
      .getByRole("listitem")
      .filter({ hasText: world.targetTitle })
      .getByRole("button", { name: "完了" }),
  ).toHaveAttribute("aria-pressed", "true");
});

Then("残りの 2 件は未完了の状態のままになる", async ({ page, world }) => {
  for (const title of world.remainingTitles) {
    await expect(
      page.getByRole("listitem").filter({ hasText: title }).getByRole("button", { name: "完了" }),
    ).toHaveAttribute("aria-pressed", "false");
  }
});
