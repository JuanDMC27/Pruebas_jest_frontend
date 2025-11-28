import { useState } from 'react';

function LoginForm({ onSubmit }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const isFormValid = username.length > 0 && password.length > 0;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
        onSubmit({ username, password });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor="username-input">Nombre de Usuario</label>
            <input
            id="username-input"
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            role="textbox"
            />
        </div>

        <div>
            <label htmlFor="password-input">Contraseña</label>
            <input
            id="password-input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            role="textbox"
            />
        </div>

        <button type="submit" disabled={!isFormValid}>
            Iniciar Sesión
        </button>
        </form>
    );
}

export default LoginForm;
