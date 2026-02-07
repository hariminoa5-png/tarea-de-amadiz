import { useState } from "react";

function TablaMultiplicar() {
  const [numero, setNumero] = useState("");

  return (
    <div>
      <h2>Tabla de Multiplicar (hasta el 13)</h2>

      <input
        type="number"
        placeholder="Ingresa un número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />

      {numero !== "" && (
        <ul>
          {Array.from({ length: 13 }, (_, i) => (
            <li key={i}>
              {numero} × {i + 1} = {numero * (i + 1)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TablaMultiplicar;
