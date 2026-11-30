
const gameMechanicsLessons = [
  {
    id: 1,
    title: "Game Loop and Delta Time",
    duration: "15 min",
    description: "Understand how a game repeatedly reads input, updates its world and draws each frame.",
    objectives: [
      "Understand the game loop.",
      "Separate input, update and drawing.",
      "Understand frame rate and delta time.",
      "Use delta time for consistent movement."
    ],
    sections: [
      {
        title: "1. What is a game loop?",
        content: "A game loop is the repeating cycle that keeps a game running. Each iteration reads player input, updates the game world and draws the current frame. The loop usually continues until the player closes the game."
      },
      {
        title: "2. Input, update and draw",
        content: "Input checks keyboard, mouse or controller actions. Update changes positions, velocities, scores and game states. Draw renders the current world, player, platforms and interface. Keeping these tasks organised makes the code easier to maintain."
      },
      {
        title: "3. What is frame rate?",
        content: "Frame rate measures how many frames a game displays each second. A game running at 60 frames per second displays about 60 frames each second. The time between frames can vary depending on the computer and the amount of work being performed."
      },
      {
        title: "4. Delta time",
        content: "Delta time is the time taken by the previous frame, measured in seconds. Multiplying a movement speed by delta time makes movement depend on elapsed time instead of the number of frames. For example, 200 pixels per second multiplied by 0.016 seconds moves about 3.2 pixels in that frame."
      },
      {
        title: "5. Update and draw separately",
        content: "A good structure uses one section for updating the game state and another for drawing. This makes it easier to add physics, enemies, collisions and menus later."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Game Loop");

    Vector2 player = {100, 200};
    float speed = 200.0f;

    while (!WindowShouldClose())
    {
        // INPUT
        float dt = GetFrameTime();

        if (IsKeyDown(KEY_RIGHT))
            player.x += speed * dt;

        if (IsKeyDown(KEY_LEFT))
            player.x -= speed * dt;

        // DRAW
        BeginDrawing();
        ClearBackground(RAYWHITE);

        DrawCircleV(player, 20, BLUE);
        DrawFPS(10, 10);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "GetFrameTime() returns the time taken by the previous frame in seconds.",
      "speed represents the movement rate in pixels per second.",
      "Multiplying speed by dt calculates the movement for this frame.",
      "DrawCircleV() draws the player at its current position.",
      "DrawFPS() displays the approximate frame rate."
    ],
    practical: "Create a window with a player that moves left and right. Display the FPS using DrawFPS(). Test the game at different frame rates and observe why delta time is useful.",
    questions: [
      { q: "What is a game loop?", options: ["A repeating cycle that runs the game", "A texture file", "A compiler", "A single drawing command"], answer: 0 },
      { q: "Which function returns the previous frame time?", options: ["GetFPS()", "GetFrameTime()", "DrawFPS()", "WindowShouldClose()"], answer: 1 },
      { q: "What does delta time represent?", options: ["Time between frames", "Player health", "Screen width", "Number of coins"], answer: 0 },
      { q: "Why multiply speed by delta time?", options: ["To make movement time-based", "To load textures", "To close the window", "To change the compiler"], answer: 0 },
      { q: "Which function displays the FPS counter?", options: ["DrawFPS()", "DrawText()", "InitWindow()", "CloseWindow()"], answer: 0 }
    ]
  },
  {
    id: 2,
    title: "Gravity, Jumping and Movement Physics",
    duration: "20 min",
    description: "Implement gravity, jumping and vertical movement for a platformer character.",
    objectives: [
      "Understand velocity and acceleration.",
      "Apply gravity to a player.",
      "Implement a jump action.",
      "Understand grounded state."
    ],
    sections: [
      {
        title: "1. Position and velocity",
        content: "Position describes where an object is located. Velocity describes how quickly and in which direction its position changes. In a platformer, the player's horizontal and vertical velocities control movement."
      },
      {
        title: "2. Understanding gravity",
        content: "Gravity is an acceleration that pulls the player downward. In a typical 2D screen coordinate system, Y increases as an object moves down. We can increase vertical velocity over time to simulate gravity."
      },
      {
        title: "3. Jumping",
        content: "A jump usually gives the player an initial upward velocity. Because upward movement is the negative Y direction in a typical 2D screen, the jump velocity is negative. Gravity gradually reduces this upward velocity and eventually pulls the player down."
      },
      {
        title: "4. Grounded state",
        content: "A grounded flag tells us whether the player is standing on a surface. The player should normally be allowed to jump only when grounded. This prevents unlimited repeated jumps while airborne."
      },
      {
        title: "5. Updating physics",
        content: "Physics updates should use delta time. First apply gravity to velocity, then use velocity to update position. Collision handling will later correct the position when the player touches the ground."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Gravity and Jump");

    Vector2 player = {100, 300};
    float velocityY = 0.0f;

    float gravity = 1000.0f;
    float jumpSpeed = -450.0f;
    float groundY = 350.0f;

    bool grounded = true;

    while (!WindowShouldClose())
    {
        float dt = GetFrameTime();

        if (grounded && IsKeyPressed(KEY_SPACE))
        {
            velocityY = jumpSpeed;
            grounded = false;
        }

        velocityY += gravity * dt;
        player.y += velocityY * dt;

        if (player.y >= groundY)
        {
            player.y = groundY;
            velocityY = 0;
            grounded = true;
        }

        BeginDrawing();
        ClearBackground(SKYBLUE);

        DrawRectangle(0, 390, 800, 60, GREEN);
        DrawCircleV(player, 20, BLUE);
        DrawText("Press SPACE to jump", 20, 20, 20, BLACK);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "velocityY stores vertical movement speed.",
      "gravity increases downward velocity over time.",
      "jumpSpeed is negative because upward movement decreases Y.",
      "IsKeyPressed() detects a new key press rather than a continuously held key.",
      "The ground check corrects the player's position and restores the grounded state."
    ],
    practical: "Create a player that jumps when SPACE is pressed. Change gravity and jump speed to experiment with different jump heights. Try adding a horizontal movement control.",
    questions: [
      { q: "In a typical raylib 2D screen, which direction increases Y?", options: ["Up", "Down", "Left", "Right"], answer: 1 },
      { q: "What does gravity do in this example?", options: ["Increases downward velocity", "Changes screen width", "Loads a sprite", "Increases score"], answer: 0 },
      { q: "Why is jump velocity usually negative?", options: ["Upward movement decreases Y", "The player moves right", "Gravity is disabled", "The window is smaller"], answer: 0 },
      { q: "What does grounded represent?", options: ["Whether the player stands on a surface", "Player's score", "Camera zoom", "Enemy count"], answer: 0 },
      { q: "Which function detects a new key press?", options: ["IsKeyDown()", "IsKeyPressed()", "DrawFPS()", "GetFrameTime()"], answer: 1 }
    ]
  },
  {
    id: 3,
    title: "Collision Detection and Response",
    duration: "20 min",
    description: "Detect collisions and respond so the player can stand on platforms and avoid passing through objects.",
    objectives: [
      "Understand collision detection and response.",
      "Use rectangle collision checks.",
      "Resolve a landing collision.",
      "Prevent the player from falling through the ground."
    ],
    sections: [
      {
        title: "1. Detection versus response",
        content: "Collision detection tells us whether two objects overlap. Collision response decides what to do about it. A platformer needs both: detecting contact with a platform and correcting the player's position so the player can stand on it."
      },
      {
        title: "2. Bounding rectangles",
        content: "A bounding rectangle represents an object's position, width and height. It is a simple shape for checking collisions between a rectangular player and platforms."
      },
      {
        title: "3. Landing on a platform",
        content: "When the player is falling and overlaps the top of a platform, the game can place the player's feet on the platform surface, set vertical velocity to zero and mark the player as grounded."
      },
      {
        title: "4. Collision direction",
        content: "A collision may happen from above, below or from the side. A more advanced platformer checks the previous and current positions to identify the direction of contact. This avoids treating every overlap as a landing."
      },
      {
        title: "5. Improving collision handling",
        content: "The example below demonstrates a simple landing response on a fixed platform. It is a learning example, not a complete multi-platform physics engine."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Platform Collision");

    Rectangle player = {100, 100, 40, 50};
    Rectangle platform = {50, 300, 400, 30};

    float velocityY = 0;
    float gravity = 900;
    bool grounded = false;

    while (!WindowShouldClose())
    {
        float dt = GetFrameTime();

        float previousBottom = player.y + player.height;

        velocityY += gravity * dt;
        player.y += velocityY * dt;

        grounded = false;

        Rectangle nextPlayer = player;

        bool falling = velocityY >= 0;
        bool crossedTop =
            previousBottom <= platform.y &&
            nextPlayer.y + nextPlayer.height >= platform.y;

        if (falling &&
            crossedTop &&
            CheckCollisionRecs(nextPlayer, platform))
        {
            player.y = platform.y - player.height;
            velocityY = 0;
            grounded = true;
        }

        BeginDrawing();
        ClearBackground(SKYBLUE);

        DrawRectangleRec(platform, DARKGREEN);
        DrawRectangleRec(player, BLUE);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "previousBottom stores the player's feet position before movement.",
      "Gravity changes the vertical velocity.",
      "The player position is updated using vertical velocity and delta time.",
      "The crossedTop test checks whether the player passed through the platform's top surface.",
      "The response places the player on top of the platform and resets vertical velocity."
    ],
    practical: "Create two platforms at different heights. Add a player and implement landing on both platforms. Test falling onto the platforms from above.",
    questions: [
      { q: "What does collision detection determine?", options: ["Whether objects overlap", "The player's score", "The game resolution", "The sound volume"], answer: 0 },
      { q: "What is collision response?", options: ["What the game does after contact", "Loading an image", "Opening a window", "Changing a variable name"], answer: 0 },
      { q: "Why store the previous player position?", options: ["To help identify collision direction", "To load textures", "To calculate score only", "To change screen size"], answer: 0 },
      { q: "What should happen to vertical velocity when landing?", options: ["Set it to zero", "Increase it forever", "Set it to a texture", "Delete the player"], answer: 0 },
      { q: "Which raylib function checks rectangle overlap?", options: ["CheckCollisionRecs()", "DrawRectangleRec()", "LoadTexture()", "DrawFPS()"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "Enemies, Traps and Player Health",
    duration: "20 min",
    description: "Add hazards and enemies, detect dangerous contact and manage player health.",
    objectives: [
      "Represent enemies and traps.",
      "Detect contact with dangerous objects.",
      "Manage player health.",
      "Create a simple damage and reset system."
    ],
    sections: [
      {
        title: "1. Enemies and hazards",
        content: "Enemies are game characters that can challenge the player. Traps are dangerous objects such as spikes or falling platforms. Each object should have a position and collision area."
      },
      {
        title: "2. Detecting danger",
        content: "A player and a hazard can be represented using rectangles. CheckCollisionRecs() can determine whether they overlap. The game then applies the appropriate damage or response."
      },
      {
        title: "3. Player health",
        content: "Health represents how much damage a player can take. When the player touches a hazard, the game can reduce health. A short damage cooldown can prevent health from decreasing on every frame while the player remains in contact."
      },
      {
        title: "4. Respawning",
        content: "When health reaches zero, the game may show a game-over state or return the player to a checkpoint. Respawning resets position and other required properties."
      },
      {
        title: "5. Designing fair hazards",
        content: "Hazards should be visible and understandable. Give players enough space to react, and introduce difficult traps gradually."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Player Health");

    Rectangle player = {100, 250, 40, 40};
    Rectangle spike = {350, 350, 70, 30};

    int health = 3;
    float damageTimer = 0;

    while (!WindowShouldClose())
    {
        float dt = GetFrameTime();

        damageTimer -= dt;

        if (CheckCollisionRecs(player, spike) &&
            damageTimer <= 0)
        {
            health--;
            damageTimer = 1.0f;
        }

        BeginDrawing();
        ClearBackground(RAYWHITE);

        DrawRectangleRec(player, BLUE);
        DrawRectangleRec(spike, RED);

        DrawText(TextFormat("Health: %d", health),
                 20, 20, 24, BLACK);

        if (health <= 0)
            DrawText("GAME OVER", 300, 180, 30, RED);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "player and spike are rectangles used for collision checks.",
      "health stores the remaining health points.",
      "damageTimer controls how often damage can be applied.",
      "CheckCollisionRecs() detects contact with the spike.",
      "TextFormat() creates formatted text for the health display."
    ],
    practical: "Add three spikes to a test level. Give the player three health points. Add a damage cooldown and display the current health. Show a game-over message when health reaches zero.",
    questions: [
      { q: "What does player health represent?", options: ["Remaining ability to take damage", "Movement speed", "Camera position", "Screen height"], answer: 0 },
      { q: "What is a trap?", options: ["A dangerous game object", "A compiler", "A sound file", "A user interface button"], answer: 0 },
      { q: "Why use a damage cooldown?", options: ["To prevent damage every frame", "To increase screen size", "To load an enemy", "To disable collision forever"], answer: 0 },
      { q: "What can happen when health reaches zero?", options: ["The game enters a game-over state", "The compiler restarts", "The camera disappears", "The score becomes a texture"], answer: 0 },
      { q: "Which function checks contact between player and spike rectangles?", options: ["CheckCollisionRecs()", "DrawText()", "LoadTexture()", "InitWindow()"], answer: 0 }
    ]
  },
  {
    id: 5,
    title: "Game States, Scoring and Sound",
    duration: "15 min",
    description: "Organise game screens and add scoring and sound feedback.",
    objectives: [
      "Understand game states.",
      "Create menu, playing and game-over states.",
      "Track and display a score.",
      "Load and play a sound effect."
    ],
    sections: [
      {
        title: "1. What are game states?",
        content: "A game state describes the current mode of the game. Common states include the main menu, playing, paused, game over and level completed. Using an enum makes these states easier to manage."
      },
      {
        title: "2. Switching states",
        content: "The game can change state when an event occurs. Pressing ENTER on the main menu can start the game. Losing all health can switch to game over. Reaching the exit can switch to level completed."
      },
      {
        title: "3. Scoring",
        content: "A score measures a player's progress or achievements. Collecting a coin can add points. Store the score in an integer and display it using DrawText() or TextFormat()."
      },
      {
        title: "4. Sound effects",
        content: "Sound effects provide feedback for actions such as collecting coins, jumping or taking damage. In raylib, initialise the audio device, load a Sound and play it when an event occurs. Unload resources and close the audio device when finished."
      },
      {
        title: "5. Putting systems together",
        content: "A complete platformer combines movement, physics, collisions, hazards, scoring, sound and game states. These systems should work together while keeping input, update and drawing responsibilities organised."
      }
    ],
    code: `#include "raylib.h"

typedef enum {
    MENU,
    PLAYING,
    GAME_OVER
} GameState;

int main(void)
{
    InitWindow(800, 450, "Game States");

    GameState state = MENU;
    int score = 0;

    while (!WindowShouldClose())
    {
        if (state == MENU &&
            IsKeyPressed(KEY_ENTER))
        {
            state = PLAYING;
        }

        if (state == PLAYING &&
            IsKeyPressed(KEY_C))
        {
            score += 10;
        }

        BeginDrawing();
        ClearBackground(RAYWHITE);

        if (state == MENU)
            DrawText("PRESS ENTER TO START", 200, 180, 25, BLACK);

        if (state == PLAYING)
            DrawText(TextFormat("Score: %d", score), 20, 20, 25, DARKGREEN);

        if (state == GAME_OVER)
            DrawText("GAME OVER", 300, 180, 30, RED);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "The enum defines named game states.",
      "state stores the current game mode.",
      "Pressing ENTER changes the state from MENU to PLAYING.",
      "Pressing C adds 10 points while playing.",
      "The drawing section displays content based on the current state."
    ],
    practical: "Create a main menu with a start option. Add a score that increases when a coin is collected. Create a game-over state and display the final score.",
    questions: [
      { q: "What is a game state?", options: ["The current mode of the game", "A texture format", "A compiler warning", "A keyboard key"], answer: 0 },
      { q: "Which C feature is useful for named game states?", options: ["enum", "printf", "include", "sizeof only"], answer: 0 },
      { q: "Which event might increase a player's score?", options: ["Collecting a coin", "Closing the window", "Loading the compiler", "Changing the font"], answer: 0 },
      { q: "What should happen when ENTER is pressed in a menu?", options: ["The game can start", "The computer shuts down", "The score is deleted", "The compiler is installed"], answer: 0 },
      { q: "What should happen to a loaded sound resource when finished?", options: ["Unload it and close audio when appropriate", "Keep loading it every frame", "Turn it into a rectangle", "Ignore resource cleanup"], answer: 0 }
    ]
  }
];

export default gameMechanicsLessons;
