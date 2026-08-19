import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getInstructors } from "../services/api";
import { useUser } from "../context/UserContext";
import CourseCard from "../components/CourseCard";

export default function Home({ courses, enrolled, onEnroll }) {
  const user = useUser();
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getInstructors()
      .then(data => active && setInstructors(data.slice(0, 4)))
      .catch(() => active && setError("Could not load instructor data. Please try again later."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  return (
    <div className="page">
      <section className="hero">
        <div>
          <span className="eyebrow">STUDENT DASHBOARD</span>
          <h1>Keep learning,<br /><em>{user.name}.</em></h1>
          <p>Build skills that move you forward. Continue your learning journey and discover courses designed for your goals.</p>
          <div className="hero-actions">
            <Link className="primary-btn" to="/courses">Explore courses <span>→</span></Link>
            <Link className="secondary-btn" to="/profile">View profile</Link>
          </div>
        </div>
        <div className="hero-art">
          <div className="floating-stat"><strong>{courses.length}</strong><span>Available courses</span></div>
          <div className="learning-orbit"><span>LEARN</span></div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><span className="eyebrow">CURATED FOR YOU</span><h2>Featured courses</h2></div>
          <Link to="/courses" className="view-all">View all courses →</Link>
        </div>
        <div className="course-grid home-grid">
          {courses.slice(0, 3).map(course => <CourseCard key={course.id} course={course} enrolled={enrolled} onEnroll={onEnroll} />)}
        </div>
      </section>

      <section className="section-block instructor-section">
        <div className="section-heading">
          <div><span className="eyebrow">LEARN FROM EXPERTS</span><h2>Instructors</h2></div>
        </div>
        {loading && <div className="loader"><span></span> Loading instructors...</div>}
        {error && <div className="error-box">{error}</div>}
        {!loading && !error && (
          <div className="instructor-grid">
            {instructors.map(person => (
              <div className="instructor-card" key={person.id}>
                <div className="instructor-avatar">{person.name.charAt(0)}</div>
                <div><strong>{person.name}</strong><span>{person.company?.name || "Course Instructor"}</span></div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}