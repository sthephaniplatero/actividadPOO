class Cuenta {
  public nombre: string;
  public cantidad: number;
  public tipoCuenta: string;
  public numeroCuenta: number;

  constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: number) {
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.tipoCuenta = tipoCuenta;
    this.numeroCuenta = numeroCuenta;
  }
}
