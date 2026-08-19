import { useState, useEffect } from "react";
import CourseCard from "../components/CourseCard";
import SearchBar from "../components/SearchBar";

export default function Courses({ courses, enrolled, onEnroll, onDelete, onAdd }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", trainer: "", duration: "30 Days", level: "Beginner", category: "Development", description: "" });

  useEffect(() => console.log("Course search changed:", search), [search]);

  const filtered = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.trainer.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  const submit = e => {
    e.preventDefault();
    if (!newCourse.title.trim() || !newCourse.trainer.trim()) return;
    onAdd(newCourse);
    setNewCourse({ title: "", trainer: "", duration: "30 Days", level: "Beginner", category: "Development", description: "" });
    setShowForm(false);
  };

  return (
    <div className="page">
      <div className="page-title-row">
        <div><span className="eyebrow">LEARNING LIBRARY</span><h1>All courses</h1><p>Find your next skill and start learning today.</p></div>
        <button className="primary-btn" onClick={() => setShowForm(v => !v)}>＋ Add course</button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={submit}>
          <h3>Add a new course</h3>
          <div className="form-grid">
            <input required placeholder="Course title" value={newCourse.title} onChange={e => setNewCourse({...newCourse, title:e.target.value})} />
            <input required placeholder="Trainer name" value={newCourse.trainer} onChange={e => setNewCourse({...newCourse, trainer:e.target.value})} />
            <input placeholder="Duration" value={newCourse.duration} onChange={e => setNewCourse({...newCourse, duration:e.target.value})} />
            <input placeholder="Category" value={newCourse.category} onChange={e => setNewCourse({...newCourse, category:e.target.value})} />
          </div>
          <textarea placeholder="Short course description" value={newCourse.description} onChange={e => setNewCourse({...newCourse, description:e.target.value})} />
          <button className="primary-btn" type="submit">Create course</button>
        </form>
      )}

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <span className="result-count">{filtered.length} courses</span>
      </div>
      <div className="course-grid">
        {filtered.map(course => <CourseCard key={course.id} course={course} enrolled={enrolled} onEnroll={onEnroll} onDelete={onDelete} />)}
      </div>
      {!filtered.length && <div className="empty-state"><div>⌕</div><h3>No courses found</h3><p>Try another search term.</p></div>}
    </div>
  );
}