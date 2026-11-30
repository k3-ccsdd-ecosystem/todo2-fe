import { useState } from "react";
import mockData from "../../docs/03-ui/mock-data/SCR-1.json";
import { TodoForm } from "../components/TodoForm.tsx";
import { type Todo, TodoList } from "../components/TodoList.tsx";
import { MockStatePicker } from "../mock/MockStatePicker.tsx";
import { useMockState } from "../mock/useMockState.ts";

type MockTodo = { todoTitle: string; todoCompleted: boolean };

/** モックデータの状態の行の並び（todos）を、一覧の初期タスクに変換する */
function toTodos(mockTodos: readonly MockTodo[]): Todo[] {
  return mockTodos.map((mockTodo, index) => ({
    id: index,
    todoTitle: mockTodo.todoTitle,
    todoCompleted: mockTodo.todoCompleted,
  }));
}

/** SCR-1 タスク一覧。登録済みのタスクの一覧表示と、タスクの追加・完了・削除を行う */
export function TaskListScreen() {
  const mock = useMockState(mockData);
  const [selectedState, setSelectedState] = useState(mock.state);
  const [todos, setTodos] = useState<Todo[]>(() => toTodos(mock.values.todos));
  const [nextId, setNextId] = useState(mock.values.todos.length);

  // 評価者がモックの状態を切り替えたら、その状態の表示データで一覧をやり直す
  if (selectedState !== mock.state) {
    setSelectedState(mock.state);
    setTodos(toTodos(mock.values.todos));
    setNextId(mock.values.todos.length);
  }

  function handleAdd(todoTitle: string) {
    setTodos([...todos, { id: nextId, todoTitle, todoCompleted: false }]);
    setNextId(nextId + 1);
  }

  function handleComplete(id: number) {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, todoCompleted: true } : todo)));
  }

  function handleDelete(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <>
      <MockStatePicker names={mock.names} value={mock.state} onChange={mock.setState} />
      <TodoForm onAdd={handleAdd} />
      <TodoList todos={todos} onComplete={handleComplete} onDelete={handleDelete} />
    </>
  );
}
