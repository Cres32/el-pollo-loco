class Character extends MovableObject {
  /*width = 120;
  height = 240; // Double the width keeps a natural vertical proportion
  y = 180; // Adjust y so Pepe's feet stay on the ground
*/

  scale = 1.4;
  width = 100 * this.scale;
  height = 200 * this.scale;
  y = 150;
  speed = 5;

  IMAGES_WALKING = [
    "img/2_character_pepe/2_walk/W-21.png",
    "img/2_character_pepe/2_walk/W-22.png",
    "img/2_character_pepe/2_walk/W-23.png",
    "img/2_character_pepe/2_walk/W-24.png",
    "img/2_character_pepe/2_walk/W-25.png",
    "img/2_character_pepe/2_walk/W-26.png",
  ];

  currentImage = 0;
  world;

  constructor() {
    super();
    this.loadImage("img/2_character_pepe/2_walk/W-21.png");

    this.loadImages(this.IMAGES_WALKING);

    this.animate();
  }

  animate() {
    setInterval(() => {
      if (!this.world || !this.world.keyboard) {
        return;
      }

      if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x) {
        this.x += this.speed;
        this.otherDirection = false;
      }

      if (this.world.keyboard.LEFT && this.x > 0) {
        this.x -= this.speed;
        this.otherDirection = true;
      }

      this.world.camera_x = -this.x + 100;
    }, 1000 / 60);

    setInterval(() => {
      if (
        this.world &&
        this.world.keyboard &&
        (this.world.keyboard.RIGHT || this.world.keyboard.LEFT)
      ) {
        this.playAnimation(this.IMAGES_WALKING);
      }
    }, 50);
  }

  jump() {
    console.log("Jumping");
  }
}
/*
  animate() {
    setInterval(() => {
      if (!this.world || !this.world.keyboard) return;

      if (this.world.keyboard.RIGHT) {
        this.moveRight();
        this.otherDirection = false;
      }

      if (this.world.keyboard.LEFT && this.x > 0) {
        this.moveLeft();
        this.otherDirection = true;
      }
    }, 1000 / 60);

    setInterval(() => {
      if (!this.world || !this.world.keyboard) return;

      if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {
        const i = this.currentImage % this.IMAGES_WALKING.length;
        const path = this.IMAGES_WALKING[i];
        this.img = this.imageCache[path];
        this.currentImage++;
      }
    }, 120);
  }
  */