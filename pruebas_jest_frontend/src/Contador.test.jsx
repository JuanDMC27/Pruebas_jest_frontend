import { render, screen } from "@testing-library/react";
import Contador from "./contador";

test("El componente renderiza el valor inicial y los botones", () => {
    render(<Contador />);

    const valorElemento = screen.getByText("Valor actual: 0");
    expect(valorElemento).toBeInTheDocument();

    const botonIncrementar = screen.getByRole("button", { name: /incrementar/i });
    const botonReiniciar = screen.getByRole("button", { name: /reiniciar/i });

    expect(botonIncrementar).toBeInTheDocument();
    expect(botonReiniciar).toBeInTheDocument();
});
