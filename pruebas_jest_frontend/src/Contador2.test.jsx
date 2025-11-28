import { render, screen, fireEvent } from "@testing-library/react";
import Contador from "./contador";

test("Permite incrementar y reiniciar el contador", () => {
    render(<Contador />);

    const valorElemento = screen.getByRole("status");
    const botonIncrementar = screen.getByRole("button", { name: /incrementar/i });
    const botonReiniciar = screen.getByRole("button", { name: /reiniciar/i });

    fireEvent.click(botonIncrementar);
    fireEvent.click(botonIncrementar);

    expect(valorElemento).toHaveTextContent("Valor actual: 2");

    fireEvent.click(botonReiniciar);
    expect(valorElemento).toHaveTextContent("Valor actual: 0");
});
