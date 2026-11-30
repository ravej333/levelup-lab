
import React from "react";

export const DEMO_STUDENT = {
  id: "demo-student-001",
  name: "Alex Johnson",
  email: "alex.student@example.com",
  level: "Beginner",
  avatar: "A"
};

/* Unique LevelUp Lab logo */
export function BrandMark() {
  return (
    <span className="brand-mark" aria-label="LevelUp Lab logo">
      <svg viewBox="0 0 48 48" role="img">
        <defs>
          <linearGradient id="levelup-logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8874ff" />
            <stop offset="100%" stopColor="#4e36c9" />
          </linearGradient>
        </defs>

        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="13"
          fill="url(#levelup-logo-gradient)"
        />

        <path
          d="M14 12 V34 H29"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M24 23 L34 13 M26 13 H34 V21"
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

/* Demo student login */
export function DemoLogin({ onLogin, onClose }) {
  return (
    <div className="demo-overlay" onMouseDown={onClose}>
      <section
        className="demo-login-card"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="demo-close" onClick={onClose}>
          ×
        </button>

        <BrandMark />

        <span className="demo-label">STUDENT DEMO ACCESS</span>

        <h2>Welcome to LevelUp Lab</h2>

        <p>
          Enter the learning platform using our sample student profile.
          No account or password is required.
        </p>

        <div className="demo-student-preview">
          <div className="demo-avatar">A</div>
          <div>
            <strong>Alex Johnson</strong>
            <small>alex.student@example.com</small>
          </div>
        </div>

        <button className="primary-button demo-login-button" onClick={onLogin}>
          Continue as Demo Student →
        </button>

        <small className="demo-disclaimer">
          Demo profile only. This is not a real student account.
        </small>
      </section>
    </div>
  );
}

/* Student dashboard */
export function StudentDashboard({
  progress,
  courseCards,
  courseInfo,
  onContinue,
  onSignOut
}) {
  const totalChapters = courseCards.reduce(
    (total, card) => total + courseInfo[card.id].chapters.length,
    0
  );

  const completedChapters = courseCards.reduce((total, card) => {
    const chapters = courseInfo[card.id].chapters;

    return total + chapters.filter(
      chapter => progress[card.id]?.[chapter.id]?.passed
    ).length;
  }, 0);

  const overallProgress = totalChapters
    ? Math.round((completedChapters / totalChapters) * 100)
    : 0;

  const completedCourses = courseCards.filter(card => {
    const chapters = courseInfo[card.id].chapters;

    return chapters.every(
      chapter => progress[card.id]?.[chapter.id]?.passed
    );
  }).length;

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
      <section className="dashboard-welcome">
        <div>
          <span className="hero-tag">STUDENT LEARNING SPACE</span>
          <h1>Welcome back, Alex!</h1>
          <p>
            Continue your game development journey.
            Every chapter brings you closer to building your own game.
          </p>
        </div>

        <div className="dashboard-profile">
          <div className="dashboard-avatar">A</div>
          <div>
            <strong>{DEMO_STUDENT.name}</strong>
            <small>Demo Student</small>
          </div>
        </div>
      </section>

      <section className="dashboard-stats">
        <article className="dashboard-stat">
          <span>Overall progress</span>
          <strong>{overallProgress}%</strong>
          <small>Across all courses</small>
        </article>

        <article className="dashboard-stat">
          <span>Chapters passed</span>
          <strong>{completedChapters}/{totalChapters}</strong>
          <small>Completed chapters</small>
        </article>

        <article className="dashboard-stat">
          <span>Courses completed</span>
          <strong>{completedCourses}/{courseCards.length}</strong>
          <small>Finished learning paths</small>
        </article>

        <article className="dashboard-stat">
          <span>Pass requirement</span>
          <strong>85%</strong>
          <small>Required quiz score</small>
        </article>
      </section>

      <section className="dashboard-panel">
        <div className="dashboard-heading">
          <div>
            <span>YOUR LEARNING PATH</span>
            <h2>My Courses</h2>
          </div>

          <span className="demo-status">Demo progress</span>
        </div>

        <div className="dashboard-course-list">
          {courseCards.map(card => {
            const chapters = courseInfo[card.id].chapters;
            const completed = chapters.filter(
              chapter => progress[card.id]?.[chapter.id]?.passed
            ).length;

            const percentage = Math.round(
              (completed / chapters.length) * 100
            );

            return (
              <article className="dashboard-course" key={card.id}>
                <div className={`course-icon ${card.color}`}>
                  {card.icon}
                </div>

                <div className="dashboard-course-info">
                  <h3>{card.title}</h3>
                  <p>
                    {completed} of {chapters.length} chapters passed
                  </p>

                  <div className="mini-progress">
                    <span style={{ width: `${percentage}%` }} />
                  </div>
                </div>

                <strong className="dashboard-percent">
                  {percentage}%
                </strong>

                <button
                  className="secondary-button"
                  onClick={() => onContinue(card.id)}
                >
                  {completed > 0 ? "Continue" : "Start"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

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
                <span className="recent-check">✓</span>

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

      <section className="dashboard-footer-actions">
        <div>
          <h3>Keep learning, Alex!</h3>
          <p>Choose a course and continue building your skills.</p>
        </div>

        <button className="secondary-button" onClick={onSignOut}>
          Exit Demo Profile
        </button>
      </section>
    </main>
  );
}
