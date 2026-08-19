import { Link, useNavigate } from "react-router-dom";

export default function CourseCard({ course, enrolled, onEnroll, onDelete }) {
  const navigate = useNavigate();
  const isEnrolled = enrolled.includes(course.id);
  return (
    <article className="course-card">
      <div className={`course-cover ${course.color}`}>
        <span className="course-category">{course.category}</span>
        <div className="cover-symbol">{course.title.slice(0, 2).toUpperCase()}</div>
        <span className="cover-level">{course.level}</span>
      </div>
      <div className="course-body">
        <div className="course-meta">{course.duration} <span>•</span> {course.trainer}</div>
        <Link to={`/course/${course.id}`} className="course-title">{course.title}</Link>
        <p>{course.description}</p>
        <div className="course-footer">
          <button
            className={`enroll-btn ${isEnrolled ? "enrolled" : ""}`}
            onClick={() => {
              onEnroll(course.id);
              if (!isEnrolled) setTimeout(() => navigate("/profile"), 350);
            }}
          >
            {isEnrolled ? "✓ Enrolled" : "Enroll now"}
          </button>
          <div className="card-actions">
            <Link to={`/course/${course.id}`} className="icon-link">View →</Link>
            {onDelete && <button className="delete-btn" onClick={() => onDelete(course.id)}>Delete</button>}
          </div>
        </div>
      </div>
    </article>
  );
}