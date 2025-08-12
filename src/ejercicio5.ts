// TypeScript
class Persona {
  nombrep: string;
  apellidop: string;
  direccionp: string;
  telefonop: string;
  edadp: number;

  constructor(nombrep: string, apellidop: string, direccionp: string, telefonop: string, edadp: number) {
    this.nombrep = nombrep;
    this.apellidop = apellidop;
    this.direccionp = direccionp;
    this.telefonop = telefonop;
    this.edadp = edadp;
  }

  mayorEdad() {
    return this.edadp < 18
      ? "No puedes ingresar, eres menor de edad"
      : "Eres mayor de edad, puedes ingresar";
  }

  mostrarInfo() {
    return `
      <p><strong>Nombre:</strong> ${this.nombrep} ${this.apellidop}</p>
      <p><strong>Dirección:</strong> ${this.direccionp}</p>
      <p><strong>Teléfono:</strong> ${this.telefonop}</p>
      <p><strong>Edad:</strong> ${this.edadp}</p>
    `;
  }
}

class Empleado extends Persona {
  sueldop: number;

  constructor(nombrep:string, apellidop: string, direccionp: string, telefonop: string, edadp: number, sueldop: number) {
    super(nombrep, apellidop, direccionp, telefonop, edadp);
    this.sueldop = sueldop; 
  }

  cargarSueldo(nuevoSueldo:number) {
    this.sueldop = nuevoSueldo;
  }

  imprimirSueldo() {
    return `El sueldo es $${this.sueldop.toFixed(2)}`;
  }
}

const empleado1 = new Empleado(
  "Sthephani",
  "Platero",
  "Colonia Guayacán, San Salvador",
  "6305-2586",
  26,
  900
);

const infoDiv = document.getElementById("info")!;
const sueldoDiv = document.getElementById("sueldo")!;
const mensajeDiv1 = document.getElementById("mensaje")!;

function actualizarVista() {
  infoDiv.innerHTML = empleado1.mostrarInfo();
  sueldoDiv.textContent = empleado1.imprimirSueldo();
  mensajeDiv.textContent = empleado1.mayorEdad();

  if (empleado1.edadp < 18) {
    mensajeDiv.classList.remove("alert-success");
    mensajeDiv.classList.add("alert-danger");
  } else {
    mensajeDiv.classList.remove("alert-danger");
    mensajeDiv.classList.add("alert-success");
  }
  mensajeDiv.classList.remove("d-none");
}

// Mostrar datos iniciales
actualizarVista();
