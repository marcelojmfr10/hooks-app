import { useEffect, useReducer } from "react";
import {
  todoReducer,
  type Todo,
  type TodoAction,
} from "../08-useReducer/todoReducer";

const init = (): Todo[] =>
  JSON.parse(localStorage.getItem("todos") ?? "null") || [];

export const useTodo = () => {
  const [todos, dispatch] = useReducer(todoReducer, [], init);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleNewTodo = (todo: Todo) => {
    // console.log({ todo });
    const action: TodoAction = {
      type: "[TODO] Add Todo",
      payload: todo,
    };

    dispatch(action);
  };

  const handleDeleteTodo = (id: Todo["id"]) => {
    dispatch({
      type: "[TODO] Remove Todo",
      payload: id,
    });
  };

  const handleToggleTodo = (id: Todo["id"]) => {
    dispatch({
      type: "[TODO] Toggle Todo",
      payload: id,
    });
  };

  return {
    todos,
    handleNewTodo,
    handleDeleteTodo,
    handleToggleTodo,
    todosCount: todos.length,
    pendingTodosCount: todos.filter((todo) => !todo.done).length,
  };
};
