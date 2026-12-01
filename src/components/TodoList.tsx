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

/** 登録済みのタスクを一覧で表示し、各タスクの完了と削除を行う */
export function TodoList({ todos, onComplete, onDelete }: Props) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.todoCompleted}
              onChange={() => onComplete(todo.id)}
            />
            <span>{todo.todoTitle}</span>
          </label>
          <button type="button" onClick={() => onDelete(todo.id)}>
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
