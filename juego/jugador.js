class Jugador {

  constructor(nombre, parado, correr, victoria, derrota, salto) {

    this.nombre = nombre;

    this.parado = parado;
    this.correr = correr;
    this.victoria = victoria;
    this.derrota = derrota;
    this.saltoImagen = salto;

    this.x = 150;
    this.y = 265;

    this.ancho = 112;
    this.alto = 112;

    this.corriendo = false;

    this.velocidadAnimacion = 8;
    this.frame = 0;

    this.saltando = false;
    this.velocidadY = 0;

    this.gravedad = 1500;
    this.impulsoSalto = -620;

    this.yInicial = 265;

    this.tiempoSalto = 0;
    this.frameSalto = 0;
  }


  actualizar(avanzar) {

    this.corriendo = avanzar;

    // ANIMACIÓN DE CORRER

    if (this.corriendo && !this.saltando) {

      this.frame =
        floor(frameCount / this.velocidadAnimacion) % 6;
    }

    // SALTO

    if (this.saltando) {

      let delta = deltaTime / 1000;

      this.velocidadY += this.gravedad * delta;

      this.y += this.velocidadY * delta;

      this.tiempoSalto += deltaTime;

      this.frameSalto = floor(this.tiempoSalto / 95);

      if (this.frameSalto >= 7) {
        this.frameSalto = 6;
      }

      // REGRESAR AL PISO

      if (this.y >= this.yInicial) {

        this.y = this.yInicial;

        this.saltando = false;
        this.velocidadY = 0;
        this.tiempoSalto = 0;
      }
    }
  }


  saltar() {

    if (!this.saltando) {

      this.saltando = true;

      this.velocidadY = this.impulsoSalto;

      this.tiempoSalto = 0;
      this.frameSalto = 0;
    }
  }


  dibujar() {

    // SALTANDO

    if (this.saltando) {

      let anchoFrame = this.saltoImagen.width / 7;

      image(this.saltoImagen, this.x, this.y, this.ancho, this.alto, this.frameSalto * anchoFrame, 0, anchoFrame, this.saltoImagen.height);
    }

    // CORRIENDO

    else if (this.corriendo) {

      let anchoFrame = this.correr.width / 6;

      image(this.correr, this.x, this.y, this.ancho, this.alto, this.frame * anchoFrame, 0, anchoFrame, this.correr.height);
    }

    // PARADO

    else {

      let anchoFrame = this.parado.width / 2;

      let frameParado = floor(frameCount / 30) % 2;

      image(this.parado, this.x, this.y, this.ancho, this.alto, frameParado * anchoFrame, 0, anchoFrame, this.parado.height);
    }
  }


  dibujarVictoria() {

    image(this.victoria, 300, 150, 200, 200);
  }


  dibujarDerrota() {

    let anchoFrame = this.derrota.width / 4;

    let frameDerrota =
      floor(frameCount / 10) % 4;

    image(this.derrota, 300, 150, 200, 200, frameDerrota * anchoFrame, 0, anchoFrame, this.derrota.height);
  }


  reiniciar() {

    this.x = 150;
    this.y = this.yInicial;

    this.frame = 0;
    this.frameSalto = 0;

    this.corriendo = false;
    this.saltando = false;

    this.velocidadY = 0;
    this.tiempoSalto = 0;
  }
}
