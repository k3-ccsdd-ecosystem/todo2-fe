import { expect } from "@playwright/test";
import { Given, resetTodos, Then, When } from "./world.ts";

Given("タスク一覧を開いている", async ({ page }) => {
  await resetTodos();
  await page.goto("/");
});

When("タスク名を入力して追加する", async ({ page, world }) => {
  world.addedTitle = "新しいタスク";
  world.beforeCount = await page.getByRole("listitem").count();
  await page.getByLabel("タスク名").fill(world.addedTitle);
  await page.getByRole("button", { name: "追加" }).click();
});

When("タスク名を入力せずに追加しようとする", async ({ page, world }) => {
  world.beforeCount = await page.getByRole("listitem").count();
  await page.getByRole("button", { name: "追加" }).click();
});

Then("追加したタスクが一覧に現れる", async ({ page, world }) => {
  await expect(page.getByRole("listitem").filter({ hasText: world.addedTitle })).toBeVisible();
});

Then("一覧のタスクの件数が 1 件増える", async ({ page, world }) => {
  await expect(page.getByRole("listitem")).toHaveCount(world.beforeCount + 1);
});

Then("タスクは追加されない", async ({ page, world }) => {
  await expect(page.getByRole("listitem")).toHaveCount(world.beforeCount);
});

Then("一覧のタスクの件数が変わらない", async ({ page, world }) => {
  await expect(page.getByRole("listitem")).toHaveCount(world.beforeCount);
});

Then("追加したタスクが一覧で未完了の状態で現れる", async ({ page, world }) => {
  await expect(
    page
      .getByRole("listitem")
      .filter({ hasText: world.addedTitle })
      .getByRole("button", { name: "完了" }),
  ).toHaveAttribute("aria-pressed", "false");
});
