class Obstaculo {

  constructor(distancia, imagen) {

    this.distancia = distancia;

    this.imagen = imagen;


    this.alto = 65;

    

    this.ancho =
      this.imagen.width * (this.alto / this.imagen.height);

    // Posición apoyada en el piso.

    this.y = 400 - 20 - this.alto;
  }


  dibujar(xPantalla) {

    image(this.imagen, xPantalla, this.y, this.ancho, this.alto);
  }
}
