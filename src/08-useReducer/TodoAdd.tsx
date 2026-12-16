import type { FormEvent } from "react";
import { useForm } from "../hooks/useForm";
import type { Todo } from "./todoReducer";

interface TodoAddProps {
  onNewTodo: (todo: Todo) => void;
}

export const TodoAdd = ({ onNewTodo }: TodoAddProps) => {
  const { description, onInputChange, onResetForm } = useForm({
    description: "",
  });

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (description.length <= 1) return;
    const newTodo: Todo = {
      id: new Date().getTime(),
      done: false,
      description,
    };

    onNewTodo(newTodo);
    onResetForm();
  };

  return (
    <form onSubmit={onFormSubmit}>
      <input
        name="description"
        type="text"
        placeholder="¿Qué hay que hacer?"
        className="form-control"
        value={description}
        onChange={onInputChange}
      />

      <button type="submit" className="btn btn-outline-primary mt-1">
        Agregar
      </button>
    </form>
  );
};
