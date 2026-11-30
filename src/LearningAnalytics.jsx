
export default function LearningAnalytics({
  progress,
  courseCards,
  courseInfo
}) {
  const courseStats = courseCards.map(card => {
    const chapters = courseInfo[card.id].chapters;

    const completed = chapters.filter(
      chapter => progress[card.id]?.[chapter.id]?.passed
    );

    const scores = completed
      .map(chapter => progress[card.id][chapter.id].percentage)
      .filter(score => typeof score === "number");

    const averageScore = scores.length
      ? Math.round(
          scores.reduce((total, score) => total + score, 0) /
          scores.length
        )
      : 0;

    const percentage = chapters.length
      ? Math.round((completed.length / chapters.length) * 100)
      : 0;

    return {
      id: card.id,
      title: card.title,
      total: chapters.length,
      completed: completed.length,
      remaining: chapters.length - completed.length,
      percentage,
      averageScore
    };
  });

  const totalChapters = courseStats.reduce(
    (total, course) => total + course.total,
    0
  );

  const completedChapters = courseStats.reduce(
    (total, course) => total + course.completed,
    0
  );

  const remainingChapters = totalChapters - completedChapters;

  const overallProgress = totalChapters
    ? Math.round((completedChapters / totalChapters) * 100)
    : 0;

  const coursesWithScores = courseStats.filter(
    course => course.completed > 0
  );

  const averageScore = coursesWithScores.length
    ? Math.round(
        coursesWithScores.reduce(
          (total, course) => total + course.averageScore,
          0
        ) / coursesWithScores.length
      )
    : 0;

  return (
    <section className="dashboard-panel analytics-section">

      <div className="dashboard-heading">
        <div>
          <span>PERFORMANCE OVERVIEW</span>
          <h2>Learning Analytics</h2>
        </div>

        <span className="demo-status">Live progress</span>
      </div>

      {/* Summary statistics */}
      <div className="analytics-stats">

        <article className="analytics-stat">
          <span>Overall completion</span>
          <strong>{overallProgress}%</strong>
        </article>

        <article className="analytics-stat">
          <span>Completed chapters</span>
          <strong>{completedChapters}</strong>
        </article>

        <article className="analytics-stat">
          <span>Remaining chapters</span>
          <strong>{remainingChapters}</strong>
        </article>

        <article className="analytics-stat">
          <span>Average quiz score</span>
          <strong>{averageScore}%</strong>
        </article>

      </div>

      {/* Overall progress chart */}
      <div className="analytics-chart-card">
        <h3>Overall learning progress</h3>

        <div className="analytics-progress-track">
          <div
            className="analytics-progress-fill"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <div className="analytics-chart-labels">
          <span>{completedChapters} completed</span>
          <span>{totalChapters} total chapters</span>
        </div>
      </div>

      {/* Course comparison */}
      <div className="analytics-chart-card">
        <h3>Course-wise completion</h3>

        <div className="course-analytics-list">
          {courseStats.map(course => (
            <div
              className="course-analytics-item"
              key={course.id}
            >
              <div className="course-analytics-heading">
                <strong>{course.title}</strong>
                <span>{course.percentage}%</span>
              </div>

              <div className="analytics-progress-track">
                <div
                  className="analytics-progress-fill"
                  style={{ width: `${course.percentage}%` }}
                />
              </div>

              <small>
                {course.completed} completed · {course.remaining} remaining
              </small>
            </div>
          ))}
        </div>
      </div>

      {/* Quiz performance */}
      <div className="analytics-chart-card">
        <h3>Quiz performance by course</h3>

        {courseStats.some(course => course.completed > 0) ? (
          <div className="quiz-performance-list">
            {courseStats.map(course => (
              <div
                className="quiz-performance-item"
                key={course.id}
              >
                <span>{course.title}</span>

                {course.completed > 0 ? (
                  <strong>{course.averageScore}%</strong>
                ) : (
                  <small>Not attempted</small>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="analytics-empty">
            Complete chapter quizzes to view your quiz performance.
          </div>
        )}
      </div>

      {/* Learning summary */}
      <div className="analytics-insight">
        <span>📊</span>

        <div>
          <h3>Your learning summary</h3>

          {completedChapters === 0 ? (
            <p>
              Start your first chapter quiz to begin tracking your
              learning performance.
            </p>
          ) : (
            <p>
              You have completed {completedChapters} out of{" "}
              {totalChapters} chapters. Your overall progress is{" "}
              {overallProgress}%, with an average quiz score of{" "}
              {averageScore}%.
            </p>
          )}
        </div>
      </div>

    </section>
  );
}
