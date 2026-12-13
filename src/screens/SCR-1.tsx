import { useEffect, useState } from "react";
import mockData from "../../docs/03-ui/mock-data/SCR-1.json";
import { client } from "../api/client.ts";
import type { components } from "../api/schema.d.ts";
import { TodoForm } from "../components/TodoForm.tsx";
import { type Todo, TodoList } from "../components/TodoList.tsx";
import { isMock } from "../mock/data-source.ts";
import { designVar } from "../mock/design/parts.ts";
import { MockStatePicker } from "../mock/MockStatePicker.tsx";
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
  errorMessage?: string | null;
};

/** 入力領域（タスク名入力・追加操作）と一覧領域（タスク一覧・完了操作・削除操作）を描く */
function TaskListView({ todos, onAdd, onComplete, onDelete, errorMessage }: ViewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: designVar("space.lg") }}>
      <TodoForm onAdd={onAdd} />
      {errorMessage != null && <p role="alert">{errorMessage}</p>}
      <TodoList todos={todos} onComplete={onComplete} onDelete={onDelete} />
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

/** 通信に失敗したときに表示する既定のメッセージ（エラー応答の message が無いとき） */
const FETCH_FAILED_MESSAGE = "通信に失敗しました";

/** API のタスクを、一覧に渡す行（todoId を一覧内の識別子 id にする）に変換する */
function toRow(todo: ApiTodo): Todo {
  return { id: todo.todoId, todoTitle: todo.todoTitle, todoCompleted: todo.todoCompleted };
}

function TaskListScreenApi() {
  const [apiTodos, setApiTodos] = useState<readonly ApiTodo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // DRQ-1 タスク一覧の取得（API-1 GET /todos）を初回の表示で行う
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data, error } = await client.GET("/todos");
        if (!active) {
          return;
        }
        if (error) {
          setErrorMessage(FETCH_FAILED_MESSAGE);
          return;
        }
        setApiTodos(data);
      } catch {
        if (active) {
          setErrorMessage(FETCH_FAILED_MESSAGE);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // DRQ-2 タスクの作成（API-2 POST /todos）。作成したタスクを一覧の末尾に足す
  async function handleAdd(todoTitle: string) {
    try {
      const { data, error } = await client.POST("/todos", { body: { todoTitle } });
      if (error) {
        setErrorMessage(error.message);
        return;
      }
      setErrorMessage(null);
      setApiTodos((todos) => [...todos, data]);
    } catch {
      setErrorMessage(FETCH_FAILED_MESSAGE);
    }
  }

  // DRQ-3 タスクの完了状態の更新（API-3 PATCH /todos/{todoId}）。対象を完了にする
  async function handleComplete(id: number) {
    try {
      const { data, error } = await client.PATCH("/todos/{todoId}", {
        params: { path: { todoId: id } },
        body: { todoCompleted: true },
      });
      if (error) {
        setErrorMessage(error.message);
        return;
      }
      setErrorMessage(null);
      setApiTodos((todos) => todos.map((todo) => (todo.todoId === id ? data : todo)));
    } catch {
      setErrorMessage(FETCH_FAILED_MESSAGE);
    }
  }

  // DRQ-4 タスクの削除（API-4 DELETE /todos/{todoId}）。対象を一覧から外す
  async function handleDelete(id: number) {
    try {
      const { error } = await client.DELETE("/todos/{todoId}", {
        params: { path: { todoId: id } },
      });
      if (error) {
        setErrorMessage(error.message);
        return;
      }
      setErrorMessage(null);
      setApiTodos((todos) => todos.filter((todo) => todo.todoId !== id));
    } catch {
      setErrorMessage(FETCH_FAILED_MESSAGE);
    }
  }

  return (
    <TaskListView
      todos={apiTodos.map(toRow)}
      onAdd={handleAdd}
      onComplete={handleComplete}
      onDelete={handleDelete}
      errorMessage={errorMessage}
    />
  );
}
