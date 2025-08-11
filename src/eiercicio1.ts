class CabeceraPagina {
  private color: string = "";
  private titulo: string = "";
  private fuente: string = "";
  private alineacion: "left" | "center" | "right" = "left";

  constructor(titulo: string, color: string = "azul") {
    this.titulo = titulo;
    this.color = color;
  }

  obtenerPropiedades() {
    console.log(`Título: ${this.titulo}, Color: ${this.color}`);
  }

  definirAlineacion(alineacion: "left" | "center" | "right") {
    this.alineacion = alineacion;
    console.log(`Alineación definida a ${this.alineacion}`);
  }

  imprimir() {
    console.log(`Mostrando cabecera: "${this.titulo}" en color ${this.color}`);
  }
}

const p = new CabeceraPagina("Sthephani", "rojo");
p.imprimir();
p.definirAlineacion("center");
p.obtenerPropiedades();




