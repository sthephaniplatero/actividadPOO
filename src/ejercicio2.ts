class Calculadora {
    sumar(a: number, b: number): number {
        return a + b;
    }

    restar(a: number, b: number): number {
        return a - b;
    }

    multiplicar(a: number, b: number): number {
        return a * b;
    }

    dividir(a: number, b: number): number | string {
        return b !== 0 ? a / b : "Error: división por cero";
    }
}

// Instanciamos la clase
const calc = new Calculadora();

// Capturamos elementos del DOM
const num1Input = document.getElementById("num1") as HTMLInputElement;
const num2Input = document.getElementById("num2") as HTMLInputElement;
const operacionSelect = document.getElementById("operacion") as HTMLSelectElement;
const resultadoDiv = document.getElementById("resultado") as HTMLDivElement;
const calcularBtn = document.getElementById("calcular") as HTMLButtonElement;

// Evento para el botón
calcularBtn.addEventListener("click", () => {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    const operacion = operacionSelect.value;

    let resultado: number | string;

    switch (operacion) {
        case "sumar":
            resultado = calc.sumar(a, b);
            break;
        case "restar":
            resultado = calc.restar(a, b);
            break;
        case "multiplicar":
            resultado = calc.multiplicar(a, b);
            break;
        case "dividir":
            resultado = calc.dividir(a, b);
            break;
        default:
            resultado = "Operación no válida";
    }

    resultadoDiv.textContent = `Resultado: ${resultado}`;
});