
const gameProjectLessons = [
  {
    id: 1,
    title: "Game Planning and Project Setup",
    duration: "15 min",
    description: "Plan the platformer, define its features and organise the project before writing the game code.",
    objectives: [
      "Define the game idea and objective.",
      "Identify the player and game objects.",
      "Plan five levels.",
      "Organise the C and raylib project files."
    ],
    sections: [
      {
        title: "1. Our game idea",
        content: "We will build a 2D platformer. The player moves through levels, jumps over obstacles, collects coins and avoids spikes. The goal is to reach the exit door of each level."
      },
      {
        title: "2. Game requirements",
        content: "The project will include player movement, jumping, gravity, platforms, collision detection, coins, spikes, enemies, health, a score, a camera, game states and a level completion system."
      },
      {
        title: "3. Planning the levels",
        content: "The game will contain five levels. Level 1 introduces movement and platforms. Level 2 introduces falling traps. Level 3 introduces moving hazards. Levels 4 and 5 combine the mechanics into more challenging stages."
      },
      {
        title: "4. Project organisation",
        content: "Keep source code, resources and build files organised. Store images and sounds in a resources folder. Keep your C source file separate from the generated executable and build files."
      },
      {
        title: "5. Development stages",
        content: "Build the game one feature at a time. First create the window, then add the player, movement, physics, collisions, objects, levels, interface and final testing."
      }
    ],
    code: `#include "raylib.h"

#define SCREEN_WIDTH 1000
#define SCREEN_HEIGHT 600

typedef struct {
    Vector2 position;
    Vector2 velocity;
    int health;
    int score;
} Player;

int main(void)
{
    InitWindow(
        SCREEN_WIDTH,
        SCREEN_HEIGHT,
        "My Platformer"
    );

    Player player = {
        {100, 300},
        {0, 0},
        3,
        0
    };

    while (!WindowShouldClose())
    {
        BeginDrawing();
        ClearBackground(SKYBLUE);

        DrawText(
            "My First Platformer",
            300, 100, 30, DARKBLUE
        );

        DrawCircleV(player.position, 20, BLUE);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "SCREEN_WIDTH and SCREEN_HEIGHT define the game window dimensions.",
      "Player groups the player's position, velocity, health and score.",
      "InitWindow() creates the game window.",
      "The game loop keeps the game running.",
      "The drawing section displays the player and game title."
    ],
    practical: "Create a new raylib project called MyPlatformer. Create a Player structure and display a player inside the game window. Organise your project into source, resources and build folders.",
    questions: [
      { q: "What type of game are we building?", options: ["2D platformer", "Text editor", "Calculator", "Web browser"], answer: 0 },
      { q: "What is the purpose of a project plan?", options: ["Organise development before coding", "Delete the source code", "Replace the compiler", "Disable the game loop"], answer: 0 },
      { q: "Where should game images and sounds be stored?", options: ["resources folder", "Recycle Bin", "Compiler folder", "Desktop only"], answer: 0 },
      { q: "What does a Player structure group?", options: ["Player properties", "Only sound files", "Compiler commands", "Window settings only"], answer: 0 },
      { q: "Why build the game in stages?", options: ["To develop and test features gradually", "To avoid testing", "To remove all functions", "To skip planning"], answer: 0 }
    ]
  },
  {
    id: 2,
    title: "Creating the Player and Game World",
    duration: "20 min",
    description: "Build the player, platforms and world, then add movement and jumping.",
    objectives: [
      "Create the player structure.",
      "Draw platforms and the game world.",
      "Implement horizontal movement.",
      "Add gravity and jumping."
    ],
    sections: [
      {
        title: "1. Creating the player",
        content: "The player needs a position, dimensions, horizontal and vertical velocity, and a grounded state. A structure keeps these related properties together."
      },
      {
        title: "2. Building the world",
        content: "A platformer world contains platforms that the player can stand on. Represent a platform using a Rectangle with an X position, Y position, width and height."
      },
      {
        title: "3. Player movement",
        content: "Read keyboard input to move the player. Use delta time so movement is based on elapsed time instead of frame count."
      },
      {
        title: "4. Jumping and gravity",
        content: "Apply a negative vertical velocity when the player jumps. Gravity increases downward velocity over time. The player should only jump when grounded."
      },
      {
        title: "5. Preparing for collisions",
        content: "Once the player and platforms are represented by rectangles, the next step is detecting contact and responding to it so the player can stand on platforms."
      }
    ],
    code: `#include "raylib.h"

typedef struct {
    Rectangle body;
    Vector2 velocity;
    bool grounded;
} Player;

int main(void)
{
    InitWindow(1000, 600, "Player and World");

    Player player = {
        {100, 300, 40, 50},
        {0, 0},
        false
    };

    Rectangle ground = {0, 500, 1000, 100};

    const float speed = 250.0f;
    const float gravity = 1000.0f;
    const float jumpSpeed = -450.0f;

    while (!WindowShouldClose())
    {
        float dt = GetFrameTime();

        if (IsKeyDown(KEY_RIGHT))
            player.body.x += speed * dt;

        if (IsKeyDown(KEY_LEFT))
            player.body.x -= speed * dt;

        if (player.grounded &&
            IsKeyPressed(KEY_SPACE))
        {
            player.velocity.y = jumpSpeed;
            player.grounded = false;
        }

        player.velocity.y += gravity * dt;
        player.body.y += player.velocity.y * dt;

        if (player.body.y + player.body.height >= ground.y)
        {
            player.body.y = ground.y - player.body.height;
            player.velocity.y = 0;
            player.grounded = true;
        }

        BeginDrawing();
        ClearBackground(SKYBLUE);

        DrawRectangleRec(ground, DARKGREEN);
        DrawRectangleRec(player.body, BLUE);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "Player stores the player's rectangle, velocity and grounded state.",
      "The ground is represented by a Rectangle.",
      "Keyboard input changes the horizontal position.",
      "Gravity increases vertical velocity.",
      "The ground check corrects the player's position after falling."
    ],
    practical: "Build a player and at least three platforms. Add left, right and jump controls. Test the player on different platforms.",
    questions: [
      { q: "Which structure represents a rectangular game object?", options: ["Rectangle", "Sound", "Color", "Camera2D"], answer: 0 },
      { q: "Which key is used for jumping in this example?", options: ["SPACE", "TAB", "ESCAPE", "ENTER"], answer: 0 },
      { q: "Why use delta time?", options: ["For time-based movement", "To load textures", "To create sounds", "To close the window"], answer: 0 },
      { q: "What does grounded mean?", options: ["The player stands on a surface", "The player is dead", "The camera is moving", "The game is paused"], answer: 0 },
      { q: "What happens when gravity is applied?", options: ["Downward velocity increases", "The score increases", "The window closes", "A texture loads"], answer: 0 }
    ]
  },
  {
    id: 3,
    title: "Implementing Core Game Mechanics",
    duration: "20 min",
    description: "Combine collision detection, coins, hazards, score, health and game states.",
    objectives: [
      "Implement platform collision response.",
      "Add coins and a score system.",
      "Add spikes and player damage.",
      "Create game states and an exit condition."
    ],
    sections: [
      {
        title: "1. Platform collision",
        content: "CheckCollisionRecs() detects rectangle overlap. For a platformer, check the direction of contact and correct the player's position. When landing on a platform, place the player's feet on its top surface and reset vertical velocity."
      },
      {
        title: "2. Coins and score",
        content: "Coins are collectible objects. When the player touches a coin, increase the score and mark that coin as collected. This prevents repeated collection."
      },
      {
        title: "3. Spikes and health",
        content: "Spikes are hazards. When the player touches one, reduce health. Add a damage cooldown so the player does not lose health on every frame while remaining in contact."
      },
      {
        title: "4. Game states",
        content: "Use states such as MENU, PLAYING, GAME_OVER and LEVEL_COMPLETE. These states control which game logic and interface should be displayed."
      },
      {
        title: "5. Exit door",
        content: "The exit door marks the end of a level. When the player reaches it and satisfies the level conditions, change the state to LEVEL_COMPLETE."
      }
    ],
    code: `#include "raylib.h"

typedef enum {
    PLAYING,
    GAME_OVER,
    LEVEL_COMPLETE
} GameState;

int main(void)
{
    InitWindow(900, 500, "Game Mechanics");

    Rectangle player = {100, 300, 40, 40};
    Rectangle coin = {300, 350, 20, 20};
    Rectangle spike = {500, 370, 60, 30};
    Rectangle door = {800, 320, 40, 80};

    int score = 0;
    int health = 3;
    bool coinCollected = false;

    GameState state = PLAYING;

    while (!WindowShouldClose())
    {
        if (state == PLAYING)
        {
            if (!coinCollected &&
                CheckCollisionRecs(player, coin))
            {
                score += 10;
                coinCollected = true;
            }

            if (CheckCollisionRecs(player, spike))
                health--;

            if (health <= 0)
                state = GAME_OVER;

            if (CheckCollisionRecs(player, door))
                state = LEVEL_COMPLETE;
        }

        BeginDrawing();
        ClearBackground(SKYBLUE);

        if (state == PLAYING)
        {
            DrawRectangleRec(player, BLUE);
            DrawRectangleRec(spike, RED);
            DrawRectangleRec(door, DARKGREEN);

            if (!coinCollected)
                DrawRectangleRec(coin, GOLD);

            DrawText(TextFormat("Score: %d", score), 20, 20, 20, BLACK);
            DrawText(TextFormat("Health: %d", health), 20, 50, 20, BLACK);
        }
        else if (state == GAME_OVER)
            DrawText("GAME OVER", 300, 200, 30, RED);
        else
            DrawText("LEVEL COMPLETE!", 280, 200, 30, DARKGREEN);

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "GameState defines the possible game modes.",
      "CheckCollisionRecs() detects player contact with objects.",
      "coinCollected prevents the coin from being collected more than once.",
      "score stores the player's collected points.",
      "The game state changes when health reaches zero or the player reaches the exit."
    ],
    practical: "Add three coins, two spikes and an exit door to your game. Increase score when coins are collected. Add health and a game-over screen. Add a level-complete screen when the exit is reached.",
    questions: [
      { q: "What prevents a coin from being collected repeatedly?", options: ["A collected flag", "Camera zoom", "The game title", "A compiler"], answer: 0 },
      { q: "What does CheckCollisionRecs() do?", options: ["Checks rectangle overlap", "Draws a texture", "Loads sound", "Changes the score automatically"], answer: 0 },
      { q: "What can happen when health reaches zero?", options: ["Game over", "A new coin appears", "The player gains health", "The window grows"], answer: 0 },
      { q: "What is the purpose of a game state?", options: ["Controls the current game mode", "Stores only textures", "Changes the compiler", "Replaces the player"], answer: 0 },
      { q: "What does the exit door represent?", options: ["The end of a level", "The game compiler", "A sound effect", "The player's health"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "Testing, Debugging and Improvements",
    duration: "20 min",
    description: "Test your platformer, find bugs and improve the player experience.",
    objectives: [
      "Understand common game bugs.",
      "Test movement and collisions.",
      "Debug unexpected behaviour.",
      "Improve game balance and performance."
    ],
    sections: [
      {
        title: "1. Why testing matters",
        content: "Testing helps identify errors before the game is presented to other players. Test normal actions, unusual actions and situations that may expose bugs."
      },
      {
        title: "2. Testing player movement",
        content: "Check movement at different frame rates, test jumping near platform edges and verify that the player cannot move outside intended boundaries."
      },
      {
        title: "3. Testing collisions",
        content: "Test landing on every platform, touching spikes, collecting coins and entering the exit. Look for cases where the player gets stuck, passes through a platform or receives repeated damage."
      },
      {
        title: "4. Debugging",
        content: "Use compiler messages, print statements and temporary visual markers to find errors. Check variable values such as position, velocity, health and game state."
      },
      {
        title: "5. Improving the game",
        content: "Improve the game by adjusting jump height, movement speed, obstacle spacing and level difficulty. Add clear instructions and feedback when the player collects items or completes a level."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "Debugging Example");

    Vector2 player = {100, 200};
    float speed = 200.0f;

    while (!WindowShouldClose())
    {
        float dt = GetFrameTime();

        if (IsKeyDown(KEY_RIGHT))
            player.x += speed * dt;

        if (IsKeyDown(KEY_LEFT))
            player.x -= speed * dt;

        // Keep the player inside the window.
        if (player.x < 20)
            player.x = 20;

        if (player.x > 780)
            player.x = 780;

        BeginDrawing();
        ClearBackground(RAYWHITE);

        DrawCircleV(player, 20, BLUE);

        DrawText(
            TextFormat("X: %.1f", player.x),
            20, 20, 20, BLACK
        );

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "The player position is updated from keyboard input.",
      "The boundary checks prevent the player from leaving the window.",
      "TextFormat() displays the player's X coordinate.",
      "Temporary debug text can help identify movement problems.",
      "Remove unnecessary debug output before presenting the finished game."
    ],
    practical: "Test all five levels. Record at least five bugs or improvements. Fix the most important issues and test again.",
    questions: [
      { q: "Why test a game?", options: ["To find bugs and improve quality", "To delete the game", "To disable movement", "To remove all levels"], answer: 0 },
      { q: "What can help debug player movement?", options: ["Displaying position values", "Removing all variables", "Closing the window", "Deleting the player"], answer: 0 },
      { q: "What should be tested after changing collision code?", options: ["Landing and hazard interactions", "Only the title font", "Only the file name", "The desktop wallpaper"], answer: 0 },
      { q: "What is game balancing?", options: ["Adjusting difficulty and gameplay", "Changing the compiler", "Deleting sound files", "Removing the score"], answer: 0 },
      { q: "When should temporary debug output be removed?", options: ["Before final presentation when no longer needed", "Before writing any code", "Never", "Before compiling"], answer: 0 }
    ]
  },
  {
    id: 5,
    title: "Final Build and Project Presentation",
    duration: "15 min",
    description: "Prepare the final playable game, organise the project and present your work.",
    objectives: [
      "Prepare a release build.",
      "Check project resources and files.",
      "Present the game and its features.",
      "Reflect on the development process."
    ],
    sections: [
      {
        title: "1. Final project checklist",
        content: "Check that the game starts correctly, all levels load, player controls work, collisions behave as expected, coins and score work, health is updated and the player can complete the game."
      },
      {
        title: "2. Organising the final project",
        content: "Keep source files, resources and build instructions organised. Include the required assets and explain how to compile and run the game on the intended development environment."
      },
      {
        title: "3. Release build",
        content: "Compile the project in release mode after testing. Check that the executable can find its required resources. A successful compilation alone does not guarantee that the game runs correctly on another computer."
      },
      {
        title: "4. Presenting the game",
        content: "Demonstrate the main menu, controls, player movement, levels, coins, hazards and game completion. Explain the main systems and the problems you solved during development."
      },
      {
        title: "5. Reflect on your learning",
        content: "Review what you learned about C, raylib, game loops, physics, collision detection, level design and debugging. Identify the features you would improve in a future version."
      }
    ],
    code: `// Final project build checklist

/*
1. Compile the C source code.
2. Check that the executable is created.
3. Keep required resources with the project.
4. Run the executable.
5. Test all five levels.
6. Check controls, collisions and scoring.
7. Prepare screenshots and a project explanation.
*/

#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "My Final Game");

    while (!WindowShouldClose())
    {
        BeginDrawing();
        ClearBackground(SKYBLUE);

        DrawText(
            "My Game Project",
            260, 190, 30, DARKBLUE
        );

        EndDrawing();
    }

    CloseWindow();
    return 0;
}`,
    explanations: [
      "The checklist describes the final testing process.",
      "The source code should be compiled into an executable.",
      "Resources required by the game must be available at runtime.",
      "Test the actual executable, not just whether compilation succeeds.",
      "Prepare a clear explanation of the project's features and development."
    ],
    practical: "Prepare your final five-level platformer. Run it from a clean build, capture screenshots of gameplay, write instructions for compiling and running it, and prepare a short project presentation.",
    questions: [
      { q: "What should be checked before final presentation?", options: ["All important game features", "Only the project name", "Only the desktop background", "Nothing"], answer: 0 },
      { q: "Why include resource files with a game?", options: ["The game may need them at runtime", "To replace the compiler", "To delete the executable", "To change the keyboard"], answer: 0 },
      { q: "Does successful compilation guarantee the game works correctly?", options: ["Yes, always", "No, the game must be tested", "Only on one computer", "Only with no resources"], answer: 1 },
      { q: "What is useful in a project presentation?", options: ["Demonstrating gameplay and explaining features", "Showing only the source file name", "Hiding all game features", "Deleting the game"], answer: 0 },
      { q: "What is reflection?", options: ["Reviewing what you learned and what to improve", "Changing the screen colour", "Deleting old code", "Installing raylib again"], answer: 0 }
    ]
  }
];

export default gameProjectLessons;
