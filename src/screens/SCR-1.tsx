import { useEffect, useState } from "react";
import mockData from "../../docs/03-ui/mock-data/SCR-1.json";
import { client } from "../api/client.ts";
import type { components } from "../api/schema.d.ts";
import { TodoForm } from "../components/TodoForm.tsx";
import { type Todo, TodoList } from "../components/TodoList.tsx";
import { isMock } from "../mock/data-source.ts";
import { designVar, part } from "../mock/design/parts.ts";
import { MockStatePicker } from "../mock/MockStatePicker.tsx";
import { failureMessage, request } from "../mock/request.ts";
import { type MockData, useMockState } from "../mock/useMockState.ts";

/** SCR-1 タスク一覧。モックの起動はモックデータ、API に接続する起動は API で動く */
export function TaskListScreen() {
  return isMock() ? <TaskListScreenMock /> : <TaskListScreenApi />;
}

// --- 表示データを受け取って描く部分（モックデータ・API で共通）---

type ViewProps = {
  todos: readonly Todo[];
  onAdd: (todoTitle: string) => void;
  onComplete: (id: number) => void;
  onDelete: (id: number) => void;
  /** 画面仕様「通信のエラー」の契機ごとの表示（モックの起動では使わない） */
  listError?: string | null;
  addError?: string | null;
  completeError?: string | null;
  deleteError?: string | null;
};

/** 通信のエラーの表示（部品の型「違反時の表示」。契機の要素の近くに出す） */
function ErrorAlert({ message }: { message: string }) {
  return (
    <p role="alert" className={part("違反時の表示")} style={{ margin: 0 }}>
      {message}
    </p>
  );
}

/** 入力領域（タスク名入力・追加操作）と一覧領域（タスク一覧・完了操作・削除操作）を描く */
function TaskListView({
  todos,
  onAdd,
  onComplete,
  onDelete,
  listError,
  addError,
  completeError,
  deleteError,
}: ViewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: designVar("space.lg") }}>
      {/* 入力領域: タスク名入力・追加操作。追加操作の通信のエラーは追加操作の近くに出す */}
      <div style={{ display: "flex", flexDirection: "column", gap: designVar("space.sm") }}>
        <TodoForm onAdd={onAdd} />
        {addError != null && <ErrorAlert message={addError} />}
      </div>
      {/* 一覧領域: タスク一覧・完了操作・削除操作。画面を開く・完了操作・削除操作の通信のエラーをここに出す */}
      <div style={{ display: "flex", flexDirection: "column", gap: designVar("space.sm") }}>
        {listError != null && <ErrorAlert message={listError} />}
        {completeError != null && <ErrorAlert message={completeError} />}
        {deleteError != null && <ErrorAlert message={deleteError} />}
        <TodoList todos={todos} onComplete={onComplete} onDelete={onDelete} />
      </div>
    </div>
  );
}

// --- モックデータの部分（段階 3）---

/** SCR-1 の表示データの形（識別名ごとの値。一覧は todos の行の配列） */
type TaskListValues = { todos: { todoTitle: string; todoCompleted: boolean }[] };

const taskListMock = mockData as MockData<Record<string, TaskListValues>>;

function TaskListScreenMock() {
  const { names, state, setState, values, setValues } = useMockState(taskListMock);
  const todos = values.todos;
  const rows: Todo[] = todos.map((todo, index) => ({
    id: index,
    todoTitle: todo.todoTitle,
    todoCompleted: todo.todoCompleted,
  }));
  return (
    <>
      <MockStatePicker names={names} value={state} onChange={setState} />
      <TaskListView
        todos={rows}
        onAdd={(todoTitle) => setValues({ todos: [...todos, { todoTitle, todoCompleted: false }] })}
        onComplete={(id) =>
          setValues({
            todos: todos.map((todo, index) =>
              index === id ? { ...todo, todoCompleted: true } : todo,
            ),
          })
        }
        onDelete={(id) => setValues({ todos: todos.filter((_, index) => index !== id) })}
      />
    </>
  );
}

// --- API の部分（段階 6 の接続。消さず、変えない）---

/** API が返すタスク（todoId を持つ） */
type ApiTodo = components["schemas"]["Todo"];

/** API のタスクを、一覧に渡す行（todoId を一覧内の識別子 id にする）に変換する */
function toRow(todo: ApiTodo): Todo {
  return { id: todo.todoId, todoTitle: todo.todoTitle, todoCompleted: todo.todoCompleted };
}

function TaskListScreenApi() {
  const [apiTodos, setApiTodos] = useState<readonly ApiTodo[]>([]);
  // 画面仕様「通信のエラー」の契機ごとの表示。core の既定の文を failureMessage で作る
  const [listError, setListError] = useState<string | null>(null);
  const [addError, setAddError] = useState<string | null>(null);
  const [completeError, setCompleteError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // DRQ-1 タスク一覧の取得（API-1 GET /todos）を初回の表示で行う
  useEffect(() => {
    let active = true;
    (async () => {
      const result = await request(() => client.GET("/todos"));
      if (!active) {
        return;
      }
      if (!result.ok) {
        // 画面を開く: 一覧領域に「タスク一覧を表示できませんでした」を出す
        setListError(failureMessage("タスク一覧を表示"));
        return;
      }
      setListError(null);
      setApiTodos(result.data);
    })();
    return () => {
      active = false;
    };
  }, []);

  // DRQ-2 タスクの作成（API-2 POST /todos）。作成したタスクを一覧の末尾に足す
  async function handleAdd(todoTitle: string) {
    const result = await request(() => client.POST("/todos", { body: { todoTitle } }));
    if (!result.ok) {
      // 追加操作: 追加操作の近くに「タスクを追加できませんでした」を出す
      setAddError(failureMessage("タスクを追加"));
      return;
    }
    setAddError(null);
    setApiTodos((todos) => [...todos, result.data]);
  }

  // DRQ-3 タスクの完了状態の更新（API-3 PATCH /todos/{todoId}）。対象を完了にする
  async function handleComplete(id: number) {
    const result = await request(() =>
      client.PATCH("/todos/{todoId}", {
        params: { path: { todoId: id } },
        body: { todoCompleted: true },
      }),
    );
    if (!result.ok) {
      // 完了操作: 完了操作の近くに「タスクを完了にできませんでした」を出す
      setCompleteError(failureMessage("タスクを完了に"));
      return;
    }
    setCompleteError(null);
    setApiTodos((todos) => todos.map((todo) => (todo.todoId === id ? result.data : todo)));
  }

  // DRQ-4 タスクの削除（API-4 DELETE /todos/{todoId}）。対象を一覧から外す
  async function handleDelete(id: number) {
    const result = await request(() =>
      client.DELETE("/todos/{todoId}", { params: { path: { todoId: id } } }),
    );
    if (!result.ok) {
      // 削除操作: 削除操作の近くに「タスクを削除できませんでした」を出す
      setDeleteError(failureMessage("タスクを削除"));
      return;
    }
    setDeleteError(null);
    setApiTodos((todos) => todos.filter((todo) => todo.todoId !== id));
  }

  return (
    <TaskListView
      todos={apiTodos.map(toRow)}
      onAdd={handleAdd}
      onComplete={handleComplete}
      onDelete={handleDelete}
      listError={listError}
      addError={addError}
      completeError={completeError}
      deleteError={deleteError}
    />
  );
}
