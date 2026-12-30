class Chicken extends MovableObject {
  /*scale = 0.8;
  width = 80 * this.scale;
  height = 70 * this.scale;
  y = 360; // Adjust y so they walk on the ground
*/
  currentImage = 0;

  IMAGES_WALKING = [
    "img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
    "img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
    "img/3_enemies_chicken/chicken_normal/1_walk/3_w.png",
  ];

  constructor() {
    super().loadImage("img/3_enemies_chicken/chicken_normal/1_walk/1_w.png");

    let scale = 0.8 + Math.random() * 0.5;
    this.width = 80 * scale;
    this.height = 70 * scale;
    this.y = 430 - this.height;
    this.x = 200 + Math.random() * 500;

    this.loadImages(this.IMAGES_WALKING);
    this.speed = 0.15 + Math.random() * 0.5;
    this.animate();
  }

  animate() {
    this.moveLeft();

    setInterval(() => {
      this.playAnimation(this.IMAGES_WALKING);
    }, 200);
  }
}