import { Link, useNavigate, useParams } from "react-router-dom";

export default function CourseDetails({ courses, enrolled, onEnroll }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => String(c.id) === id);
  if (!course) return <div className="empty-state"><h2>Course not found</h2><Link to="/courses" className="primary-btn">Back to courses</Link></div>;

  const isEnrolled = enrolled.includes(course.id);
  return (
    <div className="page">
      <Link to="/courses" className="back-link">← Back to courses</Link>
      <section className="details-layout">
        <div className={`details-cover ${course.color}`}><span>{course.category}</span><strong>{course.title.slice(0,2).toUpperCase()}</strong><small>30 DAYS OF FOCUSED LEARNING</small></div>
        <div className="details-content">
          <span className="eyebrow">{course.level} • {course.duration}</span>
          <h1>{course.title}</h1>
          <p className="lead">{course.description}</p>
          <div className="trainer-row"><div className="trainer-avatar">{course.trainer.charAt(0)}</div><div><span>COURSE TRAINER</span><strong>{course.trainer}</strong></div></div>
          <div className="details-facts"><div><span>Duration</span><strong>{course.duration}</strong></div><div><span>Format</span><strong>Self-paced</strong></div><div><span>Access</span><strong>Lifetime</strong></div></div>
          <button className="primary-btn large" onClick={() => { onEnroll(course.id); if (!isEnrolled) setTimeout(() => navigate("/profile"), 400); }}>
            {isEnrolled ? "✓ You are enrolled" : "Enroll in this course →"}
          </button>
        </div>
      </section>
    </div>
  );
}