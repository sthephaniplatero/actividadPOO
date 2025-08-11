class Cancion{
    
    public titulo: string;
    public genero: string;
    private autor: string = "";

    constructor(titulo: string, genero: string, autor: string){
        this.titulo = titulo;
        this.genero = genero;
        this.autor = autor;
    }

    getAutor(): string{
        return this.autor;
    }

    setAutor(nombreAutor: string){
        this.autor = nombreAutor;
    }
   

      getResumenHTML(): string {
    return `
      <div class="cancion">
        <div class="titulo">🎵 ${this.titulo} | (${this.genero}) | ${this.autor} 🎵</div>
      </div>
    `;
  } 
}

class ListaCanciones{ 
    private canciones: Cancion[] = [];

    agregarCanciones(cancion: Cancion): void{
        this.canciones.push(cancion);
    }


mostrarEnHTML(containerId: string): void {
    const contenedor = document.getElementById(containerId);
    if (contenedor){
        contenedor.innerHTML = this.canciones.map(c => c.getResumenHTML()).join("");
    
    }
}

}

const playlist = new ListaCanciones();
playlist.agregarCanciones(new Cancion("Somos tal para cual","Salsa","Gilberto Santa Rosa"))
playlist.agregarCanciones(new Cancion("Welcome to the jungle","Rock","Gun's and Roses"))
playlist.agregarCanciones(new Cancion("Black Parade","Rock","My Chemical Romance"))
playlist.mostrarEnHTML("lista-canciones");


