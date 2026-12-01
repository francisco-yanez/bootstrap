// FRANCISCO YAÑEZ, 125705/8, COMISION 3.
// https://youtu.be/A18bMDe1Ekg

let escenario1, escenario2, escenario3;
let escenario4, escenario5;

let franParado, franCorrer, franSalto;
let franVictoria, franDerrota;

let imagenesObstaculos = [];

let juego;
let sonidos;

function preload() {

  escenario1 = loadImage("data/escenario1.jpg");
  escenario2 = loadImage("data/escenario2.jpg");
  escenario3 = loadImage("data/escenario3.jpg");
  escenario4 = loadImage("data/escenario4.jpg");
  escenario5 = loadImage("data/escenario5.jpg");

  franParado = loadImage("data/francisco1.png");
  franCorrer = loadImage("data/francisco2.png");
  franSalto = loadImage("data/francisco3.png");

  franVictoria = loadImage("data/franVictoria.png");
  franDerrota = loadImage("data/franDerrota.png");


  imagenesObstaculos[0] = loadImage("data/caja.png");
  imagenesObstaculos[1] = loadImage("data/cajas.png");
  imagenesObstaculos[2] = loadImage("data/cono.png");
  imagenesObstaculos[3] = loadImage("data/barrera.png");
  imagenesObstaculos[4] = loadImage("data/basurero.png");
  imagenesObstaculos[5] = loadImage("data/bolsas.png");
  imagenesObstaculos[6] = loadImage("data/maceta.png");
  
}

function setup() {

  createCanvas(800, 400);

  imageMode(CORNER);
  textFont("Arial");

  sonidos = new Sonidos();

  juego = new Juego();
}

function draw() {

  background(25, 35, 55);

  juego.actualizar();
  juego.dibujar();
}

function keyPressed() {

  juego.teclaPresionada(key, keyCode);

  return false;
}

function keyReleased() {

  juego.teclaSoltada(key, keyCode);

  return false;
}

function mousePressed() {


  sonidos.activar();

  juego.mousePresionado(mouseX, mouseY);

  return false;
}
