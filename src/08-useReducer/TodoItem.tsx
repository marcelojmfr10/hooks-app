import type { Todo } from "./todoReducer";

interface TodoItemProps {
  todo: Todo;
  onDeleteTodo: (id: Todo["id"]) => void;
  onToggleTodo: (id: Todo["id"]) => void;
}

export const TodoItem = ({
  todo,
  onDeleteTodo,
  onToggleTodo,
}: TodoItemProps) => {
  return (
    <li className="list-group-item d-flex justify-content-between">
      <span
        aria-label="span"
        onClick={() => onToggleTodo(todo.id)}
        className={`align-self-center ${todo.done ? "text-decoration-line-through" : ""}`}
      >
        {todo.description}
      </span>
      <button className="btn btn-danger" onClick={() => onDeleteTodo(todo.id)}>
        Borrar
      </button>
    </li>
  );
};
