import mockData from "../../docs/03-ui/mock-data/SCR-1.json";
import { TodoForm } from "../components/TodoForm.tsx";
import { type Todo, TodoList } from "../components/TodoList.tsx";
import { MockStatePicker } from "../mock/MockStatePicker.tsx";
import { useMockState } from "../mock/useMockState.ts";

type MockTodo = { todoTitle: string; todoCompleted: boolean };

/** SCR-1 タスク一覧。登録済みのタスクの一覧表示と、タスクの追加・完了・削除を行う */
export function TaskListScreen() {
  const mock = useMockState(mockData);
  // values は選んだ状態の表示データの写し。操作は setValues で values の行の並び（todos）を変える
  const mockTodos: readonly MockTodo[] = mock.values.todos;
  // 一覧に渡す行。id は行の位置から作る一覧内の一時的なキー（モックデータには無い）
  const todos: Todo[] = mockTodos.map((todo, index) => ({
    id: index,
    todoTitle: todo.todoTitle,
    todoCompleted: todo.todoCompleted,
  }));

  function handleAdd(todoTitle: string) {
    mock.setValues({ todos: [...mockTodos, { todoTitle, todoCompleted: false }] });
  }

  function handleComplete(id: number) {
    mock.setValues({
      todos: mockTodos.map((todo, index) =>
        index === id ? { ...todo, todoCompleted: true } : todo,
      ),
    });
  }

  function handleDelete(id: number) {
    mock.setValues({ todos: mockTodos.filter((_, index) => index !== id) });
  }

  return (
    <>
      <MockStatePicker names={mock.names} value={mock.state} onChange={mock.setState} />
      <TodoForm onAdd={handleAdd} />
      <TodoList todos={todos} onComplete={handleComplete} onDelete={handleDelete} />
    </>
  );
}
