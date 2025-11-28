import { useState } from "react";

function Contador() {
    const [contador, setContador] = useState(0);

    return (
        <div>
        <h1 role="status">Valor actual: {contador}</h1>

        <button onClick={() => setContador(c => c + 1)}>
            Incrementar
        </button>

        <button onClick={() => setContador(0)}>
            Reiniciar
        </button>
        </div>
    );
}

export default Contador;
