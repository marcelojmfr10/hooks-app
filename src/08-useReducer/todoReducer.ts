export interface Todo {
  id: number;
  description: string;
  done: boolean;
}

export type TodoAction =
  | { type: "[TODO] Add Todo"; payload: Todo }
  | { type: "[TODO] Remove Todo"; payload: Todo["id"] }
  | { type: "[TODO] Toggle Todo"; payload: Todo["id"] };

export const todoReducer = (
  initialState: Todo[] = [],
  action: TodoAction,
): Todo[] => {
  switch (action.type) {
    case "[TODO] Add Todo":
      return [...initialState, action.payload];

    case "[TODO] Remove Todo":
      return initialState.filter((todo) => todo.id !== action.payload);

    case "[TODO] Toggle Todo":
      return initialState.map((todo) =>
        todo.id === action.payload ? { ...todo, done: !todo.done } : todo,
      );

    default:
      return initialState;
  }
};
