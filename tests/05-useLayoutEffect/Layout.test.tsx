import { render, screen } from "@testing-library/react";
import { Layout } from "../../src/05-useLayoutEffect/Layout";
import { useFetch } from "../../src/hooks/useFetch";

jest.mock("../../src/hooks/useFetch");

describe("Pruebas en Layout", () => {
  test("Debe de mostrar el mensaje de carga", () => {
    jest.mocked(useFetch).mockReturnValue({
      data: null,
      isLoading: true,
      hasError: false,
    });

    render(<Layout />);

    expect(screen.getByText("Cargando")).toBeTruthy();
  });

  test("Debe de mostrar el pokemon", () => {
    jest.mocked(useFetch).mockReturnValue({
      data: {
        name: "bulbasaur",
        sprites: {
          front_default: "https://pokemon/1.png",
          front_shiny: "https://pokemon/2.png",
          back_default: "https://pokemon/3.png",
          back_shiny: "https://pokemon/4.png",
        },
      },
      isLoading: false,
      hasError: false,
    });

    render(<Layout />);

    expect(screen.getByRole("heading", { name: "#1 - bulbasaur" })).toBeTruthy();
    expect(screen.getAllByRole("img").length).toBe(4);
  });

  test("No debe de fallar si la petición termina con error", () => {
    jest.mocked(useFetch).mockReturnValue({
      data: null,
      isLoading: false,
      hasError: true,
    });

    render(<Layout />);

    expect(screen.queryByText("Cargando")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeTruthy();
  });
});
