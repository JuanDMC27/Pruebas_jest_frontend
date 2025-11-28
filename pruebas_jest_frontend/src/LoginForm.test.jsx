import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "./LoginForm";

describe("Pruebas del componente LoginForm", () => {

    const mockSubmit = jest.fn();

    beforeEach(() => {
        mockSubmit.mockClear();
    });

    test("El botón de iniciar sesión está deshabilitado inicialmente", () => {
        render(<LoginForm onSubmit={mockSubmit} />);

        const submitButton = screen.getByRole("button", { name: /iniciar sesión/i });
        expect(submitButton).toBeDisabled();
    });

});
