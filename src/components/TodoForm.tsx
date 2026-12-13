import { type FormEvent, useState } from "react";
import { designVar, part } from "../mock/design/parts.ts";

type Props = {
  onAdd: (todoTitle: string) => void;
};

/** タスク名を入力してタスクを追加するフォーム（SCR-1 の入力領域） */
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
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", alignItems: "flex-end", gap: designVar("space.sm") }}
    >
      <label style={{ display: "flex", flexDirection: "column", gap: designVar("space.xs") }}>
        タスク名
        <input
          type="text"
          className={part("文字の入力")}
          value={todoTitle}
          onChange={(event) => setTodoTitle(event.target.value)}
        />
      </label>
      <button type="submit" className={part("主な操作")}>
        追加
      </button>
    </form>
  );
}
