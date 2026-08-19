import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const initialCourses = [
  { id: 1, title: "React", trainer: "John", duration: "30 Days", level: "Intermediate", category: "Development", color: "violet", description: "Build modern, component-driven interfaces with React, hooks, routing, and reusable UI patterns." },
  { id: 2, title: "JavaScript", trainer: "Sarah", duration: "24 Days", level: "Beginner", category: "Development", color: "amber", description: "Master the core language of the web with practical JavaScript concepts, ES6+, async code, and DOM APIs." },
  { id: 3, title: "UI/UX Design", trainer: "Michael", duration: "21 Days", level: "Intermediate", category: "Design", color: "pink", description: "Learn user-centered design, wireframing, visual hierarchy, prototyping, and product design fundamentals." },
  { id: 4, title: "Python", trainer: "Emily", duration: "28 Days", level: "Beginner", category: "Programming", color: "blue", description: "Start programming with Python and learn clean syntax, data structures, functions, and real-world automation." },
  { id: 5, title: "Node.js", trainer: "David", duration: "26 Days", level: "Advanced", category: "Backend", color: "green", description: "Create scalable backend services using Node.js, Express, APIs, middleware, and asynchronous programming." },
  { id: 6, title: "Data Analytics", trainer: "Olivia", duration: "32 Days", level: "Intermediate", category: "Analytics", color: "cyan", description: "Turn raw data into useful insights with analysis workflows, visualization, metrics, and business storytelling." }
];

export default function App() {
  const [courses, setCourses] = useState(initialCourses);
  const [enrolled, setEnrolled] = useState([1, 3]);
  const [theme, setTheme] = useState(() => localStorage.getItem("lms-theme") || "light");

  useEffect(() => {
    localStorage.setItem("lms-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    console.log("Course list changed:", courses);
  }, [courses]);

  const addCourse = (course) => {
    setCourses(prev => [...prev, { ...course, id: Date.now(), color: "violet" }]);
  };

  const deleteCourse = (id) => {
    setCourses(prev => prev.filter(c => c.id !== id));
    setEnrolled(prev => prev.filter(courseId => courseId !== id));
  };

  const enrollCourse = (id) => {
    setEnrolled(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  return (
    <div className="app-shell">
      <Header theme={theme} onToggleTheme={() => setTheme(t => t === "light" ? "dark" : "light")} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home courses={courses} enrolled={enrolled} onEnroll={enrollCourse} />} />
          <Route path="/courses" element={<Courses courses={courses} enrolled={enrolled} onEnroll={enrollCourse} onDelete={deleteCourse} onAdd={addCourse} />} />
          <Route path="/course/:id" element={<CourseDetails courses={courses} enrolled={enrolled} onEnroll={enrollCourse} />} />
          <Route path="/profile" element={<Profile courses={courses} enrolled={enrolled} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}