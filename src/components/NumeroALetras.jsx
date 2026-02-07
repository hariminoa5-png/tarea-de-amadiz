import { useState } from "react";

function NumeroALetras() {
  const [numero, setNumero] = useState("");
  const [texto, setTexto] = useState("");

  const convertir = (n) => {
    if (n < 1 || n > 1000) return "Número fuera de rango";

    if (n === 1000) return "mil";

    const unidades = [
      "",
      "uno",
      "dos",
      "tres",
      "cuatro",
      "cinco",
      "seis",
      "siete",
      "ocho",
      "nueve",
    ];

    const especiales = {
      10: "diez",
      11: "once",
      12: "doce",
      13: "trece",
      14: "catorce",
      15: "quince",
      16: "dieciséis",
      17: "diecisiete",
      18: "dieciocho",
      19: "diecinueve",
    };

    const decenas = [
      "",
      "",
      "veinte",
      "treinta",
      "cuarenta",
      "cincuenta",
      "sesenta",
      "setenta",
      "ochenta",
      "noventa",
    ];

    const centenas = [
      "",
      "ciento",
      "doscientos",
      "trescientos",
      "cuatrocientos",
      "quinientos",
      "seiscientos",
      "setecientos",
      "ochocientos",
      "novecientos",
    ];

    if (n === 100) return "cien";

    let resultado = "";

    if (n >= 100) {
      const c = Math.floor(n / 100);
      resultado += centenas[c] + " ";
      n = n % 100;
    }

    if (n >= 10 && n <= 19) {
      resultado += especiales[n];
      return resultado.trim();
    }

    if (n >= 20) {
      const d = Math.floor(n / 10);
      const u = n % 10;

      if (d === 2 && u !== 0) {
        resultado += "veinti" + unidades[u];
      } else {
        resultado += decenas[d];
        if (u !== 0) resultado += " y " + unidades[u];
      }

      return resultado.trim();
    }

    if (n > 0) {
      resultado += unidades[n];
    }

    return resultado.trim();
  };

  const manejarCambio = (e) => {
    const valor = Number(e.target.value);
    setNumero(valor);

    if (valor >= 1 && valor <= 1000) {
      setTexto(convertir(valor));
    } else {
      setTexto("");
    }
  };

  return (
    <div>
      <h2>Traductor de Números a Letras</h2>

      <input
        type="number"
        min="1"
        max="1000"
        placeholder="Número del 1 al 1000"
        onChange={manejarCambio}
      />

      {texto && <p><strong>Resultado:</strong> {texto}</p>}
    </div>
  );
}

export default NumeroALetras;
