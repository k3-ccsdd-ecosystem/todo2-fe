import { part } from "../mock/design/parts.ts";

/** 一覧に表示するタスク（id は一覧内で一意な識別子） */
export type Todo = {
  id: number;
  todoTitle: string;
  todoCompleted: boolean;
};

type Props = {
  todos: readonly Todo[];
  onComplete: (id: number) => void;
  onDelete: (id: number) => void;
};

/** 登録済みのタスクを一覧で表示し、各タスクの完了と削除を行う（SCR-1 の一覧領域） */
export function TodoList({ todos, onComplete, onDelete }: Props) {
  return (
    <ul style={{ margin: 0, padding: 0 }}>
      {todos.map((todo) => (
        <li key={todo.id} className={part("一覧の行")}>
          <span style={{ flex: 1 }}>{todo.todoTitle}</span>
          <button
            type="button"
            className={part("ほかの操作")}
            aria-pressed={todo.todoCompleted}
            disabled={todo.todoCompleted}
            onClick={() => onComplete(todo.id)}
          >
            完了
          </button>
          <button
            type="button"
            className={part("注意を要する操作")}
            onClick={() => onDelete(todo.id)}
          >
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
