import { useState } from "react";

type Course = {
  subject: string;
  grade: keyof typeof gradeToPoint;
};

const gradeToPoint = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
  W: null,
};

export default function CourseListGPA() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [subject, setSubject] = useState<string>("");
  const [grade, setGrade] = useState<keyof typeof gradeToPoint>("A");
  const [gpa, setGpa] = useState<string | number>(0);

  const addCourse = () => {
    if (subject.trim() !== "") {
      setCourses([...courses, { subject, grade }]);
      setSubject("");
      setGrade("A");
    }
  };

  const removeCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let count = 0;
    courses.forEach((c) => {
      const point = gradeToPoint[c.grade];
      if (point !== null) {
        totalPoints += point;
        count++;
      }
    });
    setGpa(count > 0 ? (totalPoints / count).toFixed(2) : 0);
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">📚 ระบบคำนวณ GPA</h1>

        <div className="form-row">
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="ชื่อวิชา"
            className="input"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value as keyof typeof gradeToPoint)}
            className="input"
          >
            {Object.keys(gradeToPoint).map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <button onClick={addCourse} className="btn add">➕ เพิ่ม</button>
        </div>

        <ul className="course-list">
          {courses.map((c, index) => (
            <li key={index} className="course-item">
              <span className={c.grade === "F" ? "text-fail" : "text-normal"}>
                {c.subject} — {c.grade}
              </span>
              <button onClick={() => removeCourse(index)} className="btn delete">ลบ</button>
            </li>
          ))}
        </ul>

        <div className="gpa-section">
          <button onClick={calculateGPA} className="btn calc">คำนวณ GPA</button>
          <div className="gpa-result">GPA: {gpa}</div>
        </div>
      </div>
    </div>
  );
}