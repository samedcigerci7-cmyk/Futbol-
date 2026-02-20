// Pong Game Logic

// Ball physics
const ball = {
    x: 400, // initial x position
    y: 300, // initial y position
    radius: 10,
    speedX: 5, // speed in x direction
    speedY: 5  // speed in y direction
};

// Paddle movement
const paddleWidth = 10;
const paddleHeight = 100;
const playerPaddle = { x: 10, y: 250 }; // player's paddle
const computerPaddle = { x: 780, y: 250 }; // AI paddle

// Update ball position
function updateBall() {
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Check wall collision
    if (ball.y - ball.radius < 0 || ball.y + ball.radius > 600) {
        ball.speedY = -ball.speedY;
    }

    // Check paddle collision
    if (ball.x - ball.radius < playerPaddle.x + paddleWidth && ball.y > playerPaddle.y && ball.y < playerPaddle.y + paddleHeight) {
        ball.speedX = -ball.speedX;
    }
    if (ball.x + ball.radius > computerPaddle.x && ball.y > computerPaddle.y && ball.y < computerPaddle.y + paddleHeight) {
        ball.speedX = -ball.speedX;
    }
}

// AI movement
function moveComputerPaddle() {
    if (ball.y < computerPaddle.y) {
        computerPaddle.y -= 5; // moves up
    } else if (ball.y > computerPaddle.y + paddleHeight) {
        computerPaddle.y += 5; // moves down
    }
}

// Main update function to call every frame
function updateGame() {
    updateBall();
    moveComputerPaddle();
}

// Example of how to call the update game function
// setInterval(updateGame, 1000 / 60); // 60 FPS
