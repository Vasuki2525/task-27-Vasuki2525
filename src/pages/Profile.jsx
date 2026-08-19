import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Profile({ courses, enrolled }) {
  const user = useUser();
  const enrolledCourses = courses.filter(c => enrolled.includes(c.id));
  return (
    <div className="page">
      <div className="profile-hero">
        <div className="profile-avatar">{user.name.charAt(0)}</div>
        <div><span className="eyebrow">MY PROFILE</span><h1>{user.name}</h1><p>{user.email}</p></div>
      </div>
      <div className="profile-stats"><div><strong>{enrolledCourses.length}</strong><span>Enrolled courses</span></div><div><strong>{courses.length}</strong><span>Available courses</span></div><div><strong>Active</strong><span>Learning status</span></div></div>
      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">YOUR LEARNING</span><h2>Enrolled courses</h2></div></div>
        {enrolledCourses.length ? <div className="course-grid">{enrolledCourses.map(course => <div className="mini-course" key={course.id}><div className={`mini-icon ${course.color}`}>{course.title.slice(0,2)}</div><div><strong>{course.title}</strong><span>{course.trainer} · {course.duration}</span></div><Link to={`/course/${course.id}`}>Open →</Link></div>)}</div> : <div className="empty-state"><h3>No enrolled courses yet</h3><p>Choose a course and start your learning journey.</p><Link to="/courses" className="primary-btn">Browse courses</Link></div>}
      </section>
    </div>
  );
}