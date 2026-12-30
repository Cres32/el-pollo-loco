class World {
  character = new Character();
  level = level1;
  canvas;
  ctx;
  keyboard;
  camera_x = 0;

  /*keyboard = new this.keyboard();//aqui colocamos el teclado*/

  constructor(canvas, keyboard) {
    this.ctx = canvas.getContext("2d");
    this.canvas = canvas;
    this.keyboard = keyboard;
    this.setWorld();
    this.draw();
  }

  setWorld() {
    this.character.world = this;
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.translate(this.camera_x, 0);
    this.addObjectsToMap(this.level.backgroundObjects);
    this.addToMap(this.character);
    this.addObjectsToMap(this.level.clouds);
    this.addObjectsToMap(this.level.enemies);

    this.ctx.translate(-this.camera_x, 0);
    // Draw wird immer wieder gerufen
    let self = this;
    requestAnimationFrame(function () {
      self.draw();
    });
  }

  addObjectsToMap(objects) {
    objects.forEach((o) => {
      this.addToMap(o);
    });
  }

  // addToMap(mo) {
  //   if (mo.otherDirection) {
  //     this.flipImage(mo);
  //   }

  //   this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
  //   // mo.draw(this.ctx);
  //   if (mo.otherDirection) {
  //     this.flipImageBack(mo);
  //   }
  // }
  /*
  addToMap(mo) {
    if (!mo || !mo.img) {
      console.warn("Objeto sin img en addToMap:", mo);
      return;
    }

    if (mo.otherDirection) {
      this.flipImage(mo);
    }

    this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);

    if (mo.otherDirection) {
      this.flipImageBack(mo);
    }
  }
*/
  addToMap(mo) {
    if (!mo || !mo.img) {
      this.warnedObjects = this.warnedObjects || new WeakSet();
      if (mo && !this.warnedObjects.has(mo)) {
        this.warnedObjects.add(mo);
        console.warn("Missing img on:", mo.constructor?.name, mo);
      }
      return;
    }

    if (mo.otherDirection) {
      this.flipImage(mo);
    }

    this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);

    if (mo.otherDirection) {
      this.flipImageBack(mo);
    }
  }

  flipImage(mo) {
    this.ctx.save();
    this.ctx.translate(mo.width, 0);
    this.ctx.scale(-1, 1);
    mo.x = mo.x * -1;
  }

  flipImageBack(mo) {
    mo.x = mo.x * -1;
    this.ctx.restore();
  }
}

  /*
  addToMap(mo) {
    if (mo.otherDirection) {
      this.ctx.save();
      this.ctx.translate(mo.img.width, 0);
      this.ctx.scale(-1, 1);
      mo.x = mo.x + -1;
    //   this.flipImage(mo);
    }
    this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
    if (mo.otherDirection) {
    //   mo.x = mo.x + -1;
      this.ctx.restore();
    //   this.flipImageBack(mo);
    }
  }

  flipImage(mo) {
    this.ctx.save();
    this.ctx.translate(mo.width, 0);
    this.ctx.scale(-1, 1);
    mo.x = mo.x * -1;
  }

  flipImageBack(mo) {
    mo.x = mo.x * -1;
    this.ctx.restore();
  }
}*/