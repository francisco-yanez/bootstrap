class Fondo {

  constructor() {

    this.escenarios = [escenario1, escenario2, escenario3, escenario4, escenario5];

    this.desplazamiento = 0;

    this.ancho = 800;
    this.alto = 400;
  }

  actualizar(distancia) {

    this.desplazamiento = distancia;
  }


  dibujar() {


    let distanciaMaxima =
      (this.escenarios.length - 1) * this.ancho;

    

    let desplazamientoFinal = constrain(this.desplazamiento, 0, distanciaMaxima);

    // DIBUJAR TODOS LOS ESCENARIOS

    for (let i = 0; i < this.escenarios.length; i++) {

      let x =
        i * this.ancho - desplazamientoFinal;

      image(this.escenarios[i], x, 0, this.ancho, this.alto);
    }
  }


  // REINICIAR FONDO

  reiniciar() {

    this.desplazamiento = 0;
  }
}
