import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TaskListScreen } from "./SCR-1.tsx";

/** タスク名から、その行（li）を取り出す */
function rowOf(todoTitle: string): HTMLElement {
  const row = screen.getByText(todoTitle).closest("li");
  if (row === null) {
    throw new Error(`${todoTitle} の行が無い`);
  }
  return row;
}

/** チェックボックスの完了状態を読む */
function completedOf(todoTitle: string): boolean {
  return (screen.getByRole("checkbox", { name: todoTitle }) as HTMLInputElement).checked;
}

describe("SCR-1 タスク一覧", () => {
  it("US-1-AC1: 登録済みのタスクが一覧に表示される", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("牛乳を買う")).toBeDefined();
    expect(screen.getByText("部屋を片付ける")).toBeDefined();
    expect(screen.getByText("本を返す")).toBeDefined();
  });

  it("US-1-AC2: タスクが 1 件も無いときの一覧", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "noTodos");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("US-2-AC1: 入力したタスクを追加する", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    await user.type(screen.getByLabelText("タスク名"), "ゴミを出す");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByText("ゴミを出す")).toBeDefined();
  });

  it("US-2-AC2: タスク名が空のまま追加しようとする", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("US-3-AC1: 未完了のタスクを完了にする", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    expect(completedOf("牛乳を買う")).toBe(false);
    await user.click(screen.getByRole("checkbox", { name: "牛乳を買う" }));
    expect(completedOf("牛乳を買う")).toBe(true);
  });

  it("US-3-AC2: 複数のタスクのうち 1 件だけ完了にする", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    await user.click(screen.getByRole("checkbox", { name: "牛乳を買う" }));
    expect(completedOf("牛乳を買う")).toBe(true);
    expect(completedOf("部屋を片付ける")).toBe(false);
    expect(completedOf("本を返す")).toBe(false);
  });

  it("US-4-AC1: タスクを削除する", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    await user.click(within(rowOf("牛乳を買う")).getByRole("button", { name: "削除" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText("牛乳を買う")).toBeNull();
  });

  it("someCompleted の状態を選ぶと、完了と未完了が混在して表示される", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "someCompleted");
    expect(completedOf("牛乳を買う")).toBe(true);
    expect(completedOf("部屋を片付ける")).toBe(false);
    expect(completedOf("本を返す")).toBe(false);
  });

  it("US-4-AC2: 複数のタスクのうち 1 件だけ削除する", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await user.selectOptions(screen.getByLabelText("モックの状態"), "allUncompleted");
    await user.click(within(rowOf("牛乳を買う")).getByRole("button", { name: "削除" }));
    expect(screen.queryByText("牛乳を買う")).toBeNull();
    expect(screen.getByText("部屋を片付ける")).toBeDefined();
    expect(screen.getByText("本を返す")).toBeDefined();
  });
});
