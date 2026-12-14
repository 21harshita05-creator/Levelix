
import { useState } from "react";
import "./CourseDetails.css";

function CourseDetails({ course, onBack }) {
  const [completedLessons, setCompletedLessons] = useState([]);

  const lessons = Array.from(
    { length: course.lessons },
    (_, index) => ({
      id: index + 1,
      title: `Lesson ${index + 1}`,
      description: `Learn an important concept in ${course.title}.`
    })
  );

  const progress = Math.round(
    (completedLessons.length / course.lessons) * 100
  );

  function markComplete(id) {
    if (!completedLessons.includes(id)) {
      setCompletedLessons([...completedLessons, id]);
    }
  }

  return (
    <div className="course-details-page">

      <button className="back-btn" onClick={onBack}>
        ← Back to Courses
      </button>

      <div className="course-details-header">
        <span>{course.category}</span>

        <h1>{course.title}</h1>

        <p>{course.description}</p>

        <div className="course-information">
          <span>{course.difficulty}</span>
          <span>{course.duration}</span>
          <span>{course.lessons} Lessons</span>
        </div>

        <h3>Learning Progress</h3>

        <div className="details-progress">
          <div
            className="details-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p>{progress}% Completed</p>
      </div>

      <div className="course-lessons">
        <h2>Course Content</h2>

        {lessons.map((lesson) => {
          const completed = completedLessons.includes(lesson.id);

          return (
            <div className="details-lesson" key={lesson.id}>
              <div>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
              </div>

              <button
                disabled={completed}
                onClick={() => markComplete(lesson.id)}
              >
                {completed ? "Completed ✓" : "Mark Complete"}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default CourseDetails;
