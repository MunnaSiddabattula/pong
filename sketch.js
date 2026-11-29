const r = require("raylib");
const g = require("./pong");

function setup() {
  const screen = {
    width: 1000,
    height: 500,
  };
  const paddle1 = g.createPaddle(0, 0, 20, 150);
  const paddle2 = g.createPaddle(980, 0, 20, 150);

  const ball = {
    radius: 15,
    x: 400,
    y: 225,
  };
  const bounce = {
    x: 5,
    y: 5,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Raylib Bounce");
  r.SetTargetFPS(100);
  return {
    ball,
    paddle1,
    paddle2,
    screen,
    bounce,
  };
}

function update(world) {
  g.wallCollisionX(world.ball, world.screen);
  if (!world.isGameOver) {
    g.wallCollisionY(world.ball, world.screen, world.bounce);
    g.RectCollision(world.ball, world.paddle1, world.paddle2, world.bounce);
    g.moveRect(world.paddle1, world.paddle2, world.screen);
    g.moveBall(world.ball, world.bounce);
  }
}

function drawBorder(screen) {
  for (let i = 0; i < 500; i++) {
    r.DrawRectangle(screen.width / 2, i * 30, 5, 20, r.BLACK);
  }
}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.GRAY);

  r.DrawRectangle(
    world.paddle1.x,
    world.paddle1.y,
    world.paddle1.width,
    world.paddle1.height,
    r.BLACK,
  );
  r.DrawRectangle(
    world.paddle2.x,
    world.paddle2.y,
    world.paddle2.width,
    world.paddle2.height,
    r.BLACK,
  );

  drawBorder(world.screen);

  r.DrawCircle(world.ball.x, world.ball.y, world.ball.radius, r.MAROON);

  r.EndDrawing();
}

function loop(world) {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
}

function main() {
  const world = setup();
  loop(world);
  r.CloseWindow();
}
main();
