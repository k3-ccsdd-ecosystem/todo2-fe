import { useEffect, useState } from "react";
import { client } from "../api/client.ts";
import type { components } from "../api/schema.d.ts";
import { TodoForm } from "../components/TodoForm.tsx";
import { type Todo, TodoList } from "../components/TodoList.tsx";

/** API が返すタスク（todoId を持つ） */
type ApiTodo = components["schemas"]["Todo"];

/** 通信に失敗したときに表示する既定のメッセージ（エラー応答の message が無いとき） */
const FETCH_FAILED_MESSAGE = "通信に失敗しました";

/** API のタスクを、一覧に渡す行（todoId を一覧内の識別子 id にする）に変換する */
function toRow(todo: ApiTodo): Todo {
  return { id: todo.todoId, todoTitle: todo.todoTitle, todoCompleted: todo.todoCompleted };
}

/** SCR-1 タスク一覧。登録済みのタスクの一覧表示と、タスクの追加・完了・削除を API で行う */
export function TaskListScreen() {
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
    <>
      <TodoForm onAdd={handleAdd} />
      {errorMessage !== null && <p role="alert">{errorMessage}</p>}
      <TodoList todos={apiTodos.map(toRow)} onComplete={handleComplete} onDelete={handleDelete} />
    </>
  );
}
