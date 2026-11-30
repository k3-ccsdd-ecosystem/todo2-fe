import { type FormEvent, useState } from "react";

type Props = {
  onAdd: (todoTitle: string) => void;
};

/** タスク名を入力してタスクを追加するフォーム */
export function TodoForm({ onAdd }: Props) {
  const [todoTitle, setTodoTitle] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (todoTitle.trim() === "") {
      return;
    }
    onAdd(todoTitle);
    setTodoTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        タスク名
        <input
          type="text"
          value={todoTitle}
          onChange={(event) => setTodoTitle(event.target.value)}
        />
      </label>
      <button type="submit">追加</button>
    </form>
  );
}
