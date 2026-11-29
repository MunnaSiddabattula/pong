const r = require("raylib");

function createPaddle(x, y, width, height) {
  return {
    x,
    y,
    width,
    height,
  };
}

function movX(bounce) {
  bounce.x = bounce.x * -1;
}

function movY(bounce) {
  bounce.y = bounce.y * -1;
}

function moveBall(ball, bounce) {
  ball.x = ball.x + bounce.x;
  ball.y = ball.y + bounce.y;
}
function moveRect(paddle1, paddle2, screen) {
  keyPressed(paddle1, paddle2, screen);
}

function wallCollisionX(ball, screen) {
  if (ball.x - ball.radius >= screen.width || ball.x + ball.radius <= 0) {
    result(ball, screen);
  }
}

function wallCollisionY(ball, screen, bounce) {
  if (ball.y + ball.radius >= screen.height || ball.y - ball.radius <= 0) {
    movY(bounce);
  }
}

function restart(ball, screen) {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    ball.x = screen.width / 2;
    ball.y = screen.height / 2;
  }
}

function keyPressed(paddle1, paddle2, screen) {
  if (r.IsKeyDown(r.KEY_S))
    if (paddle1.y + paddle1.height <= screen.height) paddle1.y = paddle1.y + 10;
  if (r.IsKeyDown(r.KEY_W)) if (paddle1.y > 0) paddle1.y = paddle1.y - 10;
  if (r.IsKeyDown(r.KEY_DOWN))
    if (paddle2.y + paddle2.height <= screen.height) paddle2.y = paddle2.y + 10;
  if (r.IsKeyDown(r.KEY_UP)) if (paddle2.y > 0) paddle2.y = paddle2.y - 10;
}

function RectCollision(ball, paddle1, paddle2, bounce) {
  if (
    bounce.x < 0 &&
    ball.x - ball.radius <= paddle1.x + paddle1.width &&
    ball.x + ball.radius >= paddle1.x &&
    ball.y + ball.radius >= paddle1.y &&
    ball.y - ball.radius <= paddle1.y + paddle1.height
  ) {
    movX(bounce);
    ball.x = paddle1.x + paddle1.width + ball.radius;
  }

  if (
    bounce.x > 0 &&
    ball.x + ball.radius >= paddle2.x &&
    ball.x - ball.radius <= paddle2.x + paddle2.width &&
    ball.y + ball.radius >= paddle2.y &&
    ball.y - ball.radius <= paddle2.y + paddle2.height
  ) {
    movX(bounce);
    ball.x = paddle2.x - ball.radius;
  }
}

function result(ball, screen) {
  r.DrawText("Game Over", screen.width * 0.4, screen.height * 0.4, 25, r.RED);
  r.DrawText(
    "Click Enter to Restart",
    screen.width * 0.43 - 35,
    screen.height * 0.5,
    20,
    r.GREEN,
  );
  restart(ball, screen);
}

module.exports = {
  createPaddle,
  moveBall,
  moveRect,
  RectCollision,
  wallCollisionX,
  wallCollisionY,
  keyPressed,
};
