class Meta {

  constructor(distancia) {
    this.distancia = distancia;
  }
}


class PantallaFinal {

  constructor() {
    this.x = 0;
  }

  dibujarVictoria(personaje, fondo) {

    background(20, 30, 45);

    personaje.dibujarVictoria();

    fill(255);
    textAlign(CENTER);

    textSize(36);
    text("¡LLEGASTE!", 400, 80);

    textSize(20);
    text("¡Francisco llegó a cursar!", 400, 125);
  }

  dibujarDerrota(personaje) {

    background(20, 30, 45);

    personaje.dibujarDerrota();

    fill(255);
    textAlign(CENTER);

    textSize(36);
    text("¡SE TERMINÓ EL TIEMPO!", 400, 80);

    textSize(20);
    text("Francisco no llegó a cursar.", 400, 125);
  }
}
