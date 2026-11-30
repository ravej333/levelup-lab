
const raylibLessons = [
  {
    id: 1,
    title: "Introduction to Game Development and raylib",
    duration: "15 min",
    description:
      "Understand how games are created, what a game engine or library does, and why we are using C and raylib.",
    objectives: [
      "Understand the basic parts of a game",
      "Understand the difference between a game engine and a library",
      "Learn what raylib is",
      "Understand the learning path for this course"
    ],
    sections: [
      {
        title: "1. How is a game created?",
        content:
          "A computer game is a program that combines input, game logic, graphics, audio and rules. For example, when a player presses the right arrow key, the game reads the input, updates the player's position and redraws the screen."
      },
      {
        title: "2. What is a game loop?",
        content:
          "Most games repeatedly perform three main tasks: process input, update the game world and draw the result. This repeating process is called the game loop. A game continues looping until the player closes it or the game reaches an ending state."
      },
      {
        title: "3. What is raylib?",
        content:
          "raylib is a simple and easy-to-use programming library for learning game programming. It provides functions for opening windows, drawing shapes, loading textures, reading keyboard input, playing sounds and much more. We will use C with raylib to build 2D games."
      },
      {
        title: "4. Engine versus library",
        content:
          "A full game engine usually provides an editor and many built-in systems. A library such as raylib gives programmers functions that they use directly in their own code. With raylib, you learn how the game works instead of depending on a large visual editor."
      },
      {
        title: "5. Our learning path",
        content:
          "First we install the tools. Then we configure the compiler and raylib, create a window, draw objects, read keyboard input and build a small interactive game. Later courses cover movement, animation, collisions, physics and a complete five-level platformer."
      }
    ],
    code: `// Our first raylib program will come in Chapter 4.
//
// The basic structure of a raylib game is:
//
// 1. Initialize the window
// 2. Run the game loop
// 3. Read input and update the game
// 4. Draw the frame
// 5. Close the window
//
// We will implement each step in this course.`,
    explanations: [
      "A game receives input from the player.",
      "Game logic updates positions, scores and other values.",
      "Graphics display the updated game world.",
      "The game loop repeats these tasks many times per second.",
      "raylib provides functions that help us perform these tasks."
    ],
    practical:
      "Write down three features you want in your first game. Examples include player movement, coins, enemies, health or a game-over screen.",
    links: [
      ["raylib official website", "https://www.raylib.com/"],
      ["raylib GitHub repository", "https://github.com/raysan5/raylib"],
      ["raylib examples", "https://www.raylib.com/examples.html"],
      ["raylib cheatsheet", "https://www.raylib.com/cheatsheet/cheatsheet.html"]
    ],
    questions: [
      {
        q: "What is raylib?",
        options: [
          "A programming language",
          "A game programming library",
          "A web browser",
          "An operating system"
        ],
        answer: 1
      },
      {
        q: "Which programming language will we use with raylib?",
        options: ["C", "HTML", "SQL", "CSS"],
        answer: 0
      },
      {
        q: "What are the main tasks of a basic game loop?",
        options: [
          "Install, download and delete",
          "Input, update and draw",
          "Save, print and close",
          "Compile, upload and browse"
        ],
        answer: 1
      },
      {
        q: "What does raylib help programmers do?",
        options: [
          "Create spreadsheets",
          "Build websites only",
          "Create games with graphics, input and audio",
          "Manage databases"
        ],
        answer: 2
      },
      {
        q: "What is a major learning benefit of raylib?",
        options: [
          "It removes the need to learn programming",
          "It helps beginners understand game programming directly",
          "It automatically creates every game",
          "It only works with mobile applications"
        ],
        answer: 1
      }
    ]
  },

  {
    id: 2,
    title: "Installing VS Code and Development Tools",
    duration: "20 min",
    description:
      "Install Visual Studio Code, Git and the C/C++ extension. Understand the tools needed before compiling C and raylib programs.",
    objectives: [
      "Download and install VS Code",
      "Install the Microsoft C/C++ extension",
      "Understand GCC and Git",
      "Open a project folder in VS Code",
      "Identify the purpose of MSYS2 and Cygwin"
    ],
    sections: [
      {
        title: "1. What is VS Code?",
        content:
          "Visual Studio Code is a code editor. We will use it to create C source files, edit our game code, open the integrated terminal and manage our project. VS Code is not itself a C compiler. We must install a compiler separately."
      },
      {
        title: "2. Download and install VS Code",
        content:
          "Open the official VS Code download page. Download the Windows installer that matches your computer. Run the installer, accept the licence and complete the installation. During setup, enabling the options to add VS Code to PATH and add the Open with Code action can make project opening easier."
      },
      {
        title: "3. Install the C/C++ extension",
        content:
          "Open VS Code. Select Extensions from the left sidebar, search for C/C++ and install the Microsoft extension. It provides C/C++ language support, code completion, navigation and debugging integration. The extension does not install GCC."
      },
      {
        title: "4. What is GCC?",
        content:
          "GCC is a compiler collection. We will use its C compiler, gcc, to translate our C source code into an executable program. A compiler is required to build our game."
      },
      {
        title: "5. What is Git?",
        content:
          "Git is a version-control tool. It can download source repositories and track code changes. We will use Git to clone the raylib Quickstart project. If Git is not installed, install it from the official Git website."
      },
      {
        title: "6. MSYS2, MinGW-w64 and Cygwin",
        content:
          "MSYS2 is a Windows development environment with package management. Its UCRT64 environment provides a MinGW-w64 GCC toolchain for building native Windows programs. Cygwin is another environment that provides a Unix-like environment on Windows. W64Devkit is another option for a portable MinGW-w64 toolchain. For this course, we will use MSYS2 UCRT64 as the main path. Do not mix Cygwin compiler libraries with MinGW-w64 libraries in the same build."
      },
      {
        title: "7. Create your project folder",
        content:
          "Create a dedicated folder for game development. Keeping projects in one organised location makes it easier to find source files, build folders and assets. Avoid putting your project inside the MSYS2 installation directory."
      }
    ],
    code: `# Open PowerShell and create a workspace:

mkdir C:\\raylib-projects
cd C:\\raylib-projects

# Open this folder in VS Code:
code .

# Check whether Git is installed:
git --version

# Check whether VS Code is available:
code --version

# Note:
# GCC will be installed and checked
# in the next chapter.`,
    explanations: [
      "mkdir creates a new directory.",
      "cd changes the current directory.",
      "code . opens the current folder in VS Code.",
      "git --version checks the Git installation.",
      "code --version checks the VS Code command-line installation.",
      "If PowerShell says that code is not recognised, restart the terminal after installation or use the VS Code application to open the folder."
    ],
    practical:
      "Install VS Code and the Microsoft C/C++ extension. Install Git, create C:\\raylib-projects and open that folder in VS Code. Verify that the editor opens successfully.",
    links: [
      ["Download Visual Studio Code", "https://code.visualstudio.com/Download"],
      ["VS Code installation on Windows", "https://code.visualstudio.com/docs/setup/windows"],
      ["VS Code C/C++ extension", "https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools"],
      ["Download Git for Windows", "https://git-scm.com/downloads/win"],
      ["Download MSYS2", "https://www.msys2.org/"],
      ["Download Cygwin", "https://www.cygwin.com/"],
      ["W64Devkit project", "https://github.com/skeeto/w64devkit"]
    ],
    questions: [
      {
        q: "What is Visual Studio Code?",
        options: [
          "A code editor",
          "A C compiler",
          "A game engine",
          "A database"
        ],
        answer: 0
      },
      {
        q: "Which extension provides C/C++ support in VS Code?",
        options: [
          "Python",
          "Microsoft C/C++",
          "Live Server",
          "Prettier"
        ],
        answer: 1
      },
      {
        q: "What does GCC do?",
        options: [
          "Edits images",
          "Compiles source code",
          "Downloads games",
          "Creates folders"
        ],
        answer: 1
      },
      {
        q: "What is Git used for?",
        options: [
          "Version control and repository operations",
          "Drawing game characters",
          "Playing audio",
          "Replacing the compiler"
        ],
        answer: 0
      },
      {
        q: "Which environment are we using as the main Windows setup in this course?",
        options: [
          "Cygwin",
          "MSYS2 UCRT64",
          "A Linux virtual machine",
          "Android Studio"
        ],
        answer: 1
      }
    ]
  },

  {
    id: 3,
    title: "Installing and Configuring GCC with MSYS2",
    duration: "20 min",
    description:
      "Install the MinGW-w64 UCRT64 compiler using MSYS2, configure the Windows PATH and verify your development environment.",
    objectives: [
      "Install MSYS2",
      "Update the MSYS2 package database and system",
      "Install the UCRT64 compiler toolchain",
      "Configure PATH",
      "Verify GCC and related tools"
    ],
    sections: [
      {
        title: "1. What is MSYS2?",
        content:
          "MSYS2 provides a Windows environment with a package manager called pacman. It lets developers install compilers, build tools, libraries and other development utilities."
      },
      {
        title: "2. Install MSYS2",
        content:
          "Download MSYS2 from its official website and run the installer. Follow the installation instructions. The default installation directory is commonly C:\\msys64. After installation, open the MSYS2 UCRT64 terminal from the Start menu. Do not use the plain MSYS terminal for this course's compiler setup."
      },
      {
        title: "3. Update MSYS2",
        content:
          "MSYS2 packages are updated using pacman. Start by updating the system. If the update process asks you to close the terminal, close it, open UCRT64 again and repeat the update command if necessary."
      },
      {
        title: "4. Install the compiler toolchain",
        content:
          "Install the UCRT64 MinGW-w64 toolchain. It includes GCC and other tools used for native Windows development. We also install CMake, Ninja and Git because we will use them in the following raylib project lessons."
      },
      {
        title: "5. Configure the Windows PATH",
        content:
          "To run GCC from PowerShell or VS Code, add the UCRT64 binary folder to your Windows user PATH. With the default MSYS2 installation, the directory is C:\\msys64\\ucrt64\\bin. If you installed MSYS2 in a different location, use that location instead. Restart PowerShell and VS Code after changing PATH."
      },
      {
        title: "6. Verify the compiler",
        content:
          "Run gcc --version in a new PowerShell terminal. If GCC is installed and PATH is configured correctly, the command displays the compiler version. Also check CMake, Git and Ninja. If a command is not found, verify the installation and PATH before continuing."
      },
      {
        title: "7. Cygwin as an alternative",
        content:
          "Cygwin provides a different Unix-like environment on Windows. It is useful for some development workflows, but it is not the compiler environment selected for our main raylib path. Do not add the Cygwin bin directory to this project's compiler configuration or combine its libraries with MSYS2 UCRT64 libraries."
      }
    ],
    code: `# Run the following in the MSYS2 UCRT64 terminal.

# 1. Update MSYS2:
pacman -Syu

# If asked to close the terminal:
# Close it, reopen UCRT64 and run the update again.

# 2. Install the development tools:
pacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain mingw-w64-ucrt-x86_64-cmake mingw-w64-ucrt-x86_64-ninja git

# 3. Open a NEW PowerShell terminal after installation.

# 4. Verify the tools:
gcc --version
g++ --version
gdb --version
cmake --version
ninja --version
git --version

# Expected GCC executable location:
# C:\\msys64\\ucrt64\\bin\\gcc.exe`,
    explanations: [
      "pacman is the MSYS2 package manager.",
      "pacman -Syu updates the package database and installed packages.",
      "base-devel provides common development tools.",
      "mingw-w64-ucrt-x86_64-toolchain installs the UCRT64 compiler toolchain.",
      "CMake and Ninja are build tools used to configure and build projects.",
      "The UCRT64 bin folder contains the GCC executable.",
      "The PATH environment variable lets PowerShell find GCC without typing its full path."
    ],
    practical:
      "Install MSYS2 and the UCRT64 toolchain. Open a new PowerShell window and run gcc --version. Take note of the version displayed. Also verify cmake --version and git --version.",
    links: [
      ["MSYS2 official website", "https://www.msys2.org/"],
      ["MSYS2 package management guide", "https://www.msys2.org/docs/package-management/"],
      ["MSYS2 UCRT64 environment", "https://www.msys2.org/docs/environments/"],
      ["GCC official website", "https://gcc.gnu.org/"]
    ],
    questions: [
      {
        q: "Which terminal should we use for this course?",
        options: [
          "MSYS2 UCRT64",
          "Cygwin only",
          "Command Prompt only",
          "Python terminal"
        ],
        answer: 0
      },
      {
        q: "Which command updates MSYS2?",
        options: [
          "gcc update",
          "pacman -Syu",
          "git update",
          "cmake update"
        ],
        answer: 1
      },
      {
        q: "Which command checks the GCC version?",
        options: [
          "gcc --version",
          "gcc --install",
          "gcc --open",
          "gcc --delete"
        ],
        answer: 0
      },
      {
        q: "Which folder should be added to PATH with the default installation?",
        options: [
          "C:\\msys64\\home",
          "C:\\msys64\\ucrt64\\bin",
          "C:\\Windows\\Temp",
          "C:\\raylib-projects"
        ],
        answer: 1
      },
      {
        q: "Should Cygwin libraries and MinGW-w64 libraries be mixed in one build?",
        options: [
          "Yes, always",
          "Only for graphics",
          "No, keep toolchain environments consistent",
          "They are identical"
        ],
        answer: 2
      }
    ]
  },

  {
    id: 4,
    title: "Installing raylib and Building Your First Project",
    duration: "20 min",
    description:
      "Get the raylib Quickstart project, understand its files and build a Windows game executable using CMake and the MSYS2 UCRT64 toolchain.",
    objectives: [
      "Understand the raylib project structure",
      "Download the raylib Quickstart template",
      "Clone a GitHub repository",
      "Configure a CMake project",
      "Build and run a raylib program"
    ],
    sections: [
      {
        title: "1. What is a raylib project?",
        content:
          "A raylib project contains C source files, headers, assets and build configuration. The build system combines your source code with raylib and the required system libraries to create an executable."
      },
      {
        title: "2. Why use raylib Quickstart?",
        content:
          "The raylib-extras Quickstart repository provides a project template and build configuration that helps beginners start with raylib without manually writing every compiler and linker option. We will use it as our learning starting point."
      },
      {
        title: "3. Download the project",
        content:
          "Open PowerShell and move to C:\\raylib-projects. Use Git to clone the raylib Quickstart repository into a folder named MyFirstRaylibGame. If Git is not installed or the command is not recognised, revisit Chapter 2."
      },
      {
        title: "4. Understand the project files",
        content:
          "The template includes source code, project configuration and build files. Look for main.c, CMakeLists.txt and the README. The README describes the template's supported build workflow. Do not delete project configuration files that are required to build the game."
      },
      {
        title: "5. Configure and build with CMake",
        content:
          "Open an MSYS2 UCRT64 terminal, navigate to the project folder and configure the project using the build generator documented by the template. For the Ninja workflow shown here, CMake creates a build directory containing the generated build files. Then run the build command."
      },
      {
        title: "6. Run your game",
        content:
          "After a successful build, locate the executable in the build output directory. Run it from the terminal or open it through File Explorer. A raylib window should appear. Close the window to end the program."
      },
      {
        title: "7. If the build fails",
        content:
          "Read the first meaningful error in the terminal. Check that you are using the UCRT64 environment, that GCC and CMake are available, that the repository was cloned correctly and that the template's README instructions match the build commands. Do not randomly copy library files into system folders."
      }
    ],
    code: `# Open the MSYS2 UCRT64 terminal.

# 1. Move to the game projects folder:
cd /c/raylib-projects

# 2. Clone the official raylib-extras Quickstart:
git clone https://github.com/raylib-extras/raylib-quickstart.git MyFirstRaylibGame

# 3. Enter the project:
cd MyFirstRaylibGame

# 4. Read the template instructions:
cat README.md

# 5. Configure using CMake and Ninja:
cmake -S . -B build -G Ninja

# 6. Build the project:
cmake --build build

# 7. Find the generated executable:
find build -type f -name "*.exe"

# Run the executable using its actual path.
# Example only:
./build/MyFirstRaylibGame.exe

# IMPORTANT:
# If the template's README specifies a different
# build command or executable path, follow that
# repository version's instructions.`,
    explanations: [
      "git clone downloads a repository and creates a local working copy.",
      "cd enters the project directory.",
      "README.md contains the template's own instructions.",
      "cmake -S . -B build configures the current source directory into a build directory.",
      "-G Ninja selects Ninja as the build generator.",
      "cmake --build build compiles the configured project.",
      "The executable name and exact output path depend on the template configuration."
    ],
    practical:
      "Clone the raylib Quickstart repository, read its README, configure and build it using the UCRT64 toolchain. Run the generated executable and confirm that the raylib window opens.",
    links: [
      ["raylib official GitHub repository", "https://github.com/raysan5/raylib"],
      ["raylib releases", "https://github.com/raysan5/raylib/releases"],
      ["raylib Windows setup guide", "https://github.com/raysan5/raylib/wiki/Working-on-Windows"],
      ["raylib Quickstart repository", "https://github.com/raylib-extras/raylib-quickstart"],
      ["CMake official website", "https://cmake.org/"],
      ["Ninja build system", "https://ninja-build.org/"]
    ],
    questions: [
      {
        q: "What does git clone do?",
        options: [
          "Deletes a repository",
          "Downloads a repository",
          "Runs a game",
          "Installs Windows"
        ],
        answer: 1
      },
      {
        q: "What is the purpose of CMake?",
        options: [
          "Configure a software build",
          "Edit images",
          "Play sound",
          "Replace C"
        ],
        answer: 0
      },
      {
        q: "Which command builds a configured CMake project?",
        options: [
          "cmake --build build",
          "cmake --delete",
          "git --build",
          "gcc --window"
        ],
        answer: 0
      },
      {
        q: "Why should we read the repository README?",
        options: [
          "It contains project instructions",
          "It changes the compiler",
          "It replaces the source code",
          "It automatically runs the game"
        ],
        answer: 0
      },
      {
        q: "What should you do if the project fails to build?",
        options: [
          "Delete all files",
          "Copy random DLL files",
          "Read the first meaningful error and verify the setup",
          "Install a different operating system immediately"
        ],
        answer: 2
      }
    ]
  },

  {
    id: 5,
    title: "Your First Game Window, Drawing and Keyboard Input",
    duration: "20 min",
    description:
      "Understand raylib's window functions, drawing functions, keyboard input and the game loop by creating a simple interactive program.",
    objectives: [
      "Understand InitWindow and CloseWindow",
      "Use BeginDrawing and EndDrawing",
      "Draw shapes and text",
      "Read keyboard input",
      "Understand the game loop"
    ],
    sections: [
      {
        title: "1. Initialize the game window",
        content:
          "InitWindow(width, height, title) creates the game window. The width and height determine the window dimensions, while the title appears in its title bar."
      },
      {
        title: "2. Understand the game loop",
        content:
          "while (!WindowShouldClose()) repeats the game loop while the player has not requested to close the window. Each iteration can process keyboard input, update the game and draw the next frame."
      },
      {
        title: "3. Draw the background",
        content:
          "BeginDrawing starts drawing a new frame. ClearBackground fills the window with a background colour. EndDrawing finishes the frame and displays it."
      },
      {
        title: "4. Draw shapes and text",
        content:
          "DrawCircle, DrawRectangle and DrawText are examples of raylib drawing functions. They let you create simple game graphics without loading image files."
      },
      {
        title: "5. Read keyboard input",
        content:
          "IsKeyDown checks whether a key is currently held. IsKeyPressed checks whether a key was newly pressed during the current frame. We will use these functions to move a simple circle."
      },
      {
        title: "6. Update movement with delta time",
        content:
          "GetFrameTime returns the time taken by the previous frame in seconds. Multiplying movement speed by delta time helps keep movement consistent across computers with different frame rates."
      },
      {
        title: "7. Close the window",
        content:
          "When the loop finishes, call CloseWindow to release the window and graphics resources. Initializing and closing resources correctly is an important programming habit."
      }
    ],
    code: `#include "raylib.h"

int main(void)
{
    const int screenWidth = 800;
    const int screenHeight = 450;

    InitWindow(screenWidth, screenHeight, "My First raylib Game");

    Vector2 player = { 400.0f, 225.0f };
    const float speed = 250.0f;

    SetTargetFPS(60);

    while (!WindowShouldClose())
    {
        float deltaTime = GetFrameTime();

        if (IsKeyDown(KEY_RIGHT)) player.x += speed * deltaTime;
        if (IsKeyDown(KEY_LEFT))  player.x -= speed * deltaTime;
        if (IsKeyDown(KEY_UP))    player.y -= speed * deltaTime;
        if (IsKeyDown(KEY_DOWN))  player.y += speed * deltaTime;

        BeginDrawing();

            ClearBackground(RAYWHITE);

            DrawText("My First raylib Game", 250, 30, 24, DARKBLUE);
            DrawText("Use arrow keys to move", 270, 70, 18, DARKGRAY);

            DrawCircleV(player, 22.0f, BLUE);

        EndDrawing();
    }

    CloseWindow();

    return 0;
}`,
    explanations: [
      "#include \"raylib.h\" includes the raylib declarations.",
      "InitWindow creates an 800 by 450 pixel window.",
      "Vector2 stores the player's x and y coordinates.",
      "GetFrameTime returns the time elapsed since the previous frame.",
      "IsKeyDown checks whether an arrow key is being held.",
      "BeginDrawing and EndDrawing mark the drawing section.",
      "ClearBackground clears the previous frame.",
      "DrawCircleV draws the player at its current position.",
      "WindowShouldClose detects a request to close the window.",
      "CloseWindow releases the window resources."
    ],
    practical:
      "Run the example and move the circle using the arrow keys. Modify the circle colour, radius, player speed and window title. Add a second shape somewhere in the game window.",
    links: [
      ["raylib cheatsheet", "https://www.raylib.com/cheatsheet/cheatsheet.html"],
      ["raylib examples", "https://www.raylib.com/examples.html"],
      ["raylib core examples", "https://www.raylib.com/examples/core/loader.html"],
      ["raylib GitHub repository", "https://github.com/raysan5/raylib"]
    ],
    questions: [
      {
        q: "Which function creates the raylib window?",
        options: [
          "BeginDrawing",
          "InitWindow",
          "DrawText",
          "CloseWindow"
        ],
        answer: 1
      },
      {
        q: "Which function checks whether the window should close?",
        options: [
          "WindowShouldClose",
          "IsKeyDown",
          "GetFrameTime",
          "ClearBackground"
        ],
        answer: 0
      },
      {
        q: "Which function starts drawing a frame?",
        options: [
          "CloseWindow",
          "InitWindow",
          "BeginDrawing",
          "DrawCircle"
        ],
        answer: 2
      },
      {
        q: "What does GetFrameTime return?",
        options: [
          "Player health",
          "Elapsed time for the previous frame in seconds",
          "Window width",
          "Number of keys pressed"
        ],
        answer: 1
      },
      {
        q: "Which function checks if a key is being held?",
        options: [
          "IsKeyDown",
          "DrawText",
          "EndDrawing",
          "InitWindow"
        ],
        answer: 0
      }
    ]
  }
];

export default raylibLessons;
