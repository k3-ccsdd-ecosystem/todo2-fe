import { designVar, part } from "../mock/design/parts.ts";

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
          {/* 完了操作（選ぶ入力）。タスク名をラベルにし、完了済みならチェックが入る */}
          <label
            style={{ display: "flex", alignItems: "center", gap: designVar("space.sm"), flex: 1 }}
          >
            <input
              type="checkbox"
              className={part("選ぶ入力")}
              checked={todo.todoCompleted}
              onChange={() => onComplete(todo.id)}
            />
            {/* タスク一覧。完了済みならタスク名に取り消し線を引く */}
            <span style={todo.todoCompleted ? { textDecoration: "line-through" } : undefined}>
              {todo.todoTitle}
            </span>
          </label>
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
