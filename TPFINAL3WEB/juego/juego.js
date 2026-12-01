class Juego {

  constructor() {

    this.personaje = new Jugador("Francisco", franParado, franCorrer, franVictoria, franDerrota, franSalto);

    this.fondo = new Fondo();
    this.meta = new Meta(3200);
    this.pantallaFinal = new PantallaFinal();

    this.estado = "inicio";

    this.distancia = 0;
    this.velocidad = 135;

    this.tiempoLimite = 30000;
    this.tiempoInicio = 0;
    this.tiempoRestante = this.tiempoLimite;

    this.avanzar = false;

    // OBSTÁCULOS

    this.obstaculosJuego = [];

    this.proximaDistanciaObstaculo = 650;

    // BOTONES

    this.botonJugar = new Boton(300, 235, 200, 52,"JUGAR", color(255, 190, 75));

    this.botonCreditos = new Boton(300, 305, 200, 45,"CRÉDITOS", color(150, 190, 220));

    this.botonComenzar = new Boton(300, 315, 200, 48,"COMENZAR", color(255, 190, 75));

    this.botonReintentar = new Boton(210, 300, 180, 50, "VOLVER A JUGAR", color(255, 190, 75));

    this.botonMenu = new Boton(415, 300, 170, 50, "MENÚ", color(150, 190, 220));

    this.botonVolver = new Boton(300, 315, 200, 48, "VOLVER", color(150, 190, 220));
  }


  actualizar() {

    if (this.estado != "juego") {
      return;
    }

    let delta = deltaTime / 1000;

    this.tiempoRestante =
      this.tiempoLimite - (millis() - this.tiempoInicio);

    if (this.tiempoRestante <= 0) {

      this.tiempoRestante = 0;

      this.perder();

      return;
    }

    

    this.actualizarObstaculos();


    let bloqueado = this.estaBloqueado();


    let distanciaFinalFondo =
      (this.fondo.escenarios.length - 1) * 800;

    // AVANZAR

    if (this.avanzar && this.distancia < distanciaFinalFondo) {

      if (!bloqueado || this.personaje.saltando) {

        this.distancia += this.velocidad * delta;


        this.distancia = constrain(this.distancia, 0, distanciaFinalFondo);
      }
    }

  

    if (this.avanzar && (!bloqueado || this.personaje.saltando)) {
      sonidos.correr();
    }


    this.fondo.actualizar(this.distancia);

    

    this.personaje.actualizar(
      this.avanzar && this.distancia < distanciaFinalFondo
    );

 

    this.actualizarObstaculos();


    if (this.distancia >= this.meta.distancia) {

      this.ganar();
    }
  }


  estaBloqueado() {

   
    if (this.personaje.y < 235) {
      return false;
    }

    for (let obstaculo of this.obstaculosJuego) {

      let x = 150 + (obstaculo.distancia - this.distancia);

      // RANGO DE COLISIÓN DE FRANCISCO

      let jugadorIzquierda = this.personaje.x + 35;

      let jugadorDerecha =
        this.personaje.x + this.personaje.ancho - 35;

      // RANGO DE COLISIÓN DEL OBSTÁCULO

      let obstaculoIzquierda = x + 20;

      let obstaculoDerecha =
        x + obstaculo.ancho - 20;

      if (jugadorDerecha > obstaculoIzquierda && jugadorIzquierda < obstaculoDerecha) {

        return true;
      }
    }

    return false;
  }

  // GENERAR Y ACTUALIZAR OBSTÁCULOS

  actualizarObstaculos() {

    if (this.estado != "juego") {
      return;
    }

    // DISTANCIA FINAL DEL FONDO

    let distanciaFinalFondo =
      (this.fondo.escenarios.length - 1) * 800;

    // NO GENERAR OBSTÁCULOS EN LA FACULTAD

    if (this.distancia >= distanciaFinalFondo) {
      return;
    }

    // GENERAR OBSTÁCULOS CON ANTICIPACIÓN

    if (this.distancia >= this.proximaDistanciaObstaculo - 800) {

      let imagenElegida = random(imagenesObstaculos);

      this.obstaculosJuego.push( new Obstaculo(this.proximaDistanciaObstaculo,imagenElegida));

      // PRÓXIMO OBSTÁCULO

      this.proximaDistanciaObstaculo += random(650, 950);
    }

    // ELIMINAR OBSTÁCULOS QUE QUEDARON ATRÁS

    for (let i = this.obstaculosJuego.length - 1; i >= 0; i--) {

      let obstaculo = this.obstaculosJuego[i];

      let x = 150 + (obstaculo.distancia - this.distancia);

      if (x + obstaculo.ancho < 0) {

        this.obstaculosJuego.splice(i, 1);
      }
    }
  }

  // DIBUJAR OBSTÁCULOS

  dibujarObstaculos() {

    for (let obstaculo of this.obstaculosJuego) {

      let x = 150 + (obstaculo.distancia - this.distancia);

      obstaculo.dibujar(x);
    }
  }

  // DIBUJAR SEGÚN ESTADO

  dibujar() {

    if (this.estado == "inicio") {

      this.dibujarInicio();
    }

    else if (this.estado == "instrucciones") {

      this.dibujarInstrucciones();
    }

    else if (this.estado == "juego") {

      this.dibujarJuego();
    }

    else if (this.estado == "victoria") {

      this.pantallaFinal.dibujarVictoria(
        this.personaje,
        this.fondo
      );

      this.botonReintentar.dibujar();
      this.botonMenu.dibujar();
    }

    else if (this.estado == "derrota") {

      this.pantallaFinal.dibujarDerrota(
        this.personaje
      );

      this.botonReintentar.dibujar();
      this.botonMenu.dibujar();
    }

    else if (this.estado == "creditos") {

      this.dibujarCreditos();
    }
  }

  // MENÚ PRINCIPAL

  dibujarInicio() {

    background(20, 30, 45);

    this.fondo.dibujar();

    fill(255);
    textAlign(CENTER);

    textSize(40);
    text("¡ANDÁ A CURSAR!", 400, 110);

    textSize(20);
    text("Francisco tiene que llegar a la facultad.", 400, 165);

    this.botonJugar.dibujar();
    this.botonCreditos.dibujar();
  }

  // INSTRUCCIONES

  dibujarInstrucciones() {

    background(20, 30, 45);

    this.fondo.dibujar();

    fill(255);
    textAlign(CENTER);

    textSize(32);
    text("INSTRUCCIONES", 400, 85);

    textSize(19);

    text("D o → : avanzar", 400, 145);

    text("ESPACIO : saltar", 400, 185);

    textSize(20);
    
    text("Para superar los obstáculos, avanzá y saltá al mismo tiempo.", 400, 250);

    this.botonComenzar.dibujar();
  }

  // PANTALLA DE JUEGO

  dibujarJuego() {

    this.fondo.dibujar();

    this.dibujarObstaculos();

    this.personaje.dibujar();

    // BARRA DE PROGRESO

    fill(0, 150);
    rect(20, 15, 250, 20);

    fill(255, 190, 75);

    let progreso = map(this.distancia, 0, this.meta.distancia, 0, 250);

    progreso = constrain(progreso, 0, 250);

    rect(20, 15, progreso, 20);

    fill(255);
    textAlign(LEFT);
    textSize(14);

    text("PROGRESO", 20, 50);

    // TIEMPO

    textAlign(RIGHT);
    textSize(22);

    text("Tiempo: " + ceil(this.tiempoRestante / 1000), 780, 35);

    // DISTANCIA

    textSize(16);

    text(floor(this.distancia) + " / " + this.meta.distancia, 780, 60);
  }

  // CRÉDITOS

  dibujarCreditos() {

    background(20, 30, 45);

    fill(255);
    textAlign(CENTER);

    textSize(36);
    text("CRÉDITOS", 400, 90);

    textSize(22);
    text("¡ANDÁ A CURSAR!", 400, 150);

    textSize(18);
    text("Juego realizado por Francisco Yañez", 400, 210);

    text("Legajo: 125705/8", 400, 245);

    this.botonVolver.dibujar();
  }

  // INICIAR PARTIDA

  comenzarPartida() {

    this.estado = "juego";

    this.distancia = 0;

    this.tiempoInicio = millis();

    this.tiempoRestante = this.tiempoLimite;

    this.avanzar = false;

    this.obstaculosJuego = [];

    this.proximaDistanciaObstaculo = 650;

    this.personaje.reiniciar();

    this.fondo.reiniciar();
  }

  // VICTORIA

  ganar() {

    if (this.estado != "juego") {
      return;
    }

    this.estado = "victoria";

    this.avanzar = false;

    sonidos.ganar();
  }

  // DERROTA

  perder() {

    if (this.estado != "juego") {
      return;
    }

    this.estado = "derrota";

    this.avanzar = false;

    sonidos.perder();
  }

  // VOLVER AL MENÚ

  volverMenu() {

    this.estado = "inicio";

    this.avanzar = false;
  }

  // CONTROLES

  teclaPresionada(tecla, codigo) {

    if (this.estado != "juego") {
      return;
    }

    // AVANZAR

    if (tecla == "d" || codigo == RIGHT_ARROW) {

      this.avanzar = true;
    }

    // SALTAR

    if (codigo == 32) {

      this.personaje.saltar();
    }
  }

  teclaSoltada(tecla, codigo) {

    if (tecla == "d" || codigo == RIGHT_ARROW) {

      this.avanzar = false;
    }
  }

  // BOTONES

  mousePresionado(x, y) {

    if (this.estado == "inicio") {

      if (this.botonJugar.presionado(x, y)) {

        sonidos.clic();

        this.estado = "instrucciones";
      }

      if (this.botonCreditos.presionado(x, y)) {

        sonidos.clic();

        this.estado = "creditos";
      }
    }

    else if (this.estado == "instrucciones") {

      if (this.botonComenzar.presionado(x, y)) {

        sonidos.clic();

        this.comenzarPartida();
      }
    }

    else if (this.estado == "victoria" || this.estado == "derrota") {

      if (this.botonReintentar.presionado(x, y)) {

        sonidos.clic();

        this.comenzarPartida();
      }

      if (this.botonMenu.presionado(x, y)) {

        sonidos.clic();

        this.volverMenu();
      }
    }

    else if (this.estado == "creditos") {

      if (this.botonVolver.presionado(x, y)) {

        sonidos.clic();

        this.estado = "inicio";
      }
    }
  }
}

// BOTÓN

class Boton {

  constructor(x, y, ancho, alto, texto, colorBoton) {

    this.x = x;
    this.y = y;

    this.ancho = ancho;
    this.alto = alto;

    this.texto = texto;
    this.colorBoton = colorBoton;
  }

  dibujar() {

    fill(this.colorBoton);
    stroke(255);
    strokeWeight(2);

    rect(this.x, this.y, this.ancho, this.alto, 12);

    noStroke();

    fill(30);
    textAlign(CENTER, CENTER);
    textSize(18);

    text(this.texto,this.x + this.ancho / 2, this.y + this.alto / 2);
  }

  presionado(x, y) {

    return (x > this.x && x < this.x + this.ancho && y > this.y && y < this.y + this.alto);
  }
}
