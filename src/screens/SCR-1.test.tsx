import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TaskListScreen } from "./SCR-1.tsx";

/** タスク名から、その行（li）を取り出す */
function rowOf(todoTitle: string): HTMLElement {
  const row = screen.getByText(todoTitle).closest("li");
  if (row === null) {
    throw new Error(`${todoTitle} の行が無い`);
  }
  return row;
}

/** その行の完了操作（選ぶ入力。タスク名がラベル） */
function completeCheckboxOf(todoTitle: string): HTMLInputElement {
  return within(rowOf(todoTitle)).getByRole("checkbox", { name: todoTitle }) as HTMLInputElement;
}

/** その行の削除操作のボタン */
function deleteButtonOf(todoTitle: string): HTMLButtonElement {
  return within(rowOf(todoTitle)).getByRole("button", { name: "削除" }) as HTMLButtonElement;
}

/** そのタスクが完了か（完了操作のチェックが入っているか） */
function isCompleted(todoTitle: string): boolean {
  return completeCheckboxOf(todoTitle).checked;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("SCR-1 タスク一覧（モックデータ）", () => {
  beforeEach(() => {
    // MockStatePicker の配色の切り替えが参照する matchMedia（jsdom に無い）を補う
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: false, media: query }));
  });

  /** 「モックの状態」の欄で状態を選ぶ */
  async function selectState(user: ReturnType<typeof userEvent.setup>, name: string) {
    await user.selectOptions(screen.getByLabelText("モックの状態"), name);
  }

  it("US-1-AC1: 登録済みのタスクが一覧に表示される", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("牛乳を買う")).toBeDefined();
    expect(screen.getByText("部屋を片付ける")).toBeDefined();
    expect(screen.getByText("本を返す")).toBeDefined();
  });

  it("US-1-AC2: タスクが 1 件も無いときの一覧", () => {
    render(<TaskListScreen />);
    // 先頭の状態「タスクが 1 件も登録されていない」が初期の表示
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("US-2-AC1: 入力したタスクを追加する", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.type(screen.getByLabelText("タスク名"), "ゴミを出す");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect(screen.getByText("ゴミを出す")).toBeDefined();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("US-2-AC2: タスク名が空のまま追加しようとする", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("US-2-AC3: 追加した直後のタスクは未完了である", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.type(screen.getByLabelText("タスク名"), "ゴミを出す");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect(isCompleted("ゴミを出す")).toBe(false);
  });

  it("US-3-AC1: 未完了のタスクを完了にする", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    expect(isCompleted("牛乳を買う")).toBe(false);
    await user.click(completeCheckboxOf("牛乳を買う"));
    expect(isCompleted("牛乳を買う")).toBe(true);
  });

  it("US-3-AC2: 複数のタスクのうち 1 件だけ完了にする", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.click(completeCheckboxOf("牛乳を買う"));
    expect(isCompleted("牛乳を買う")).toBe(true);
    expect(isCompleted("部屋を片付ける")).toBe(false);
    expect(isCompleted("本を返す")).toBe(false);
  });

  it("US-4-AC1: タスクを削除する", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.click(deleteButtonOf("牛乳を買う"));
    expect(screen.queryByText("牛乳を買う")).toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("US-4-AC2: 複数のタスクのうち 1 件だけ削除する", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.click(deleteButtonOf("牛乳を買う"));
    expect(screen.queryByText("牛乳を買う")).toBeNull();
    expect(screen.getByText("部屋を片付ける")).toBeDefined();
    expect(screen.getByText("本を返す")).toBeDefined();
  });

  it("状態ごとの見え方: 完了操作（タスクが完了済み）", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.click(completeCheckboxOf("牛乳を買う"));
    expect(completeCheckboxOf("牛乳を買う").checked).toBe(true);
  });

  it("状態ごとの見え方: タスク一覧（タスクが完了済み）", async () => {
    const user = userEvent.setup();
    render(<TaskListScreen />);
    await selectState(user, "未完了のタスクが 3 件一覧にある");
    await user.click(completeCheckboxOf("牛乳を買う"));
    expect(screen.getByText("牛乳を買う").style.textDecoration).toBe("line-through");
  });
});

type ApiTodo = { todoId: number; todoTitle: string; todoCompleted: boolean };

/** 未完了のタスクが 3 件ある初期応答（API-1 GET /todos） */
const THREE_TODOS: readonly ApiTodo[] = [
  { todoId: 1, todoTitle: "牛乳を買う", todoCompleted: false },
  { todoId: 2, todoTitle: "部屋を片付ける", todoCompleted: false },
  { todoId: 3, todoTitle: "本を返す", todoCompleted: false },
];

type Handler = (request: Request, body: unknown) => Response | Promise<Response>;

/** メソッドとパスから、routes のキーを作る（/todos/1 は /todos/:id にまとめる） */
function routeKey(method: string, pathname: string): string {
  return `${method} ${pathname.replace(/\/todos\/\d+$/, "/todos/:id")}`;
}

/** パス末尾の todoId を読む */
function pathId(request: Request): number {
  return Number(new URL(request.url).pathname.split("/").pop());
}

/** メソッドとパスの組み合わせごとに応答を返す fetch を stub する */
function stubApi(routes: Record<string, Handler>) {
  const fetchMock = vi.fn(async (request: Request) => {
    const key = routeKey(request.method, new URL(request.url).pathname);
    const handler = routes[key];
    if (handler === undefined) {
      throw new Error(`未定義のルート: ${key}`);
    }
    const body =
      request.method === "GET" || request.method === "DELETE" ? undefined : await request.json();
    return handler(request, body);
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

/** 初期の 3 件を返し、追加・完了・削除に成功で応答するルート */
function happyRoutes(): Record<string, Handler> {
  return {
    "GET /todos": () => Response.json(THREE_TODOS, { status: 200 }),
    "POST /todos": (_request, body) =>
      Response.json(
        { todoId: 4, todoTitle: (body as { todoTitle: string }).todoTitle, todoCompleted: false },
        { status: 201 },
      ),
    "PATCH /todos/:id": (request, body) => {
      const id = pathId(request);
      const base = THREE_TODOS.find((todo) => todo.todoId === id);
      return Response.json(
        { ...base, todoCompleted: (body as { todoCompleted: boolean }).todoCompleted },
        { status: 200 },
      );
    },
    "DELETE /todos/:id": () => new Response(null, { status: 204 }),
  };
}

describe("SCR-1 タスク一覧（API）", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_DATA_SOURCE", "api");
  });

  it("US-1-AC1: 登録済みのタスクが一覧に表示される", async () => {
    stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("部屋を片付ける")).toBeDefined();
    expect(screen.getByText("本を返す")).toBeDefined();
  });

  it("US-1-AC2: タスクが 1 件も無いときの一覧", async () => {
    const fetchMock = stubApi({ "GET /todos": () => Response.json([], { status: 200 }) });
    render(<TaskListScreen />);
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("US-2-AC1: 入力したタスクを追加する", async () => {
    const user = userEvent.setup();
    stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.type(screen.getByLabelText("タスク名"), "ゴミを出す");
    await user.click(screen.getByRole("button", { name: "追加" }));
    await screen.findByText("ゴミを出す");
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("US-2-AC2: タスク名が空のまま追加しようとする", async () => {
    const user = userEvent.setup();
    const fetchMock = stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("US-3-AC1: 未完了のタスクを完了にする", async () => {
    const user = userEvent.setup();
    stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    expect(isCompleted("牛乳を買う")).toBe(false);
    await user.click(completeCheckboxOf("牛乳を買う"));
    await vi.waitFor(() => expect(isCompleted("牛乳を買う")).toBe(true));
  });

  it("US-3-AC2: 複数のタスクのうち 1 件だけ完了にする", async () => {
    const user = userEvent.setup();
    stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(completeCheckboxOf("牛乳を買う"));
    await vi.waitFor(() => expect(isCompleted("牛乳を買う")).toBe(true));
    expect(isCompleted("部屋を片付ける")).toBe(false);
    expect(isCompleted("本を返す")).toBe(false);
  });

  it("US-4-AC1: タスクを削除する", async () => {
    const user = userEvent.setup();
    stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(deleteButtonOf("牛乳を買う"));
    await vi.waitFor(() => expect(screen.queryByText("牛乳を買う")).toBeNull());
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("US-4-AC2: 複数のタスクのうち 1 件だけ削除する", async () => {
    const user = userEvent.setup();
    stubApi(happyRoutes());
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(deleteButtonOf("牛乳を買う"));
    await vi.waitFor(() => expect(screen.queryByText("牛乳を買う")).toBeNull());
    expect(screen.getByText("部屋を片付ける")).toBeDefined();
    expect(screen.getByText("本を返す")).toBeDefined();
  });

  // 通信のエラー（画面仕様 SCR-1「通信のエラー」）。契機ごとに、応答が無いときとエラー応答の
  // 両方で、core の既定の文（failureMessage）を表示することを確かめる。be のエラー応答の message は表示しない

  it("通信のエラー: 画面を開く（応答が無い）", async () => {
    stubApi({
      "GET /todos": () => {
        throw new Error("network");
      },
    });
    render(<TaskListScreen />);
    expect((await screen.findByRole("alert")).textContent).toBe("タスク一覧を表示できませんでした");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("通信のエラー: 画面を開く（エラー応答）", async () => {
    stubApi({
      "GET /todos": () =>
        Response.json({ code: "SERVER_ERROR", message: "サーバのエラー" }, { status: 500 }),
    });
    render(<TaskListScreen />);
    expect((await screen.findByRole("alert")).textContent).toBe("タスク一覧を表示できませんでした");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("通信のエラー: 追加操作（応答が無い）", async () => {
    const user = userEvent.setup();
    stubApi({
      ...happyRoutes(),
      "POST /todos": () => {
        throw new Error("network");
      },
    });
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.type(screen.getByLabelText("タスク名"), "ゴミを出す");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect((await screen.findByRole("alert")).textContent).toBe("タスクを追加できませんでした");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("通信のエラー: 追加操作（エラー応答）", async () => {
    const user = userEvent.setup();
    stubApi({
      ...happyRoutes(),
      "POST /todos": () =>
        Response.json(
          { code: "VALIDATION_ERROR", message: "タスク名を入力してください" },
          { status: 400 },
        ),
    });
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.type(screen.getByLabelText("タスク名"), "ゴミを出す");
    await user.click(screen.getByRole("button", { name: "追加" }));
    expect((await screen.findByRole("alert")).textContent).toBe("タスクを追加できませんでした");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("通信のエラー: 完了操作（応答が無い）", async () => {
    const user = userEvent.setup();
    stubApi({
      ...happyRoutes(),
      "PATCH /todos/:id": () => {
        throw new Error("network");
      },
    });
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(completeCheckboxOf("牛乳を買う"));
    expect((await screen.findByRole("alert")).textContent).toBe("タスクを完了にできませんでした");
    expect(isCompleted("牛乳を買う")).toBe(false);
  });

  it("通信のエラー: 完了操作（エラー応答）", async () => {
    const user = userEvent.setup();
    stubApi({
      ...happyRoutes(),
      "PATCH /todos/:id": () =>
        Response.json(
          { code: "NOT_FOUND", message: "指定されたタスクが見つかりません" },
          { status: 404 },
        ),
    });
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(completeCheckboxOf("牛乳を買う"));
    expect((await screen.findByRole("alert")).textContent).toBe("タスクを完了にできませんでした");
    expect(isCompleted("牛乳を買う")).toBe(false);
  });

  it("通信のエラー: 削除操作（応答が無い）", async () => {
    const user = userEvent.setup();
    stubApi({
      ...happyRoutes(),
      "DELETE /todos/:id": () => {
        throw new Error("network");
      },
    });
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(deleteButtonOf("牛乳を買う"));
    expect((await screen.findByRole("alert")).textContent).toBe("タスクを削除できませんでした");
    expect(screen.getByText("牛乳を買う")).toBeDefined();
  });

  it("通信のエラー: 削除操作（エラー応答）", async () => {
    const user = userEvent.setup();
    stubApi({
      ...happyRoutes(),
      "DELETE /todos/:id": () =>
        Response.json(
          { code: "NOT_FOUND", message: "指定されたタスクが見つかりません" },
          { status: 404 },
        ),
    });
    render(<TaskListScreen />);
    await screen.findByText("牛乳を買う");
    await user.click(deleteButtonOf("牛乳を買う"));
    expect((await screen.findByRole("alert")).textContent).toBe("タスクを削除できませんでした");
    expect(screen.getByText("牛乳を買う")).toBeDefined();
  });
});
