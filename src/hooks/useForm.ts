import { useState } from "react";

interface InputChangeEvent {
  target: { name: string; value: string };
}

export const useForm = <T extends object>(initialForm: T = {} as T) => {
  const [formState, setFormState] = useState(initialForm);

  // const { username, email, password } = formState;

  const onInputChange = ({ target }: InputChangeEvent) => {
    const { name, value } = target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  const onResetForm = () => {
    setFormState(initialForm);
  };

  return {
    ...formState,
    formState,
    onInputChange,
    onResetForm,
  };
};
