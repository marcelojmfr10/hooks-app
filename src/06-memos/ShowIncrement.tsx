import { memo } from "react";

interface ShowIncrementProps {
  increment: (value: number) => void;
}

export const ShowIncrement = memo(({ increment }: ShowIncrementProps) => {
  console.log("me volví a generar :(");
  return (
    <button
      className="btn btn-primary"
      onClick={() => {
        increment(5);
      }}
    >
      Incrementar
    </button>
  );
});
