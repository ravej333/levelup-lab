
const twoDGameLessons = [
  {
    id: 1,
    title: "Understanding 2D Game Architecture",
    duration: "15 min",
    description: "Understand the structure of a 2D game and how its main systems work together.",
    objectives: [
      "Understand the components of a 2D game.",
      "Learn the role of the game loop.",
      "Understand player, world and game objects.",
      "Plan the architecture of a platformer."
    ],
    sections: [
      {
        title: "1. What is a 2D game?",
        content: "A 2D game uses two-dimensional coordinates: X for horizontal position and Y for vertical position. A platformer is a common example. The player moves through a world containing platforms, obstacles, coins and enemies."
      },
      {
        title: "2. Main components of a game",
        content: "A basic platformer contains a player, game world, platforms, obstacles, collectibles, camera and game state. Each component has its own responsibilities. Separating these responsibilities makes a game easier to understand and maintain."
      },
      {
        title: "3. Understanding the game loop",
        content: "A game loop repeatedly handles input, updates game logic and draws the scene. Input detects player actions, update changes the game state, and drawing displays the current frame."
      },
      {
        title: "4. Planning our platformer",
        content: "We will create a platformer with a player, platforms, coins, spikes and a finish door. We will implement these features in stages instead of trying to write the entire game at once."
      }
    ],
    code: `#include "raylib.h"

typedef struct {
    Vector2 position;
    Vector2 velocity;
    int health;
} Player;

int main(void)
{
    InitWindow(1000, 600, "Platformer");

    Player player = {
        {100, 300},
        {0, 0},
        100
    };

    while (!WindowShouldClose())
    {
        // 1. Input
        // 2. Update
        // 3. Draw

        BeginDrawing();
        ClearBackground(SKYBLUE);

        DrawCircleV(player.position, 20, BLUE);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "Player is a structure that groups the player's properties.",
      "position stores the player's coordinates.",
      "velocity stores movement information.",
      "health stores the player's health.",
      "The game loop repeats until the window is closed."
    ],
    practical: "Draw a simple diagram of your platformer. Identify the player, platforms, coins, enemies and finish door. Decide which data each object needs.",
    questions: [
      { q: "Which two coordinates are commonly used in a 2D game?", options: ["X and Y", "A and B", "R and G", "Width and sound"], answer: 0 },
      { q: "What are the three basic game-loop stages?", options: ["Install, compile, delete", "Input, update, draw", "Open, save, close", "Read, write, print"], answer: 1 },
      { q: "What does a game camera help with?", options: ["Showing the game world", "Compiling code", "Installing raylib", "Changing the compiler"], answer: 0 },
      { q: "Which component represents the character controlled by the player?", options: ["Platform", "Player", "Coin", "Door"], answer: 1 },
      { q: "Why separate game systems into components?", options: ["To make code easier to organise", "To remove the game loop", "To stop drawing", "To avoid variables"], answer: 0 }
    ]
  },
  {
    id: 2,
    title: "Player Movement and Controls",
    duration: "20 min",
    description: "Create a controllable player and understand movement using keyboard input.",
    objectives: [
      "Store player position.",
      "Read keyboard input.",
      "Implement horizontal movement.",
      "Understand frame-rate-independent movement."
    ],
    sections: [
      {
        title: "1. Player position",
        content: "A player can be represented by a Vector2 containing an X and Y coordinate. The X coordinate controls horizontal position, and the Y coordinate controls vertical position."
      },
      {
        title: "2. Keyboard controls",
        content: "raylib provides IsKeyDown() to check whether a key is held down. We can use KEY_RIGHT and KEY_LEFT to control horizontal movement."
      },
      {
        title: "3. Movement speed",
        content: "Movement speed describes how quickly a player moves. A higher speed moves the player farther during the same amount of time."
      },
      {
        title: "4. Delta time",
        content: "GetFrameTime() returns the duration of the previous frame in seconds. Multiplying speed by delta time makes movement more consistent across different frame rates."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Player Movement");

    Vector2 player = {100, 200};
    float speed = 250.0f;

    while (!WindowShouldClose())
    {
        float dt = GetFrameTime();

        if (IsKeyDown(KEY_RIGHT))
            player.x += speed * dt;

        if (IsKeyDown(KEY_LEFT))
            player.x -= speed * dt;

        BeginDrawing();
        ClearBackground(RAYWHITE);

        DrawCircleV(player, 20, BLUE);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "Vector2 player stores the player's position.",
      "speed controls the movement rate.",
      "GetFrameTime() provides the frame duration.",
      "KEY_RIGHT increases the player's X coordinate.",
      "KEY_LEFT decreases the player's X coordinate."
    ],
    practical: "Add UP and DOWN controls. Experiment with different movement speeds. Keep the player inside the game window by checking its position.",
    questions: [
      { q: "Which variable represents horizontal position?", options: ["X", "Y", "Health", "Score"], answer: 0 },
      { q: "Which function checks whether a key is held?", options: ["DrawText()", "IsKeyDown()", "CloseWindow()", "InitWindow()"], answer: 1 },
      { q: "Which key moves the player left?", options: ["KEY_RIGHT", "KEY_UP", "KEY_LEFT", "KEY_DOWN"], answer: 2 },
      { q: "Why use GetFrameTime()?", options: ["To calculate time between frames", "To draw a sprite", "To create a window", "To detect a coin"], answer: 0 },
      { q: "What happens when player.x increases?", options: ["Moves right", "Moves left", "Moves down", "Closes the game"], answer: 0 }
    ]
  },
  {
    id: 3,
    title: "Sprites, Textures and Animation",
    duration: "20 min",
    description: "Learn how to replace simple shapes with images and animate a game character.",
    objectives: [
      "Understand textures and sprites.",
      "Load an image into a texture.",
      "Draw a texture in the game.",
      "Understand sprite-sheet animation."
    ],
    sections: [
      {
        title: "1. What is a sprite?",
        content: "A sprite is a 2D image used to represent an object in a game. A player sprite might show a character, while other sprites represent coins, enemies and objects in the environment."
      },
      {
        title: "2. What is a texture?",
        content: "A texture is image data loaded by the graphics system so it can be drawn in a game. raylib uses LoadTexture() to load an image into a Texture2D."
      },
      {
        title: "3. Drawing a texture",
        content: "DrawTexture() displays a texture at a chosen position. DrawTextureEx() offers additional control over scale and rotation. Textures should be loaded before the game loop and unloaded when they are no longer needed."
      },
      {
        title: "4. Sprite-sheet animation",
        content: "A sprite sheet contains multiple animation frames in one image. By selecting a different source rectangle over time, we can show a walking, jumping or running animation."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Texture Example");

    Texture2D playerTexture =
        LoadTexture("resources/player.png");

    Vector2 player = {100, 200};

    while (!WindowShouldClose())
    {
        BeginDrawing();
        ClearBackground(RAYWHITE);

        DrawTexture(
            playerTexture,
            (int)player.x,
            (int)player.y,
            WHITE
        );

        EndDrawing();
    }

    UnloadTexture(playerTexture);
    CloseWindow();

    return 0;
}`,
    explanations: [
      "LoadTexture() loads an image into a Texture2D.",
      "playerTexture stores the loaded image.",
      "DrawTexture() draws the image at the given position.",
      "WHITE applies no additional colour tint.",
      "UnloadTexture() releases the texture resource."
    ],
    practical: "Add a player image to a resources folder. Load it using LoadTexture() and display it instead of the blue circle. Make sure the image path is correct.",
    questions: [
      { q: "What is a sprite?", options: ["A 2D game image", "A compiler", "A keyboard", "A loop"], answer: 0 },
      { q: "Which function loads an image as a texture?", options: ["DrawText()", "LoadTexture()", "InitWindow()", "UnloadTexture()"], answer: 1 },
      { q: "Which function draws a texture?", options: ["DrawTexture()", "CloseWindow()", "GetFrameTime()", "IsKeyDown()"], answer: 0 },
      { q: "What does UnloadTexture() do?", options: ["Releases the texture resource", "Moves the player", "Loads another level", "Creates a sprite"], answer: 0 },
      { q: "What does a sprite sheet contain?", options: ["Multiple image frames", "Only C source code", "Compiler settings", "Game scores only"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "Collision Detection and Level Design",
    duration: "20 min",
    description: "Detect when game objects touch and design a simple platformer level.",
    objectives: [
      "Understand collision detection.",
      "Use rectangles to represent game objects.",
      "Check player and platform collisions.",
      "Create a simple platform layout."
    ],
    sections: [
      {
        title: "1. What is collision detection?",
        content: "Collision detection determines whether two game objects overlap or touch. A platformer uses collisions to prevent a player from passing through solid platforms, walls and obstacles."
      },
      {
        title: "2. Rectangle collision",
        content: "A simple way to represent a rectangular object is with position, width and height. raylib provides CheckCollisionRecs() to test whether two Rectangle objects overlap."
      },
      {
        title: "3. Player and platform",
        content: "The player and a platform can each be represented by a rectangle. When they overlap, the game can respond by correcting the player's position and changing its velocity."
      },
      {
        title: "4. Level design",
        content: "Level design is the process of arranging platforms, obstacles, collectibles and the finish area. Good level design introduces challenges gradually and gives the player a clear path."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Collision Example");

    Rectangle player = {100, 100, 40, 50};
    Rectangle platform = {50, 250, 300, 40};

    while (!WindowShouldClose())
    {
        bool touching =
            CheckCollisionRecs(player, platform);

        BeginDrawing();
        ClearBackground(RAYWHITE);

        DrawRectangleRec(platform, DARKGREEN);

        DrawRectangleRec(
            player,
            touching ? RED : BLUE
        );

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "Rectangle stores position, width and height.",
      "CheckCollisionRecs() checks whether the rectangles overlap.",
      "touching stores the collision result.",
      "The conditional operator selects a colour based on the result.",
      "This example detects overlap but does not yet resolve the collision."
    ],
    practical: "Create two platforms and a player rectangle. Detect when the player overlaps a platform and change the player's colour when a collision occurs.",
    questions: [
      { q: "What is collision detection?", options: ["Checking whether objects overlap", "Loading a texture", "Playing music", "Compiling code"], answer: 0 },
      { q: "Which raylib function checks rectangle overlap?", options: ["DrawRectangleRec()", "CheckCollisionRecs()", "LoadTexture()", "BeginDrawing()"], answer: 1 },
      { q: "What does a Rectangle contain?", options: ["Position, width and height", "Only a colour", "Only a score", "A sound file"], answer: 0 },
      { q: "Does detecting overlap automatically resolve a collision?", options: ["Yes, always", "No, the game must respond", "Only with textures", "Only on Windows"], answer: 1 },
      { q: "What is level design?", options: ["Arranging game challenges and objects", "Installing GCC", "Writing a compiler", "Creating a keyboard"], answer: 0 }
    ]
  },
  {
    id: 5,
    title: "Camera, Coins and Obstacles",
    duration: "15 min",
    description: "Build a more interesting platformer using a camera, collectibles and obstacles.",
    objectives: [
      "Understand a 2D camera.",
      "Follow a player with the camera.",
      "Create collectible coins.",
      "Add obstacles and basic game interactions."
    ],
    sections: [
      {
        title: "1. What is a game camera?",
        content: "A camera controls which part of the game world the player sees. In a platformer, the world may be wider than the screen. A camera follows the player as they move through the level."
      },
      {
        title: "2. Camera2D",
        content: "raylib provides Camera2D for 2D camera transformations. Its target specifies the world position being followed, while offset specifies the camera position on the screen."
      },
      {
        title: "3. Collecting coins",
        content: "A coin is a collectible object. When the player overlaps a coin, the game can increase the score and mark the coin as collected so it cannot be collected again."
      },
      {
        title: "4. Obstacles",
        content: "Obstacles create challenges. A spike can damage the player when touched. A platformer can combine coins, spikes, platforms and a finish door to create an interesting level."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(1000, 600, "Camera and Coins");

    Camera2D camera = {0};
    camera.target = (Vector2){100, 300};
    camera.offset = (Vector2){500, 300};
    camera.zoom = 1.0f;

    Vector2 coin = {300, 300};

    while (!WindowShouldClose())
    {
        camera.target = (Vector2){100, 300};

        BeginDrawing();
        ClearBackground(SKYBLUE);

        BeginMode2D(camera);

        DrawRectangle(0, 400, 1000, 40, GREEN);
        DrawCircleV(coin, 12, GOLD);

        EndMode2D();

        DrawText("Platformer World", 20, 20, 20, BLACK);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "Camera2D stores the camera's target, screen offset and zoom.",
      "camera.target identifies the world position viewed by the camera.",
      "camera.offset controls where the camera target appears on screen.",
      "BeginMode2D() applies the camera transformation to drawing.",
      "EndMode2D() ends the camera transformation."
    ],
    practical: "Create a platformer scene with at least three coins and one spike. Track the player's score when collecting a coin. Experiment with a camera that follows the player.",
    questions: [
      { q: "What does a 2D camera control?", options: ["The visible part of the game world", "The compiler", "The keyboard layout", "The source file"], answer: 0 },
      { q: "Which structure is used for a raylib 2D camera?", options: ["Rectangle", "Camera2D", "Vector3", "Texture2D"], answer: 1 },
      { q: "Which function starts drawing with a 2D camera?", options: ["BeginMode2D()", "BeginDrawing()", "InitWindow()", "DrawText()"], answer: 0 },
      { q: "What should happen when a coin is collected?", options: ["The score can increase", "The compiler closes", "The camera is deleted", "The window must close"], answer: 0 },
      { q: "Why mark a collected coin as collected?", options: ["To prevent collecting it repeatedly", "To increase screen size", "To compile the program", "To change the keyboard"], answer: 0 }
    ]
  }
];

export default twoDGameLessons;
