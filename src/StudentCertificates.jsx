
import { useState } from "react";

export default function StudentCertificates({
  student,
  progress,
  courseCards,
  courseInfo
}) {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const completedCourses = courseCards.filter(card =>
    courseInfo[card.id].chapters.every(
      chapter => progress[card.id]?.[chapter.id]?.passed
    )
  );

  const printCertificate = () => {
    window.print();
  };

  return (
    <section className="dashboard-panel certificates-section">
      <div className="dashboard-heading">
        <div>
          <span>YOUR REWARDS</span>
          <h2>Course Certificates</h2>
        </div>

        <span className="demo-status">
          {completedCourses.length} Earned
        </span>
      </div>

      {completedCourses.length > 0 ? (
        <>
          <div className="certificate-list">
            {completedCourses.map(card => (
              <article className="certificate-card" key={card.id}>
                <div className="certificate-icon">🏆</div>

                <div>
                  <h3>{card.title}</h3>
                  <p>Course successfully completed</p>
                </div>

                <button
                  className="secondary-button"
                  onClick={() => setSelectedCertificate(card)}
                >
                  View Certificate
                </button>
              </article>
            ))}
          </div>

          {selectedCertificate && (
            <div className="certificate-modal">
              <div className="certificate-actions no-print">
                <button
                  className="secondary-button"
                  onClick={() => setSelectedCertificate(null)}
                >
                  Close
                </button>

                <button
                  className="primary-button"
                  onClick={printCertificate}
                >
                  Print / Save PDF
                </button>
              </div>

              <div className="certificate-paper">
                <div className="certificate-border">
                  <span className="certificate-brand">
                    LEVELUP LAB
                  </span>

                  <h1>Certificate of Completion</h1>

                  <p className="certificate-subtitle">
                    This certificate is proudly presented to
                  </p>

                  <h2>{student.name}</h2>

                  <p className="certificate-description">
                    for successfully completing the course
                  </p>

                  <h3>{selectedCertificate.title}</h3>

                  <p className="certificate-description">
                    demonstrating dedication and commitment to
                    learning game development.
                  </p>

                  <div className="certificate-bottom">
                    <div>
                      <strong>
                        {new Date().toLocaleDateString("en-IN")}
                      </strong>
                      <span>Certificate Date</span>
                    </div>

                    <div className="certificate-seal">★</div>

                    <div>
                      <strong>LEVELUP LAB</strong>
                      <span>Learning Platform</span>
                    </div>
                  </div>

                  <small className="certificate-disclaimer">
                    Demo learning certificate · Not an accredited qualification
                  </small>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="achievement-empty">
          <span>🎓</span>
          <h3>Your certificates are waiting!</h3>
          <p>
            Complete all chapters in a course to earn its certificate.
          </p>
        </div>
      )}
    </section>
  );
}
