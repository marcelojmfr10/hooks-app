import { TodoItem } from "./TodoItem";
import type { Todo } from "./todoReducer";

interface TodoListProps {
  todos?: Todo[];
  onDeleteTodo: (id: Todo["id"]) => void;
  onToggleTodo: (id: Todo["id"]) => void;
}

export const TodoList = ({
  todos = [],
  onDeleteTodo,
  onToggleTodo,
}: TodoListProps) => {
  return (
    <ul className="list-group">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDeleteTodo={(id) => onDeleteTodo(id)}
          onToggleTodo={onToggleTodo}
        />
      ))}
    </ul>
  );
};
