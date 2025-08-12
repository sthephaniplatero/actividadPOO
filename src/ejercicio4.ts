class Cuenta {
  private nombre: string;
  private saldo: number = 0;
  private tipoCuenta: string;
  private numeroCuenta: string;

  constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string) {
    this.nombre = nombre;
    this.tipoCuenta = tipoCuenta;
    this.numeroCuenta = numeroCuenta;
    this.saldo = 0;
    this.depositar(cantidad);
  }

  depositar(cantidad: number): string {
    if (cantidad < 5) {
      return "El valor a depositar debe ser mayor a $5.00";
    } else {
      this.saldo += cantidad;
      return `Se ha depositado correctamente $${cantidad.toFixed(2)}.`;
    }
  }

  retirar(valor: number): string {
    if (valor < 5) {
      return "El valor a retirar debe ser mayor a $5.00";
    }

    if (valor > this.saldo) {
      return "No hay suficiente saldo en la cuenta.";
    }

    this.saldo -= valor;
    return `Se ha retirado $${valor.toFixed(2)}. Saldo restante: $${this.saldo.toFixed(2)}.`;
  }

  mostrarDatos(): string {
    return `
      <p><strong>Nombre:</strong> ${this.nombre}</p>
      <p><strong>Tipo de cuenta:</strong> ${this.tipoCuenta}</p>
      <p><strong>Número de cuenta:</strong> ${this.numeroCuenta}</p>
      <p><strong>Saldo actual:</strong> $${this.saldo.toFixed(2)}</p>
    `;
  }
}

// Instancias y elementos DOM
const cuenta = new Cuenta("Sthephani Platero", 10, "Ahorros", "123456789");

const datosDiv = document.getElementById("datosCuenta") as HTMLDivElement;
const mensajeDiv = document.getElementById("mensajes") as HTMLDivElement;

const inputDepositar = document.getElementById("depositarInput") as HTMLInputElement;
const btnDepositar = document.getElementById("btnDepositar") as HTMLButtonElement;

const inputRetirar = document.getElementById("retirarInput") as HTMLInputElement;
const btnRetirar = document.getElementById("btnRetirar") as HTMLButtonElement;

function actualizarDatos() {
  datosDiv.innerHTML = cuenta.mostrarDatos();
  mensajeDiv.classList.add("d-none");
  mensajeDiv.textContent = "";
}

function mostrarMensaje(texto: string, tipo: "success" | "danger" | "warning") {
  mensajeDiv.textContent = texto;
  mensajeDiv.className = `alert alert-${tipo}`;
  mensajeDiv.classList.remove("d-none");
}

btnDepositar.addEventListener("click", () => {
  const cantidad = parseFloat(inputDepositar.value);
  if (isNaN(cantidad) || cantidad <= 0) {
    mostrarMensaje("Ingresa una cantidad válida para depositar.", "warning");
    return;
  }
  const mensaje = cuenta.depositar(cantidad);
  mostrarMensaje(mensaje, mensaje.includes("correctamente") ? "success" : "danger");
  actualizarDatos();
  inputDepositar.value = "";
});

btnRetirar.addEventListener("click", () => {
  const cantidad = parseFloat(inputRetirar.value);
  if (isNaN(cantidad) || cantidad <= 0) {
    mostrarMensaje("Ingresa una cantidad válida para retirar.", "warning");
    return;
  }
  const mensaje = cuenta.retirar(cantidad);
  mostrarMensaje(mensaje, mensaje.includes("retirado") ? "success" : "danger");
  actualizarDatos();
  inputRetirar.value = "";
});

// Mostrar datos iniciales al cargar
actualizarDatos();
