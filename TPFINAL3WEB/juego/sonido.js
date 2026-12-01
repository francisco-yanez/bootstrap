class Sonidos {

  constructor() {

    this.osc = null;

    this.activado = false;

    this.ultimoSonido = 0;

  }



  activar() {

    if (this.activado) return;


    userStartAudio();


    this.osc = new p5.Oscillator("sine");


    this.osc.start();

    this.osc.amp(0);


    this.activado = true;

  }



  tono(frecuencia, duracion) {

    if (!this.activado || !this.osc) return;


    this.osc.freq(frecuencia);


    this.osc.amp(0.30, 0.01);

    this.osc.amp(0, duracion, 0.02);

  }



  clic() {

    this.tono(520, 0.10);

  }



  correr() {

    if (millis() - this.ultimoSonido > 320) {

      this.tono(230, 0.07);

      this.ultimoSonido = millis();

    }

  }



  ganar() {

    this.tono(880, 0.25);

  }



  perder() {

    this.tono(160, 0.35);

  }

}
