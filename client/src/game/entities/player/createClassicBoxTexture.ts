import Phaser from "phaser";

const TEXTURE_KEY = "classic-box";

export const createClassicBoxTexture = (
  scene: Phaser.Scene,
) => {
  if (scene.textures.exists(TEXTURE_KEY)) return;

  const graphics = scene.make.graphics({ x: 0, y: 0 });

  const OUTLINE = 0x801a2b;

  const RED_DARK = 0xa31f32;
  const RED = 0xd33345;

  const CREAM_DARK = 0xd8cfc0;
  const CREAM = 0xf5eddf;
  const CREAM_LIGHT = 0xfffaf0;

  const YELLOW_DARK = 0xd69c1e;
  const YELLOW = 0xf5c739;
  const YELLOW_LIGHT = 0xffdf62;

  const GREEN_DARK = 0x176234;
  const GREEN = 0x319b50;

  const ENGINE_DARK = 0x444958;
  const ENGINE = 0x70798b;

  const FLAME_RED = 0xf04a24;
  const FLAME_ORANGE = 0xff861d;
  const FLAME_YELLOW = 0xffdc4d;

  // --------------------------------------------------
  // PASTA
  // --------------------------------------------------

  graphics.fillStyle(OUTLINE, 1);
  graphics.fillRect(7, 2, 12, 5);

  graphics.fillStyle(YELLOW_DARK, 1);
  graphics.fillRect(8, 3, 10, 4);

  graphics.fillStyle(YELLOW, 1);
  graphics.fillRect(9, 2, 2, 4);
  graphics.fillRect(12, 3, 2, 4);
  graphics.fillRect(15, 2, 2, 4);

  graphics.fillStyle(YELLOW_LIGHT, 1);
  graphics.fillRect(10, 3, 1, 3);
  graphics.fillRect(13, 3, 1, 3);

  // Albahaca
  graphics.fillStyle(GREEN_DARK, 1);
  graphics.fillRect(17, 1, 4, 5);
  graphics.fillRect(19, 0, 3, 3);

  graphics.fillStyle(GREEN, 1);
  graphics.fillRect(18, 2, 2, 3);
  graphics.fillRect(20, 1, 1, 2);

  // --------------------------------------------------
  // CAJA PRINCIPAL
  // --------------------------------------------------

  graphics.fillStyle(OUTLINE, 1);
  graphics.fillRect(5, 6, 17, 13);
  graphics.fillRect(6, 5, 15, 15);

  graphics.fillStyle(RED_DARK, 1);
  graphics.fillRect(6, 7, 15, 12);
  graphics.fillRect(7, 6, 13, 13);

  // Frente blanco
  graphics.fillStyle(CREAM, 1);
  graphics.fillRect(8, 8, 11, 10);

  graphics.fillStyle(CREAM_LIGHT, 1);
  graphics.fillRect(9, 8, 9, 2);

  // Costado de la caja
  graphics.fillStyle(CREAM_DARK, 1);
  graphics.fillRect(18, 9, 2, 8);

  // Bordes superiores
  graphics.fillStyle(CREAM, 1);
  graphics.fillRect(6, 6, 15, 3);

  graphics.fillStyle(CREAM_LIGHT, 1);
  graphics.fillRect(7, 6, 13, 1);

  // --------------------------------------------------
  // LOGO ANDARE
  // --------------------------------------------------

  graphics.fillStyle(YELLOW, 1);
  graphics.fillRect(9, 13, 3, 1);
  graphics.fillRect(17, 14, 2, 1);

  graphics.fillStyle(RED_DARK, 1);
  graphics.fillRect(12, 11, 2, 6);
  graphics.fillRect(16, 11, 2, 6);
  graphics.fillRect(14, 10, 2, 2);
  graphics.fillRect(13, 13, 4, 2);

  // --------------------------------------------------
  // ALAS / TURBINAS LATERALES
  // --------------------------------------------------

  graphics.fillStyle(OUTLINE, 1);
  graphics.fillRect(2, 10, 4, 6);
  graphics.fillRect(21, 10, 4, 6);

  graphics.fillStyle(RED, 1);
  graphics.fillRect(3, 11, 3, 4);
  graphics.fillRect(22, 11, 3, 4);

  graphics.fillStyle(CREAM, 1);
  graphics.fillRect(4, 11, 2, 3);
  graphics.fillRect(23, 11, 2, 3);

  graphics.fillStyle(YELLOW, 1);
  graphics.fillRect(3, 12, 1, 2);
  graphics.fillRect(22, 12, 1, 2);

  // --------------------------------------------------
  // MOTORES
  // Ajustados: un poco más hacia afuera y arriba
  // --------------------------------------------------

  graphics.fillStyle(OUTLINE, 1);
  graphics.fillRect(2, 16, 4, 4);   // izquierdo
  graphics.fillRect(21, 16, 4, 4);  // derecho
  graphics.fillRect(11, 19, 6, 3);  // central

  graphics.fillStyle(ENGINE_DARK, 1);
  graphics.fillRect(3, 17, 2, 3);   // izquierdo
  graphics.fillRect(22, 17, 2, 3);  // derecho
  graphics.fillRect(12, 20, 4, 2);  // central

  graphics.fillStyle(ENGINE, 1);
  graphics.fillRect(3, 17, 2, 1);   // izquierdo
  graphics.fillRect(22, 17, 2, 1);  // derecho
  graphics.fillRect(13, 20, 2, 1);  // central

  // --------------------------------------------------
  // FLAMAS
  // Alineadas justo debajo de esas turbinas
  // --------------------------------------------------

  graphics.fillStyle(FLAME_RED, 1);
  graphics.fillRect(3, 20, 2, 2);   // izquierda
  graphics.fillRect(22, 20, 2, 2);  // derecha
  graphics.fillRect(12, 22, 4, 2);  // central

  graphics.fillStyle(FLAME_ORANGE, 1);
  graphics.fillRect(3, 20, 2, 1);   // izquierda
  graphics.fillRect(22, 20, 2, 1);  // derecha
  graphics.fillRect(13, 22, 2, 2);  // central

  graphics.fillStyle(FLAME_YELLOW, 1);
  graphics.fillRect(4, 20, 1, 1);   // izquierda
  graphics.fillRect(23, 20, 1, 1);  // derecha
  graphics.fillRect(13, 22, 2, 1);  // central

  graphics.generateTexture(TEXTURE_KEY, 27, 24);
  graphics.destroy();
};