
import React from "react";

const ACHIEVEMENTS = [
  {
    id: "first-chapter",
    title: "First Step",
    description: "Pass your first chapter quiz.",
    icon: "🌱",
    requirement: count => count >= 1
  },
  {
    id: "five-chapters",
    title: "Getting Started",
    description: "Pass five chapter quizzes.",
    icon: "⭐",
    requirement: count => count >= 5
  },
  {
    id: "ten-chapters",
    title: "Dedicated Learner",
    description: "Pass ten chapter quizzes.",
    icon: "🔥",
    requirement: count => count >= 10
  },
  {
    id: "twenty-chapters",
    title: "Game Developer",
    description: "Pass twenty chapter quizzes.",
    icon: "🎮",
    requirement: count => count >= 20
  },
  {
    id: "all-chapters",
    title: "LevelUp Champion",
    description: "Complete all 25 chapters.",
    icon: "🏆",
    requirement: count => count >= 25
  }
];

export default function StudentAchievements({
  progress,
  courseInfo,
  courseCards
}) {
  const completed = courseCards.flatMap(course =>
    courseInfo[course.id].chapters
      .filter(chapter => progress[course.id]?.[chapter.id]?.passed)
      .map(chapter => ({
        courseId: course.id,
        courseTitle: course.title,
        chapterTitle: chapter.title,
        ...progress[course.id][chapter.id]
      }))
  );

  const completedCount = completed.length;

  const averageScore = completedCount
    ? Math.round(
        completed.reduce(
          (sum, item) => sum + (item.percentage || 0),
          0
        ) / completedCount
      )
    : 0;

  const earnedCount = ACHIEVEMENTS.filter(
    achievement => achievement.requirement(completedCount)
  ).length;

  const sortedHistory = [...completed].sort(
    (a, b) =>
      new Date(b.completedAt || 0) -
      new Date(a.completedAt || 0)
  );

  return (
    <div className="achievements-page">
      <section className="achievement-summary">
        <div>
          <span className="achievement-eyebrow">YOUR ACHIEVEMENTS</span>
          <h2>Every step deserves recognition.</h2>
          <p>Keep learning and unlock new milestones.</p>
        </div>

        <div className="achievement-count">
          <strong>{earnedCount}/{ACHIEVEMENTS.length}</strong>
          <span>Badges earned</span>
        </div>
      </section>

      <section className="achievement-stats">
        <article>
          <span>Completed chapters</span>
          <strong>{completedCount}</strong>
        </article>

        <article>
          <span>Average quiz score</span>
          <strong>{averageScore}%</strong>
        </article>

        <article>
          <span>Achievements earned</span>
          <strong>{earnedCount}</strong>
        </article>
      </section>

      <section className="achievement-section">
        <div className="achievement-heading">
          <span>MILESTONES</span>
          <h2>Achievement badges</h2>
        </div>

        <div className="achievement-grid">
          {ACHIEVEMENTS.map(achievement => {
            const earned = achievement.requirement(completedCount);

            return (
              <article
                className={`achievement-card ${earned ? "earned" : "locked"}`}
                key={achievement.id}
              >
                <div className="achievement-icon">
                  {achievement.icon}
                </div>

                <div>
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                  <span className="achievement-status">
                    {earned ? "✓ Unlocked" : "🔒 Locked"}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="achievement-section">
        <div className="achievement-heading">
          <span>YOUR JOURNEY</span>
          <h2>Learning activity history</h2>
        </div>

        {sortedHistory.length ? (
          <div className="activity-timeline">
            {sortedHistory.map((item, index) => (
              <article
                className="activity-item"
                key={`${item.courseId}-${item.chapterTitle}`}
              >
                <span className="activity-marker">✓</span>

                <div className="activity-content">
                  <strong>{item.chapterTitle}</strong>
                  <span>{item.courseTitle}</span>
                  <small>
                    {item.completedAt
                      ? new Date(item.completedAt).toLocaleDateString()
                      : "Completion date unavailable"}
                  </small>
                </div>

                <span className="activity-score">
                  {item.percentage ?? 0}%
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="achievement-empty">
            <span>📚</span>
            <h3>No completed chapters yet</h3>
            <p>Pass your first chapter quiz to start your learning history.</p>
          </div>
        )}
      </section>
    </div>
  );
}
