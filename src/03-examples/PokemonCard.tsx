import { useLayoutEffect, useRef, useState } from "react";

interface PokemonCardProps {
  id: number;
  name: string;
  sprites?: (string | null)[];
}

export const PokemonCard = ({ id, name, sprites = [] }: PokemonCardProps) => {
  const h2Ref = useRef<HTMLHeadingElement>(null);

  const [boxSize, setBoxSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const { height, width } = h2Ref.current!.getBoundingClientRect();
    // console.log({height, width});
    setBoxSize({ height, width });
  }, [name]);

  return (
    <section style={{ height: 200, display: "flex", flexDirection: "row" }}>
      <h2 ref={h2Ref} className="text-capitalize">
        #{id} - {name}
      </h2>

      {/* Imágenes*/}
      <div>
        {sprites.map((sprite, index) => (
          <img key={sprite} src={sprite ?? undefined} alt={name} />
        ))}
      </div>

      <pre>{JSON.stringify(boxSize)}</pre>
    </section>
  );
};
