class BackgroundObject extends MovableObject {

    width = 720;
    height = 480;
    constructor(imagesPath, x) {
        super().loadImage(imagesPath);
        this.x = x;
        this.y = 480 - this.height;
    }
}