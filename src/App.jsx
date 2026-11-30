import { useEffect, useState } from "react";
import Auth from "./Auth";
import { supabase } from "./lib/supabase";

import raylibLessons from "./raylibLessons";
import twoDGameLessons from "./twoDGameLessons";
import gameMechanicsLessons from "./gameMechanicsLessons";
import gameProjectLessons from "./gameProjectLessons";
import StudentAchievements from "./StudentAchievements";
import StudentCertificates from "./StudentCertificates";
import StudentProfile from "./StudentProfile";
import LearningAnalytics from "./LearningAnalytics";

import "./App.css";

const cChapters = [
  {
    id: 1,
    title: "Introduction to C Programming",
    duration: "15 min",
    description: "Understand programming, C language, compilers and your first program.",
    objectives: ["Understand programming", "Learn C basics", "Understand compilers", "Write your first C program"],
    sections: [
      { title: "What is programming?", content: "Programming means giving instructions to a computer. In game development, programming controls movement, enemies, collisions, scoring and game rules." },
      { title: "What is C?", content: "C is a general-purpose programming language used in systems software and performance-focused applications. It is useful for understanding memory and computer operations." },
      { title: "What is a compiler?", content: "A compiler translates source code into a form that a computer can execute." },
      { title: "Your first program", content: "The main function is the entry point of a standard C program." }
    ],
    code: `#include <stdio.h>

int main(void)
{
    printf("Hello, Game Developer!\\n");
    return 0;
}`,
    explanations: ["stdio.h provides printf().", "main() is the program entry point.", "printf() displays text.", "return 0 indicates successful completion."],
    practical: "Write a C program that prints your name, favourite game and the message I am learning C.",
    questions: [
      { q: "What is programming?", options: ["Playing a game", "Giving instructions to a computer", "Drawing images", "Installing software"], answer: 1 },
      { q: "Which language are we learning?", options: ["Java", "Python", "C", "HTML"], answer: 2 },
      { q: "Which function is the entry point?", options: ["main()", "printf()", "scanf()", "display()"], answer: 0 },
      { q: "What does printf() do?", options: ["Reads a file", "Displays output", "Creates a compiler", "Stops a program"], answer: 1 },
      { q: "What does return 0 commonly indicate?", options: ["An error", "A loop", "Successful completion", "A new variable"], answer: 2 }
    ]
  },
  {
    id: 2,
    title: "Variables, Data Types and Operators",
    duration: "15 min",
    description: "Learn how to store and work with game data.",
    objectives: ["Understand variables", "Identify data types", "Use operators", "Represent player properties"],
    sections: [
      { title: "Variables", content: "A variable is a named storage location. A game can store player health, score, speed and position in variables." },
      { title: "Data types", content: "int stores whole numbers, float stores decimal numbers, double stores more precise decimal numbers and char stores a character." },
      { title: "Operators", content: "Arithmetic operators include +, -, * and /. Comparison operators such as ==, > and < compare values." },
      { title: "Game example", content: "A game can store health, score and movement speed in variables." }
    ],
    code: `#include <stdio.h>

int main(void)
{
    int health = 100;
    int score = 0;
    float speed = 250.5f;

    score = score + 10;

    printf("Health: %d\\n", health);
    printf("Score: %d\\n", score);
    printf("Speed: %.1f\\n", speed);

    return 0;
}`,
    explanations: ["int stores whole numbers.", "float stores decimal values.", "score = score + 10 increases the score.", "%d and %f are format specifiers."],
    practical: "Create variables for player health, score and speed. Print all three values and increase the score by 20.",
    questions: [
      { q: "Which type stores whole numbers?", options: ["int", "float", "char", "void"], answer: 0 },
      { q: "Which type can store 12.5?", options: ["int", "float", "char", "void"], answer: 1 },
      { q: "Which operator adds values?", options: ["-", "+", "/", "=="], answer: 1 },
      { q: "What does score = score + 10 do?", options: ["Deletes score", "Adds 10", "Sets score to zero", "Compares score"], answer: 1 },
      { q: "Which format specifier is commonly used for int?", options: ["%f", "%c", "%d", "%s"], answer: 2 }
    ]
  },
  {
    id: 3,
    title: "Conditions and Loops",
    duration: "20 min",
    description: "Make decisions and repeat actions using C.",
    objectives: ["Understand if and else", "Use comparison operators", "Understand loops", "Connect conditions to games"],
    sections: [
      { title: "Conditions", content: "Games make decisions. If player health reaches zero, the game may show a game-over screen." },
      { title: "Comparison operators", content: "Operators such as ==, !=, >, <, >= and <= compare values. == compares values, while = assigns a value." },
      { title: "Loops", content: "A loop repeats a block of code. A for loop is useful when the number of repetitions is known. A while loop continues while its condition is true." },
      { title: "Game example", content: "This example checks health and displays a countdown." }
    ],
    code: `#include <stdio.h>

int main(void)
{
    int health = 0;

    if (health <= 0)
        printf("Game Over!\\n");
    else
        printf("Keep playing!\\n");

    for (int i = 3; i > 0; i--)
        printf("%d\\n", i);

    return 0;
}`,
    explanations: ["if checks a condition.", "else runs when the if condition is false.", "for repeats a block of code.", "i-- decreases the counter."],
    practical: "Write a program that checks whether player health is above zero. Print Player Alive or Game Over.",
    questions: [
      { q: "Which statement makes a decision?", options: ["if", "printf", "include", "return"], answer: 0 },
      { q: "Which operator means equal to?", options: ["=", "==", "!=", "++"], answer: 1 },
      { q: "Which loop is useful for a known number of repetitions?", options: ["if", "switch", "for", "return"], answer: 2 },
      { q: "What does i-- do?", options: ["Increases i", "Decreases i", "Deletes i", "Prints i"], answer: 1 },
      { q: "When does else execute?", options: ["When if is false", "Always first", "Only in a loop", "Never"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "Functions and Arrays",
    duration: "15 min",
    description: "Organise your code and work with collections of values.",
    objectives: ["Understand functions", "Pass arguments", "Understand arrays", "Organise game logic"],
    sections: [
      { title: "Functions", content: "A function is a reusable block of code that performs a particular task." },
      { title: "Function parameters", content: "Parameters allow information to be passed into a function. A function can also return a result." },
      { title: "Arrays", content: "An array stores multiple values of the same data type. Array indexes start at zero." },
      { title: "Game example", content: "A game can use a function to calculate a score and an array to store scores from multiple levels." }
    ],
    code: `#include <stdio.h>

int addScore(int currentScore, int points)
{
    return currentScore + points;
}

int main(void)
{
    int levelScores[3] = {10, 20, 30};
    int total = addScore(levelScores[0], 5);

    printf("New score: %d\\n", total);
    return 0;
}`,
    explanations: ["addScore receives two integer arguments.", "return sends a result back.", "levelScores stores three integers.", "levelScores[0] accesses the first element."],
    practical: "Create an array containing five coin values. Write a function that receives two integers and returns their sum.",
    questions: [
      { q: "What is a function?", options: ["Reusable code", "A data type", "A compiler", "An array index"], answer: 0 },
      { q: "Which keyword sends a value back?", options: ["break", "return", "include", "while"], answer: 1 },
      { q: "What is the first array index?", options: ["1", "2", "-1", "0"], answer: 3 },
      { q: "What does int values[5] declare?", options: ["Five integers", "Five functions", "One character", "A pointer only"], answer: 0 },
      { q: "Can a function receive arguments?", options: ["No", "Yes", "Only in games", "Only with arrays"], answer: 1 }
    ]
  },
  {
    id: 5,
    title: "Pointers, Structures and Mini Project",
    duration: "20 min",
    description: "Learn pointers and structures and create a simple game data model.",
    objectives: ["Understand pointers", "Understand memory addresses", "Create structures", "Represent a player"],
    sections: [
      { title: "Pointers", content: "A pointer is a variable that stores the memory address of another object." },
      { title: "Address operator", content: "The & operator obtains the address of a variable. The * operator is used in pointer declarations and to access a pointed-to value." },
      { title: "Structures", content: "A structure groups related variables together. A player might have position, health and score." },
      { title: "Player data", content: "This example creates a Player structure and uses a pointer to update its score." }
    ],
    code: `#include <stdio.h>

typedef struct
{
    float x;
    float y;
    int health;
    int score;
} Player;

int main(void)
{
    Player player = {100.0f, 200.0f, 100, 0};
    Player *playerPointer = &player;

    playerPointer->score = 50;

    printf("Health: %d\\n", player.health);
    printf("Score: %d\\n", player.score);

    return 0;
}`,
    explanations: ["typedef struct defines Player.", "x and y store position.", "playerPointer stores the address of player.", "-> accesses a structure member through a pointer."],
    practical: "Create a Player structure containing x, y, health and score. Use a pointer to change the score.",
    questions: [
      { q: "What does a pointer store?", options: ["Text", "A memory address", "A loop", "A function name only"], answer: 1 },
      { q: "Which operator obtains a variable's address?", options: ["*", "&", "->", "%"], answer: 1 },
      { q: "Which keyword defines a structure?", options: ["struct", "class", "array", "define"], answer: 0 },
      { q: "What does -> access?", options: ["A structure member through a pointer", "A loop", "A file", "A compiler"], answer: 0 },
      { q: "Why use a Player structure?", options: ["Group player properties", "Install C", "Create a compiler", "Replace main()"], answer: 0 }
    ]
  }
];

const courseInfo = {
  c: {
    title: "C Programming Fundamentals",
    level: "Beginner",
    duration: "85 min",
    chapters: cChapters
  },
  raylib: {
    title: "Getting Started with raylib",
    level: "Beginner",
    duration: "85 min",
    chapters: raylibLessons
  },
  "2d": {
    title: "2D Game Development",
    level: "Intermediate",
    duration: "90 min",
    chapters: twoDGameLessons
  },
  physics: {
    title: "Game Mechanics and Physics",
    level: "Intermediate",
    duration: "90 min",
    chapters: gameMechanicsLessons
  },
  project: {
    title: "Build Your First Complete Game",
    level: "Project based",
    duration: "90 min",
    chapters: gameProjectLessons
  }
};

const COURSE_ORDER = ["c", "raylib", "2d", "physics", "project"];

const courseCards = [
  { id: "c", title: "C Programming Fundamentals", level: "Beginner", icon: "C", color: "purple", description: "Learn variables, conditions, loops, functions, arrays, pointers and structures." },
  { id: "raylib", title: "Getting Started with raylib", level: "Beginner", icon: "🎮", color: "green", description: "Install VS Code, GCC and raylib. Create a window and move a player." },
  { id: "2d", title: "2D Game Development", level: "Intermediate", icon: "🕹️", color: "orange", description: "Learn sprites, movement, collisions, camera, coins and level design." },
  { id: "physics", title: "Game Mechanics and Physics", level: "Intermediate", icon: "⚙️", color: "pink", description: "Learn gravity, jumping, collision response, enemies, traps, health and game states." },
  { id: "project", title: "Build Your First Complete Game", level: "Project based", icon: "🚀", color: "blue", description: "Build and test your own complete five-level platformer." }
];

// Progress is stored per authenticated student in Supabase.
function mapProgressRows(rows = []) {
  const result = {};

  for (const row of rows) {
    if (!result[row.course_id]) result[row.course_id] = {};
    result[row.course_id][row.chapter_id] = {
      passed: Boolean(row.passed),
      percentage: Number(row.percentage ?? 0),
      completedAt: row.completed_at || null,
    };
  }

  return result;
}

function getPassedCount(progress, courseId) {
  const course = courseInfo[courseId];
  if (!course) return 0;

  return course.chapters.filter(
    chapter => progress[courseId]?.[chapter.id]?.passed
  ).length;
}

function isCourseUnlocked(progress, courseId) {
  // DEVELOPMENT MODE: keep every course unlocked while building the website.
  // Restore sequential course locking before launching LevelUp Lab.
  return COURSE_ORDER.includes(courseId);
}


export default function App() {
  const [page, setPage] = useState("home");
  const [courseId, setCourseId] = useState("c");
  const [chapterId, setChapterId] = useState(1);
  const [progress, setProgress] = useState({});
  const [progressLoading, setProgressLoading] = useState(false);
  const [progressError, setProgressError] = useState("");
  const [quizSaving, setQuizSaving] = useState(false);
  const [answers, setAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showPractical, setShowPractical] = useState(false);

  // Real student account from Supabase Auth
  const [student, setStudent] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Load the student's profile stored in Supabase.
  async function loadStudentProfile(user) {
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("full_name, avatar, role")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Could not load student profile:", error.message);
    }

    setStudent({
      id: user.id,
      name:
        profile?.full_name ||
        user.user_metadata?.full_name ||
        user.email?.split("@")[0] ||
        "Student",
      email: user.email || "",
      avatar: profile?.avatar || "🎮",
      role: profile?.role || "student",
      level: "Beginner",
    });

    setAuthLoading(false);
  }

  // Restore an existing Supabase session and listen for login/logout changes.
  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!active) return;

      if (error) {
        console.error("Session restore failed:", error.message);
        setAuthLoading(false);
        return;
      }

      if (data.session?.user) {
        await loadStudentProfile(data.session.user);
      } else {
        setStudent(null);
        setAuthLoading(false);
      }
    }

    restoreSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        if (_event === "SIGNED_IN") {
          Promise.resolve().then(async () => {
            const { error: loginError } = await supabase
              .from("login_events")
              .insert({ user_id: session.user.id });
            if (loginError) console.error("Could not record login event:", loginError.message);
          });
        }
        Promise.resolve().then(() => {
          if (active) loadStudentProfile(session.user);
        });
      } else {
        setStudent(null);
        setAuthLoading(false);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load only the signed-in student's progress from Supabase.
  useEffect(() => {
    let active = true;

    async function loadProgress() {
      if (!student?.id) {
        setProgress({});
        setProgressError("");
        setProgressLoading(false);
        return;
      }

      setProgressLoading(true);
      setProgressError("");

      const { data, error } = await supabase
        .from("chapter_progress")
        .select("course_id, chapter_id, passed, percentage, completed_at")
        .eq("user_id", student.id);

      if (!active) return;

      if (error) {
        console.error("Could not load course progress:", error.message);
        setProgressError("Could not load your saved progress: " + error.message);
        setProgress({});
      } else {
        setProgress(mapProgressRows(data || []));
      }

      setProgressLoading(false);
    }

    loadProgress();
    return () => { active = false; };
  }, [student?.id]);

  const course = courseInfo[courseId];
  const chapters = course?.chapters || [];
  const chapter = chapters.find(item => item.id === chapterId);
  const courseProgress = progress[courseId] || {};

  const passedCount = getPassedCount(progress, courseId);
  const isPassed = Boolean(courseProgress[chapterId]?.passed);
  const allPassed =
    chapters.length > 0 && passedCount === chapters.length;

  const questions = chapter?.questions || [];

  const quizScore = questions.reduce(
    (score, question, index) =>
      score + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const quizPercentage = questions.length
    ? Math.round((quizScore / questions.length) * 100)
    : 0;

  // Navigate home
  function returnHome() {
    setPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Successful Supabase login or registration.
  function handleLogin() {
    setShowAuth(false);
    setPage("dashboard");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Save changes to the real student's Supabase profile.
  async function handleProfileUpdate(updatedProfile) {
    if (!student) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: updatedProfile.name,
        avatar: updatedProfile.avatar,
      })
      .eq("id", student.id);

    if (error) {
      alert("Profile update failed: " + error.message);
      return;
    }

    setStudent(previous => ({
      ...previous,
      name: updatedProfile.name,
      avatar: updatedProfile.avatar,
    }));
  }

  // Sign out of the real Supabase account.
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Logout failed: " + error.message);
      return;
    }

    setStudent(null);
    setShowAuth(false);
    setPage("home");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Open the student's dashboard.
  function openStudentDashboard() {
    if (!student) {
      setShowAuth(true);
      return;
    }

    setPage("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Open course
  function openCourse(id) {
    if (!isCourseUnlocked(progress, id)) {
      alert("Complete the previous course to unlock this course.");
      return;
    }

    setCourseId(id);
    setChapterId(1);
    setAnswers({});
    setQuizSubmitted(false);
    setShowPractical(false);
    setPage("lesson");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Open chapter
  function openChapter(id) {
    if (id > 1 && !courseProgress[id - 1]?.passed) {
      return;
    }

    setChapterId(id);
    setAnswers({});
    setQuizSubmitted(false);
    setShowPractical(false);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Save every quiz attempt and update chapter progress after a passing score.
  async function submitQuiz() {
    if (!student?.id) {
      alert("Please log in before submitting a quiz so your result can be saved.");
      setShowAuth(true);
      return;
    }

    if (quizSaving) return;

    setQuizSaving(true);
    setProgressError("");

    const passed = quizPercentage >= 85;
    const completedAt = new Date().toISOString();

    const { error: attemptError } = await supabase
      .from("quiz_attempts")
      .insert({
        user_id: student.id,
        course_id: courseId,
        chapter_id: chapterId,
        score: quizPercentage,
        passed,
      });

    if (attemptError) {
      console.error("Could not save quiz attempt:", attemptError.message);
      setProgressError("Your quiz result could not be saved: " + attemptError.message);
      setQuizSaving(false);
      return;
    }

    if (passed) {
      const { error: progressErrorFromDb } = await supabase
        .from("chapter_progress")
        .upsert({
          user_id: student.id,
          course_id: courseId,
          chapter_id: chapterId,
          passed: true,
          percentage: quizPercentage,
          completed_at: completedAt,
          updated_at: completedAt,
        }, { onConflict: "user_id,course_id,chapter_id" });

      if (progressErrorFromDb) {
        console.error("Could not save chapter progress:", progressErrorFromDb.message);
        setProgressError("Quiz attempt was saved, but chapter progress could not be saved: " + progressErrorFromDb.message);
        setQuizSaving(false);
        return;
      }

      setProgress(previous => ({
        ...previous,
        [courseId]: {
          ...(previous[courseId] || {}),
          [chapterId]: {
            passed: true,
            percentage: quizPercentage,
            completedAt,
          },
        },
      }));
    }

    setQuizSubmitted(true);
    setQuizSaving(false);
  }

  // Reset quiz
  function resetQuiz() {
    setAnswers({});
    setQuizSubmitted(false);
  }

  // Home, Courses, About and Dashboard pages
  if (
    page === "home" ||
    page === "courses" ||
    page === "about" ||
    page === "dashboard" ||
    page === "admin"
  ) {
    return (
      <div className="home-page">

        {authLoading && (
          <div className="auth-status" role="status">
            Checking your account...
          </div>
        )}

        {/* Navigation */}
        <header className="home-navbar">
          <button className="brand" onClick={returnHome}>
            <BrandMark />
            <span>LevelUp <strong>Lab</strong></span>
          </button>

          <nav className="home-nav">
            <button
              className={page === "home" ? "nav-active" : ""}
              onClick={returnHome}
            >
              Home
            </button>

            <button
              className={page === "courses" ? "nav-active" : ""}
              onClick={() => setPage("courses")}
            >
              Courses
            </button>

            <button
              className={page === "about" ? "nav-active" : ""}
              onClick={() => setPage("about")}
            >
              About
            </button>
          </nav>

          <div className="navbar-actions">
            {student ? (
              <>
                <button
                  className="dashboard-nav-button"
                  onClick={openStudentDashboard}
                >
                  My Dashboard
                </button>

                {student.role === "admin" && (
                  <button
                    className="dashboard-nav-button"
                    onClick={() => setPage("admin")}
                  >
                    Admin Panel
                  </button>
                )}

                <button
                  className="primary-button"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                className="primary-button"
                onClick={() => setShowAuth(true)}
              >
                Student Login
              </button>
            )}
          </div>
        </header>

        {/* Home page */}
        {page === "home" && (
          <>
            <section className="home-hero">
              <div className="hero-copy">
                <span className="hero-tag">
                  YOUR GAME DEVELOPMENT JOURNEY STARTS HERE
                </span>

                <h1>
                  Learn to Code.
                  <br />
                  <span>Build Your Own Games.</span>
                </h1>

                <p>
                  Learn C programming and raylib through practical lessons,
                  interactive questions and real game development projects.
                </p>

                <button
                  className="primary-button hero-button"
                  onClick={() => setPage("courses")}
                >
                  Explore Courses →
                </button>

                <div className="hero-stats">
                  <div>
                    <strong>5</strong>
                    <span>Courses</span>
                  </div>

                  <div>
                    <strong>25</strong>
                    <span>Chapters</span>
                  </div>

                  <div>
                    <strong>85%</strong>
                    <span>Pass requirement</span>
                  </div>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-code-card">
                  <div className="hero-code-top">
                    <span>● ● ●</span>
                    <span>main.c</span>
                  </div>

                  <pre>{`#include "raylib.h"

int main(void)
{
    InitWindow(800, 450, "My Game");

    while (!WindowShouldClose())
    {
        BeginDrawing();
        ClearBackground(SKYBLUE);
        DrawText("Hello Game!", 280, 200,
                 30, DARKBLUE);
        EndDrawing();
    }

    CloseWindow();
    return 0;
}`}</pre>

                  <div className="code-status">
                    ● Ready to build your first game
                  </div>
                </div>

                <div className="floating-game-icon">🎮</div>
              </div>
            </section>

            <section className="home-features">
              <div className="section-heading">
                <span>LEARN BY DOING</span>
                <h2>Everything you need to start building games</h2>
                <p>
                  Learn concepts, understand code and practise what you learn.
                </p>
              </div>

              <div className="feature-grid">
                <article className="feature-card">
                  <span>📚</span>
                  <h3>Detailed Lessons</h3>
                  <p>Learn programming step by step.</p>
                </article>

                <article className="feature-card">
                  <span>💻</span>
                  <h3>Real Code Examples</h3>
                  <p>Understand actual C and raylib examples.</p>
                </article>

                <article className="feature-card">
                  <span>🎯</span>
                  <h3>Interactive Quizzes</h3>
                  <p>Test your understanding after each chapter.</p>
                </article>

                <article className="feature-card">
                  <span>🎮</span>
                  <h3>Practical Projects</h3>
                  <p>Build your own games as you progress.</p>
                </article>
              </div>
            </section>

            <section className="home-courses">
              <div className="section-heading">
                <span>YOUR LEARNING PATH</span>
                <h2>Explore our courses</h2>
                <p>Choose any course and learn at your own pace.</p>
              </div>

              <CourseGrid
                progress={progress}
                openCourse={openCourse}
              />
            </section>

            <section className="home-cta">
              <h2>Your first game starts with one lesson.</h2>
              <p>
                Start learning programming and turn your ideas into playable games.
              </p>

              <button
                className="primary-button"
                onClick={() => setPage("courses")}
              >
                Start Learning →
              </button>
            </section>
          </>
        )}

        {/* Courses page */}
        {page === "courses" && (
          <main className="catalogue-page">
            <button className="back-button" onClick={returnHome}>
              ← Back to Home
            </button>

            <div className="section-heading">
              <span>LEARNING LIBRARY</span>
              <h1>Explore Courses</h1>
              <p>
                All five courses are open during development.
                Learn at your own pace.
              </p>
            </div>

            <CourseGrid
              progress={progress}
              openCourse={openCourse}
            />
          </main>
        )}

        {/* Student dashboard */}
        {page === "dashboard" && progressLoading && (
          <div className="auth-status" role="status">Loading your saved learning progress...</div>
        )}
        {page === "dashboard" && progressError && (
          <div className="feedback error" role="alert"><p>{progressError}</p></div>
        )}
        {page === "dashboard" && (
          student ? (
            <StudentDashboard
              progress={progress}
              courseCards={courseCards}
              courseInfo={courseInfo}
              onContinue={openCourse}
              onSignOut={handleLogout}
              student={student}
              onProfileUpdate={handleProfileUpdate}
            />
          ) : (
            <main className="dashboard-loading">
              <h2>Student login required</h2>
              <p>Please log in to view your learning dashboard.</p>

              <button
                className="primary-button"
                onClick={() => setShowAuth(true)}
              >
                Student Login
              </button>
            </main>
          )
        )}

        {/* Admin dashboard */}
        {page === "admin" && (
          student?.role === "admin" ? (
            <AdminDashboard
              student={student}
              onBack={() => setPage("home")}
            />
          ) : (
            <main className="dashboard-loading">
              <h2>Administrator access required</h2>
              <p>This page is available only to approved administrators.</p>
              <button className="primary-button" onClick={returnHome}>Back to Home</button>
            </main>
          )
        )}

        {/* About page */}
        {page === "about" && (
          <main className="about-page">
            <button className="back-button" onClick={returnHome}>
              ← Back to Home
            </button>

            <span className="hero-tag">ABOUT THE PLATFORM</span>

            <h1>Welcome to LevelUp Lab</h1>

            <p>
              LevelUp Lab is a beginner-friendly game development learning
              platform. It guides learners through C programming and raylib
              using lessons, code examples, questions, quizzes and practical
              activities.
            </p>

            <h2>Our learning approach</h2>

            <div className="about-steps">
              {["Use", "Understand", "Modify", "Create", "Reflect"].map(
                (step, index) => (
                  <div key={step}>
                    <span>{index + 1}</span>
                    <strong>{step}</strong>
                  </div>
                )
              )}
            </div>

            <button
              className="primary-button"
              onClick={() => setPage("courses")}
            >
              Explore Courses →
            </button>
          </main>
        )}

        {/* Supabase authentication modal */}
        {showAuth && (
          <div className="demo-overlay" onMouseDown={() => setShowAuth(false)}>
            <section
              className="demo-login-card"
              onMouseDown={event => event.stopPropagation()}
            >
              <button
                className="demo-close"
                onClick={() => setShowAuth(false)}
                aria-label="Close"
              >
                ×
              </button>
              <Auth onLogin={handleLogin} />
            </section>
          </div>
        )}

        <footer className="home-footer">
          <strong>LevelUp Lab</strong>
          <span>Learn. Build. Play. Repeat.</span>
        </footer>
      </div>
    );
  }

  // Invalid course or chapter
  if (!chapter) {
    return (
      <div className="simple-page">
        <button onClick={() => setPage("courses")}>
          Back to courses
        </button>

        <h1>Course not found</h1>
      </div>
    );
  }

  // Lesson page
  return (
    <div className="app-shell">

      {/* Lesson navigation */}
      <header className="topbar">
        <button className="brand" onClick={returnHome}>
          <BrandMark />
          <span>LevelUp <strong>Lab</strong></span>
        </button>

        <nav className="lesson-top-nav">
          <button onClick={returnHome}>Home</button>
          <button onClick={() => setPage("courses")}>Courses</button>
        </nav>

        <div className="topbar-right">
          <span className="course-label">{course.title}</span>

          {student ? (
            <button
              className="lesson-profile-button"
              onClick={openStudentDashboard}
            >
              <span className="avatar">
                {student.avatar ||
                  student.name?.charAt(0).toUpperCase() ||
                  "A"}
              </span>
              <span>Profile</span>
            </button>
          ) : (
            <button
              className="secondary-button lesson-login-button"
              onClick={() => setShowAuth(true)}
            >
              Student Login
            </button>
          )}
        </div>
      </header>

      {/* Course progress */}
      {progressLoading && (
        <div className="auth-status" role="status">Loading your saved learning progress...</div>
      )}
      <div className="course-progress">
        <div className="progress-info">
          <span>Course progress</span>
          <strong>
            {passedCount} / {chapters.length} chapters passed
          </strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${
                chapters.length
                  ? (passedCount / chapters.length) * 100
                  : 0
              }%`
            }}
          />
        </div>
      </div>

      <div className="learning-layout">

        {/* Course sidebar */}
        <aside className="sidebar">
          <button
            className="back-button sidebar-back"
            onClick={() => setPage("courses")}
          >
            ← All courses
          </button>

          <div className="sidebar-course-title">
            {course.title}
          </div>

          <div className="sidebar-heading">
            COURSE CONTENT
          </div>

          {chapters.map(item => {
            const completed = Boolean(
              courseProgress[item.id]?.passed
            );

            const locked =
              item.id > 1 &&
              !courseProgress[item.id - 1]?.passed;

            return (
              <button
                key={item.id}
                className={`chapter-link ${
                  chapterId === item.id ? "active" : ""
                }`}
                disabled={locked}
                onClick={() => openChapter(item.id)}
              >
                <span
                  className={`chapter-number ${
                    completed ? "complete" : ""
                  }`}
                >
                  {completed ? "✓" : item.id}
                </span>

                <span className="chapter-link-text">
                  <strong>{item.title}</strong>
                  <small>{item.duration}</small>
                </span>

                {locked && <span className="lock">🔒</span>}
              </button>
            );
          })}

          <div className="sidebar-note">
            <span>🎯</span>
            <strong>Learning goal</strong>
            <p>
              Understand concepts and apply them to real game development.
            </p>
          </div>
        </aside>

        {/* Lesson content */}
        <main className="lesson-content">

          {allPassed && (
            <div className="completion-banner">
              <span>🏆</span>
              <div>
                <strong>Course completed!</strong>
                <p>You have passed all five chapter quizzes.</p>
              </div>
            </div>
          )}

          <div className="lesson-breadcrumb">
            <button onClick={() => setPage("courses")}>
              Courses
            </button>
            <span>/</span>
            {course.title}
            <span>/</span>
            Chapter {chapter.id}
          </div>

          <div className="lesson-heading">
            <div>
              <div className="chapter-tag">
                CHAPTER {chapter.id} OF {chapters.length}
              </div>

              <h1>{chapter.title}</h1>
              <p>{chapter.description}</p>
            </div>

            <span className="duration-pill">
              ◷ {chapter.duration}
            </span>
          </div>

          {/* Learning objectives */}
          <section className="lesson-card objectives-card">
            <h2>🎯 What you will learn</h2>

            <div className="objective-grid">
              {(chapter.objectives || []).map(objective => (
                <div className="objective" key={objective}>
                  <span>✓</span>
                  {objective}
                </div>
              ))}
            </div>
          </section>

          {/* Lesson explanation */}
          <section className="lesson-card">
            <div className="section-label">LESSON</div>
            <h2>Learn the concept</h2>

            {(chapter.sections || []).map(section => (
              <article
                className="lesson-section"
                key={section.title}
              >
                <h3>{section.title}</h3>
                <p>{section.content}</p>
              </article>
            ))}

            {chapter.links && (
              <div className="resource-links">
                <h3>Official learning resources</h3>

                {chapter.links.map(([name, url]) => (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    key={name}
                  >
                    {name} ↗
                  </a>
                ))}
              </div>
            )}
          </section>

          {/* Code walkthrough */}
          <section className="lesson-card">
            <div className="section-label">CODE WALKTHROUGH</div>
            <h2>Study the code</h2>

            <p className="muted">
              Read the complete program and understand each important statement.
            </p>

            <div className="code-window">
              <div className="code-toolbar">
                <span><i /><i /><i /></span>
                <span>main.c</span>

                <button
                  onClick={() =>
                    navigator.clipboard?.writeText(chapter.code || "")
                  }
                >
                  Copy code
                </button>
              </div>

              <pre>
                <code>{chapter.code}</code>
              </pre>
            </div>

            <h3 className="subheading">Code explained</h3>

            <ul className="explanation-list">
              {(chapter.explanations || []).map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </section>

          {/* Quick checkpoint */}
          {chapter.checkpoint && (
            <section className="lesson-card checkpoint-card">
              <div className="section-label">
                QUICK KNOWLEDGE CHECK
              </div>

              <h2>Test your understanding</h2>
              <p>{chapter.checkpoint.question}</p>

              <div className="answer-options">
                {chapter.checkpoint.options.map((option, index) => (
                  <button
                    key={option}
                    className={`answer-option ${
                      answers.checkpoint === index ? "selected" : ""
                    }`}
                    onClick={() =>
                      setAnswers(previous => ({
                        ...previous,
                        checkpoint: index
                      }))
                    }
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {option}
                  </button>
                ))}
              </div>

              {answers.checkpoint !== undefined && (
                <div
                  className={`feedback ${
                    answers.checkpoint === chapter.checkpoint.answer
                      ? "success"
                      : "error"
                  }`}
                >
                  <strong>
                    {answers.checkpoint === chapter.checkpoint.answer
                      ? "Correct answer!"
                      : "Not quite. Try again."}
                  </strong>

                  <p>{chapter.checkpoint.explanation}</p>
                </div>
              )}
            </section>
          )}

          {/* Practical task */}
          <section className="lesson-card practical-card">
            <div className="section-label">HANDS-ON PRACTICE</div>
            <h2>🛠️ Your coding challenge</h2>
            <p>{chapter.practical}</p>

            <button
              className="secondary-button"
              onClick={() => setShowPractical(!showPractical)}
            >
              {showPractical
                ? "Hide instructions"
                : "Start practical task"}
            </button>

            {showPractical && (
              <div className="practical-instructions">
                <strong>
                  Complete this task in your development environment.
                </strong>

                <ol>
                  <li>Open your code editor.</li>
                  <li>Create or open your project source file.</li>
                  <li>Write and compile your solution.</li>
                  <li>Run the program and check its output.</li>
                  <li>Return here and take the chapter quiz.</li>
                </ol>

                <p className="muted">
                  Automatic code execution and task submission will be added later.
                </p>
              </div>
            )}
          </section>

          {/* Chapter quiz */}
          <section className="lesson-card quiz-card">
            {progressError && (
              <div className="feedback error" role="alert"><p>{progressError}</p></div>
            )}
            <div className="section-label">CHAPTER ASSESSMENT</div>
            <h2>Chapter {chapter.id} quiz</h2>

            <p className="muted">
              Answer all {questions.length} questions.
              You need at least 85% to pass.
              With five questions, all five must be correct.
            </p>

            {questions.map((question, index) => (
              <div className="quiz-question" key={question.q}>
                <h3>
                  {index + 1}. {question.q}
                </h3>

                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => (
                    <label
                      key={option}
                      className={`quiz-option ${
                        answers[index] === optionIndex ? "chosen" : ""
                      } ${
                        quizSubmitted &&
                        optionIndex === question.answer
                          ? "right-answer"
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optionIndex}
                        disabled={quizSubmitted}
                        onChange={() =>
                          setAnswers(previous => ({
                            ...previous,
                            [index]: optionIndex
                          }))
                        }
                      />

                      {option}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            {!quizSubmitted ? (
              <button
                className="primary-button"
                disabled={
                  quizSaving ||
                  progressLoading ||
                  Object.keys(answers).filter(
                    key => key !== "checkpoint"
                  ).length !== questions.length
                }
                onClick={submitQuiz}
              >
                {quizSaving ? "Saving result..." : "Submit quiz"}
              </button>
            ) : (
              <div
                className={`quiz-result ${
                  quizPercentage >= 85 ? "passed" : "failed"
                }`}
              >
                <h3>
                  {quizPercentage >= 85
                    ? "🎉 Chapter passed!"
                    : "Keep practising!"}
                </h3>

                <p>
                  Your score:{" "}
                  <strong>
                    {quizScore}/{questions.length} ({quizPercentage}%)
                  </strong>
                </p>

                {quizPercentage >= 85 ? (
                  <p>You have unlocked the next chapter or course.</p>
                ) : (
                  <p>
                    You need at least 85%. Review the lesson and try again.
                  </p>
                )}

                <button
                  className="secondary-button"
                  onClick={resetQuiz}
                >
                  Try again
                </button>
              </div>
            )}
          </section>

          {/* Chapter navigation */}
          <div className="lesson-navigation">
            <button
              className="secondary-button"
              disabled={chapterId === 1}
              onClick={() => openChapter(chapterId - 1)}
            >
              ← Previous chapter
            </button>

            {chapterId < chapters.length ? (
              <button
                className="primary-button"
                disabled={!isPassed}
                onClick={() => openChapter(chapterId + 1)}
              >
                Next chapter →
              </button>
            ) : (
              <button
                className="primary-button"
                disabled={!isPassed}
                onClick={() => setPage("courses")}
              >
                {isPassed
                  ? "Course completed · Back to courses"
                  : "Pass quiz to complete"}
              </button>
            )}
          </div>
        </main>
      </div>

      {/* Supabase authentication modal */}
      {showAuth && (
        <div className="demo-overlay" onMouseDown={() => setShowAuth(false)}>
          <section
            className="demo-login-card"
            onMouseDown={event => event.stopPropagation()}
          >
            <button
              className="demo-close"
              onClick={() => setShowAuth(false)}
              aria-label="Close"
            >
              ×
            </button>
            <Auth onLogin={handleLogin} />
          </section>
        </div>
      )}

      <footer className="footer">
        <strong>LevelUp Lab</strong>
        <span>Learn. Build. Play. Repeat.</span>
      </footer>
    </div>
  );
}

function CourseGrid({ progress, openCourse }) {
  return (
    <div className="course-grid">
      {courseCards.map((card, index) => {
        const unlocked = isCourseUnlocked(progress, card.id);
        const completed = getPassedCount(progress, card.id);
        const total = courseInfo[card.id].chapters.length;
        const percentage = (completed / total) * 100;
        const previousCourse = index > 0 ? courseInfo[COURSE_ORDER[index - 1]] : null;

        return (
          <article className={`course-card ${!unlocked ? "locked-course" : ""}`} key={card.id}>
            <div className={`course-icon ${card.color}`}>{card.icon}</div>

            <div className="course-meta">
              <span>{card.level}</span>
              <span>{total} chapters</span>
            </div>

            <h3>{card.title}</h3>
            <p>{card.description}</p>

            <div className="mini-progress">
              <span style={{ width: `${percentage}%` }} />
            </div>

            <small className="course-progress-text">
              {completed}/{total} chapters passed
            </small>

            {unlocked ? (
              <button className="course-action" onClick={() => openCourse(card.id)}>
                {completed === total ? "Review Course →" : completed > 0 ? "Continue Course →" : "Start Course →"}
              </button>
            ) : (
              <div className="locked-message">
                <span>🔒 Course locked</span>
                <small>Complete {previousCourse?.title} first.</small>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

/* Custom LevelUp Lab logo: an L-shaped path with an upward progress arrow. */
function BrandMark() {
  return (
    <span className="brand-mark" aria-label="LevelUp Lab logo">
      <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="levelup-mark-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B78FF" />
            <stop offset="100%" stopColor="#4D35C8" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#levelup-mark-gradient)" />
        <path
          d="M14 12 V34 H29"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 23 L34 12 M26 12 H34 V20"
          fill="none"
          stroke="#BFFFE4"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function StudentDashboard({
  progress,
  courseCards,
  courseInfo,
  onContinue,
  onSignOut,
  student,
  onProfileUpdate
}) {
  // Total chapters
  const totalChapters = courseCards.reduce(
    (total, card) =>
      total + courseInfo[card.id].chapters.length,
    0
  );

  // Completed chapters
  const completedChapters = courseCards.reduce(
    (total, card) =>
      total +
      courseInfo[card.id].chapters.filter(
        chapter => progress[card.id]?.[chapter.id]?.passed
      ).length,
    0
  );

  // Overall progress
  const overallProgress = totalChapters
    ? Math.round((completedChapters / totalChapters) * 100)
    : 0;

  // Completed courses
  const completedCourses = courseCards.filter(card =>
    courseInfo[card.id].chapters.every(
      chapter => progress[card.id]?.[chapter.id]?.passed
    )
  ).length;

  // Recently completed chapters
  const recentCompletions = courseCards
    .flatMap(card =>
      courseInfo[card.id].chapters
        .filter(chapter => progress[card.id]?.[chapter.id]?.passed)
        .map(chapter => ({
          course: card.title,
          chapter: chapter.title,
          result: progress[card.id][chapter.id]
        }))
    )
    .sort((a, b) =>
      new Date(b.result.completedAt || 0) -
      new Date(a.result.completedAt || 0)
    )
    .slice(0, 5);

  return (
    <main className="student-dashboard">

      {/* 1. Welcome Section */}
      <section className="dashboard-welcome">
        <div>
          <span className="hero-tag">
            STUDENT LEARNING SPACE
          </span>

          <h1>
            Welcome back, {student.name.split(" ")[0]}!
          </h1>

          <p>
            Continue your game development journey.
            Every chapter brings you closer to building your own game.
          </p>
        </div>

        <div className="dashboard-profile">
          <div className="dashboard-avatar">
            {student.avatar || student.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <strong>{student.name}</strong>
            <small>
              Student · {student.level}
            </small>
          </div>
        </div>
      </section>

      {/* 2. Student Profile Editor */}
      <StudentProfile
        student={student}
        onProfileUpdate={onProfileUpdate}
      />

      {/* 3. Overall Statistics */}
      <section className="dashboard-stats">

        <article className="dashboard-stat">
          <span>Overall progress</span>
          <strong>{overallProgress}%</strong>
          <small>Across all courses</small>
        </article>

        <article className="dashboard-stat">
          <span>Chapters passed</span>
          <strong>
            {completedChapters}/{totalChapters}
          </strong>
          <small>Completed chapters</small>
        </article>

        <article className="dashboard-stat">
          <span>Courses completed</span>
          <strong>
            {completedCourses}/{courseCards.length}
          </strong>
          <small>Finished learning paths</small>
        </article>

        <article className="dashboard-stat">
          <span>Pass requirement</span>
          <strong>85%</strong>
          <small>Required quiz score</small>
        </article>

      </section>

      {/* 4. Course Progress */}
      <section className="dashboard-panel">

        <div className="dashboard-heading">
          <div>
            <span>YOUR LEARNING PATH</span>
            <h2>My Courses</h2>
          </div>

          <span className="demo-status">
            Student account
          </span>
        </div>

        <div className="dashboard-course-list">

          {courseCards.map(card => {
            const chapters = courseInfo[card.id].chapters;

            const completed = chapters.filter(
              chapter => progress[card.id]?.[chapter.id]?.passed
            ).length;

            const percentage = chapters.length
              ? Math.round((completed / chapters.length) * 100)
              : 0;

            return (
              <article
                className="dashboard-course"
                key={card.id}
              >
                <div className={`course-icon ${card.color}`}>
                  {card.icon}
                </div>

                <div className="dashboard-course-info">
                  <h3>{card.title}</h3>

                  <p>
                    {completed} of {chapters.length} chapters passed
                  </p>

                  <div className="mini-progress">
                    <span
                      style={{
                        width: `${percentage}%`
                      }}
                    />
                  </div>
                </div>

                <strong className="dashboard-percent">
                  {percentage}%
                </strong>

                <button
                  className="secondary-button"
                  onClick={() => onContinue(card.id)}
                >
                  {completed ? "Continue" : "Start"}
                </button>
              </article>
            );
          })}

        </div>
      </section>

      {/* 5. Recently Completed Chapters */}
      <section className="dashboard-panel">

        <div className="dashboard-heading">
          <div>
            <span>LEARNING ACTIVITY</span>
            <h2>Recently completed chapters</h2>
          </div>
        </div>

        {recentCompletions.length > 0 ? (

          <div className="recent-list">

            {recentCompletions.map((item, index) => (
              <article
                className="recent-item"
                key={`${item.course}-${item.chapter}-${index}`}
              >
                <span className="recent-check">
                  ✓
                </span>

                <div>
                  <strong>{item.chapter}</strong>
                  <small>{item.course}</small>
                </div>

                <span className="recent-score">
                  {item.result.percentage ?? 0}%
                </span>
              </article>
            ))}

          </div>

        ) : (

          <div className="dashboard-empty">
            <span>🎮</span>

            <h3>Your learning journey starts here!</h3>

            <p>
              Complete a chapter quiz to see your achievements here.
            </p>
          </div>

        )}

      </section>

      {/* 6. Achievements and Learning History */}
      <StudentAchievements
        progress={progress}
        courseInfo={courseInfo}
        courseCards={courseCards}
      />

      {/* 7. Learning Analytics */}
      <LearningAnalytics
        progress={progress}
        courseCards={courseCards}
        courseInfo={courseInfo}
      />

      {/* 8. Course Completion Certificates */}
      <StudentCertificates
        student={student}
        progress={progress}
        courseCards={courseCards}
        courseInfo={courseInfo}
      />

      {/* 9. Dashboard Footer */}
      <section className="dashboard-footer-actions">

        <div>
          <h3>
            Keep learning, {student.name.split(" ")[0]}!
          </h3>

          <p>
            Choose a course and continue building your skills.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={onSignOut}
        >
          Logout
        </button>

      </section>

    </main>
  );
}


function AdminDashboard({ student, onBack }) {
  const [profiles, setProfiles] = useState([]);
  const [progressRows, setProgressRows] = useState([]);
  const [attemptRows, setAttemptRows] = useState([]);
  const [loginRows, setLoginRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("students");
  const [search, setSearch] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  async function loadAdminData() {
    setLoading(true);
    setError("");

    const [profileResult, progressResult, attemptResult, loginResult] = await Promise.all([
      supabase.from("profiles").select("id, full_name, avatar, role").order("full_name"),
      supabase.from("chapter_progress").select("user_id, course_id, chapter_id, passed, percentage, completed_at, updated_at").order("updated_at", { ascending: false }),
      supabase.from("quiz_attempts").select("id, user_id, course_id, chapter_id, score, passed, attempted_at").order("attempted_at", { ascending: false }).limit(500),
      supabase.from("login_events").select("id, user_id, logged_in_at").order("logged_in_at", { ascending: false }).limit(500),
    ]);

    const errors = [profileResult.error, progressResult.error, attemptResult.error, loginResult.error].filter(Boolean);
    if (errors.length) {
      console.error("Admin data loading error:", errors);
      setError(errors.map(item => item.message).join(" | "));
    }

    setProfiles(profileResult.data || []);
    setProgressRows(progressResult.data || []);
    setAttemptRows(attemptResult.data || []);
    setLoginRows(loginResult.data || []);
    setLoading(false);
  }

  useEffect(() => {
    if (student?.role === "admin") loadAdminData();
    else setLoading(false);
  }, [student?.id, student?.role]);

  const studentProfiles = profiles.filter(profile => profile.role !== "admin");
  const passedChapters = progressRows.filter(row => row.passed).length;
  const averageScore = attemptRows.length
    ? Math.round(attemptRows.reduce((sum, row) => sum + Number(row.score || 0), 0) / attemptRows.length)
    : 0;
  const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const activeStudentIds = new Set(
    loginRows.filter(row => row.logged_in_at && new Date(row.logged_in_at).getTime() >= thirtyDaysAgo)
      .map(row => row.user_id)
  );
  const filteredStudents = studentProfiles.filter(profile =>
    `${profile.full_name || ""} ${profile.id}`.toLowerCase().includes(search.toLowerCase())
  );
  const profileName = id => profiles.find(profile => profile.id === id)?.full_name || `Student ${String(id || "").slice(0, 8)}`;
  const courseName = id => courseInfo[id]?.title || id || "Unknown course";
  const selectedStudent = studentProfiles.find(profile => profile.id === selectedStudentId) || null;
  const selectedProgress = selectedStudent ? progressRows.filter(row => row.user_id === selectedStudent.id) : [];
  const selectedAttempts = selectedStudent ? attemptRows.filter(row => row.user_id === selectedStudent.id) : [];
  const selectedLogins = selectedStudent ? loginRows.filter(row => row.user_id === selectedStudent.id) : [];
  const selectedPassed = selectedProgress.filter(row => row.passed).length;
  const selectedAverage = selectedAttempts.length
    ? Math.round(selectedAttempts.reduce((sum, row) => sum + Number(row.score || 0), 0) / selectedAttempts.length)
    : 0;

  function downloadCsv(filename, rows) {
    if (!rows.length) {
      alert("There is no data to export.");
      return;
    }
    const headers = Object.keys(rows[0]);
    const escapeCsv = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map(row => headers.map(key => escapeCsv(row[key])).join(","))
    ].join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportCurrentTab() {
    if (activeTab === "students") {
      downloadCsv("levelup-lab-students.csv", studentProfiles.map(profile => ({
        student: profile.full_name || "Unnamed student",
        user_id: profile.id,
        chapters_passed: progressRows.filter(row => row.user_id === profile.id && row.passed).length,
        quiz_attempts: attemptRows.filter(row => row.user_id === profile.id).length,
        active_in_last_30_days: activeStudentIds.has(profile.id) ? "Yes" : "No"
      })));
    } else if (activeTab === "progress") {
      downloadCsv("levelup-lab-chapter-progress.csv", progressRows.map(row => ({
        student: profileName(row.user_id), user_id: row.user_id,
        course: courseName(row.course_id), chapter: row.chapter_id,
        status: row.passed ? "Passed" : "In progress",
        score: row.percentage ?? 0, completed_at: row.completed_at || ""
      })));
    } else if (activeTab === "quizzes") {
      downloadCsv("levelup-lab-quiz-attempts.csv", attemptRows.map(row => ({
        student: profileName(row.user_id), user_id: row.user_id,
        course: courseName(row.course_id), chapter: row.chapter_id,
        score: row.score, result: row.passed ? "Passed" : "Not passed",
        attempted_at: row.attempted_at || ""
      })));
    } else {
      downloadCsv("levelup-lab-login-history.csv", loginRows.map(row => ({
        student: profileName(row.user_id), user_id: row.user_id,
        logged_in_at: row.logged_in_at || ""
      })));
    }
  }

  if (student?.role !== "admin") {
    return <main className="dashboard-loading"><h2>Administrator access required</h2></main>;
  }

  return (
    <main className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <span className="hero-tag">LEVELUP LAB MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {student.name}. Monitor students and their learning activity.</p>
        </div>
        <button className="secondary-button" onClick={onBack}>← Back to website</button>
      </div>

      {error && (
        <div className="feedback error" role="alert">
          <strong>Some admin records could not be loaded.</strong>
          <p>{error}</p>
          <small>Verify that the admin account has SELECT access through the Supabase RLS policies.</small>
        </div>
      )}

      <section className="admin-stat-grid">
        <article className="dashboard-stat"><span>Total students</span><strong>{studentProfiles.length}</strong><small>Registered student profiles</small></article>
        <article className="dashboard-stat"><span>Active students</span><strong>{activeStudentIds.size}</strong><small>Logged in during the last 30 days</small></article>
        <article className="dashboard-stat"><span>Chapters passed</span><strong>{passedChapters}</strong><small>Saved chapter completions</small></article>
        <article className="dashboard-stat"><span>Quiz attempts</span><strong>{attemptRows.length}</strong><small>Latest 500 attempts · average {averageScore}%</small></article>
      </section>

      <section className="dashboard-panel admin-records-panel">
        <div className="dashboard-heading admin-records-heading">
          <div><span>MONITORING ONLY</span><h2>Student learning records</h2></div>
          <div className="admin-action-group">
            <button className="secondary-button" onClick={loadAdminData} disabled={loading}>
              {loading ? "Refreshing..." : "↻ Refresh data"}
            </button>
            <button className="primary-button" onClick={exportCurrentTab} disabled={loading}>
              ↓ Export CSV
            </button>
          </div>
        </div>

        <div className="admin-tabs" role="tablist" aria-label="Student monitoring sections">
          {[["students", "Students"], ["progress", "Chapter progress"], ["quizzes", "Quiz attempts"], ["logins", "Login history"]].map(([key, label]) => (
            <button key={key} role="tab" aria-selected={activeTab === key}
              className={activeTab === key ? "primary-button" : "secondary-button"}
              onClick={() => setActiveTab(key)}>{label}</button>
          ))}
        </div>

        {loading ? <p role="status">Loading student records...</p> : (
          <>
            {activeTab === "students" && (
              <>
                <input className="admin-search" aria-label="Search students" value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Search by student name or ID" />
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Student</th><th>User ID</th><th>Chapters passed</th><th>Quiz attempts</th><th>Recent activity</th><th>Details</th></tr></thead>
                    <tbody>{filteredStudents.map(profile => {
                      const lastLogin = loginRows.find(row => row.user_id === profile.id)?.logged_in_at;
                      return (
                        <tr key={profile.id}>
                          <td>{profile.avatar || "🎮"} {profile.full_name || "Unnamed student"}</td>
                          <td><code>{profile.id}</code></td>
                          <td>{progressRows.filter(row => row.user_id === profile.id && row.passed).length}</td>
                          <td>{attemptRows.filter(row => row.user_id === profile.id).length}</td>
                          <td>{lastLogin ? new Date(lastLogin).toLocaleString() : "No login recorded"}</td>
                          <td><button className="secondary-button admin-small-button" onClick={() => setSelectedStudentId(profile.id)}>View</button></td>
                        </tr>
                      );
                    })}</tbody>
                  </table>
                  {filteredStudents.length === 0 && <p className="admin-empty">No students found.</p>}
                </div>

                {selectedStudent && (
                  <section className="admin-student-detail">
                    <div className="dashboard-heading">
                      <div><span>INDIVIDUAL STUDENT REPORT</span><h2>{selectedStudent.avatar || "🎮"} {selectedStudent.full_name || "Unnamed student"}</h2><small>{selectedStudent.id}</small></div>
                      <button className="secondary-button" onClick={() => setSelectedStudentId(null)}>Close details</button>
                    </div>
                    <div className="admin-detail-stats">
                      <article><span>Chapters passed</span><strong>{selectedPassed}</strong></article>
                      <article><span>Quiz attempts</span><strong>{selectedAttempts.length}</strong></article>
                      <article><span>Average score</span><strong>{selectedAverage}%</strong></article>
                      <article><span>Login records</span><strong>{selectedLogins.length}</strong></article>
                    </div>
                    <h3>Course progress</h3>
                    <div className="admin-course-progress-list">
                      {courseCards.map(card => {
                        const total = courseInfo[card.id].chapters.length;
                        const done = selectedProgress.filter(row => row.course_id === card.id && row.passed).length;
                        const percent = total ? Math.round(done / total * 100) : 0;
                        return <div className="admin-course-progress" key={card.id}>
                          <div><strong>{card.title}</strong><span>{done}/{total} chapters · {percent}%</span></div>
                          <div className="admin-progress-track"><span style={{width: `${percent}%`}} /></div>
                        </div>;
                      })}
                    </div>
                    <h3>Recent quiz attempts</h3>
                    {selectedAttempts.length ? (
                      <div className="admin-table-wrap"><table className="admin-table">
                        <thead><tr><th>Course</th><th>Chapter</th><th>Score</th><th>Result</th><th>Date</th></tr></thead>
                        <tbody>{selectedAttempts.slice(0, 10).map((row, index) => <tr key={row.id || index}>
                          <td>{courseName(row.course_id)}</td><td>{row.chapter_id}</td><td>{row.score}%</td><td>{row.passed ? "Passed" : "Not passed"}</td><td>{row.attempted_at ? new Date(row.attempted_at).toLocaleString() : "—"}</td>
                        </tr>)}</tbody>
                      </table></div>
                    ) : <p className="admin-empty">No quiz attempts recorded for this student.</p>}
                  </section>
                )}
              </>
            )}

            {activeTab === "progress" && (
              <div className="admin-table-wrap"><table className="admin-table">
                <thead><tr><th>Student</th><th>Course</th><th>Chapter</th><th>Status</th><th>Score</th><th>Completed</th></tr></thead>
                <tbody>{progressRows.map((row, index) => <tr key={`${row.user_id}-${row.course_id}-${row.chapter_id}-${index}`}>
                  <td>{profileName(row.user_id)}</td><td>{courseName(row.course_id)}</td><td>{row.chapter_id}</td>
                  <td>{row.passed ? "Passed" : "In progress"}</td><td>{row.percentage ?? 0}%</td>
                  <td>{row.completed_at ? new Date(row.completed_at).toLocaleString() : "—"}</td>
                </tr>)}</tbody>
              </table>{progressRows.length === 0 && <p className="admin-empty">No chapter progress records found.</p>}</div>
            )}

            {activeTab === "quizzes" && (
              <div className="admin-table-wrap"><table className="admin-table">
                <thead><tr><th>Student</th><th>Course</th><th>Chapter</th><th>Score</th><th>Result</th><th>Attempted</th></tr></thead>
                <tbody>{attemptRows.map((row, index) => <tr key={row.id || index}>
                  <td>{profileName(row.user_id)}</td><td>{courseName(row.course_id)}</td><td>{row.chapter_id}</td>
                  <td>{row.score}%</td><td>{row.passed ? "Passed" : "Not passed"}</td>
                  <td>{row.attempted_at ? new Date(row.attempted_at).toLocaleString() : "—"}</td>
                </tr>)}</tbody>
              </table>{attemptRows.length === 0 && <p className="admin-empty">No quiz attempts found.</p>}</div>
            )}

            {activeTab === "logins" && (
              <div className="admin-table-wrap"><table className="admin-table">
                <thead><tr><th>Student</th><th>User ID</th><th>Login time</th></tr></thead>
                <tbody>{loginRows.map((row, index) => <tr key={row.id || index}>
                  <td>{profileName(row.user_id)}</td><td><code>{row.user_id}</code></td>
                  <td>{row.logged_in_at ? new Date(row.logged_in_at).toLocaleString() : "—"}</td>
                </tr>)}</tbody>
              </table>{loginRows.length === 0 && <p className="admin-empty">No login events recorded yet.</p>}</div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

const adminTh = { textAlign: "left", padding: "12px 10px", borderBottom: "1px solid #ddd", whiteSpace: "nowrap" };
const adminTd = { padding: "12px 10px", borderBottom: "1px solid #eee", verticalAlign: "top" };
