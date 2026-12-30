let canvas;
let world;
let keyboard = new Keyboard();

function init() {
  //console.log("Init function started"); // 👈 Agregá esto
  canvas = document.getElementById("canvas");
  world = new World(canvas, keyboard);

  console.log("My Character is", world.character);
}
 
window.addEventListener("keydown", (event) => {
  if (event.keyCode == 39) {
    // Right arrow
    keyboard.RIGHT = true;
  }
  if (event.keyCode == 37) {
    // Left arrow
    keyboard.LEFT = true;
  }
  if (event.keyCode == 38) {
    // Up arrow
    keyboard.UP = true;
  }
  if (event.keyCode == 40) {
    // Down arrow
    keyboard.DOWN = true;
  }
  if (event.keyCode == 32) {
    // Spacebar
    keyboard.SPACE = true;
  }
});

window.addEventListener("keyup", (event) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = false;
  }
  if (event.keyCode == 37) {
    keyboard.LEFT = false;
  }
  if (event.keyCode == 38) {
    keyboard.UP = false;
  }
  if (event.keyCode == 40) {
    keyboard.DOWN = false;
  }
  if (event.keyCode == 32) {
    keyboard.SPACE = false;
  }
});