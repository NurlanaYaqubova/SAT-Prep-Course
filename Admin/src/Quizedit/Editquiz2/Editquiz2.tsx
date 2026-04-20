import React, { useState, useEffect } from "react";
import "./Editquiz2.scss"; // SCSS faylını ayrıca yaratmalısan
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png";
import videoLogo from "./video.png";
import quizLogo from "./quizlogo.png";

type Question = {
  id: number;
  text: string;
  module: string;
  difficulty: string;
};

const initialQuestions: Question[] = [
  { id: 1, text: "If 3x + 5 = 14, what is the value of x?", module: "Algebra", difficulty: "Easy" },
  { id: 2, text: "What is the area of a circle with a radius of 7?", module: "Geometry", difficulty: "Medium" },
  { id: 3, text: "Solve for y: 2y - 8 = 10", module: "Algebra", difficulty: "Easy" },
  { id: 4, text: "Find the slope of the line passing through (1, 2) and (3, 6).", module: "Geometry", difficulty: "Medium" },
  { id: 5, text: "What is the value of 5^3?", module: "Algebra", difficulty: "Easy" },
  { id: 6, text: "Calculate the volume of a cube with side length 4.", module: "Geometry", difficulty: "Medium" },
  { id: 7, text: "If a = 4 and b = -2, what is a + b?", module: "Algebra", difficulty: "Easy" },
  { id: 8, text: "Determine the circumference of a circle with diameter 10.", module: "Geometry", difficulty: "Medium" },
  { id: 9, text: "Solve the inequality: 2x + 3 < 9", module: "Algebra", difficulty: "Easy" },
  { id: 10, text: "Find the area of a triangle with base 6 and height 8.", module: "Geometry", difficulty: "Medium" },
];

const Editquiz2: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  // Filtrelenmiş sorular
  const filteredQuestions = questions.filter(q =>
    q.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredQuestions.map(q => q.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const toggleSelectOne = (id: number, checked: boolean) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (checked) newSet.add(id);
      else newSet.delete(id);
      return newSet;
    });
  };

  const deleteQuestion = (id: number) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const allSelected = filteredQuestions.length > 0 && filteredQuestions.every(q => selectedIds.has(q.id));
  const someSelected = filteredQuestions.some(q => selectedIds.has(q.id));

  return (
    <div className="editquiz2-layout">
      <aside className="editquiz2-sidebar">
        <div className="editquiz2-logo">
          <img src={mathprepLogo} alt="Logo" className="logo-icon" />
          <span className="logo-text">MathPrep</span>
        </div>
        <nav className="editquiz2-nav">
          <ul>
            <li className="editquiz2-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="editquiz2-nav-item active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="editquiz2-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="editquiz2-nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <div className="editquiz2-logout">
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </div>
      </aside>

      <main className="editquiz2-content">
        <h1>Edit Quiz from Course</h1>

        <div className="editquiz2-breadcrumbs">
          <span className="crumb">Edit Quiz from Course</span>
          <i className="fa-solid fa-greater-than"></i>
          <span className="crumb">Mathematics | Algebra</span>
          <i className="fa-solid fa-greater-than"></i>
          <span className="crumb">SAT Math Quiz 1</span>
        </div>

        <div className="editquiz2-search-wrapper">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Search quiz name"
            className="search-input"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>Select</th>
              <th>List of Question</th>
              <th>Module</th>
              <th>Difficulty</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredQuestions.map(({ id, text, module, difficulty }) => (
              <tr key={id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.has(id)}
                    onChange={e => toggleSelectOne(id, e.target.checked)}
                  />
                </td>
                <td>{text}</td>
                <td><span className="module-badge">{module}</span></td>
                <td><span className={`difficulty-badge difficulty-${difficulty.toLowerCase()}`}>{difficulty}</span></td>
                <td>
                  <i className="fas fa-trash delete-icon" style={{ cursor: "pointer" }} onClick={() => deleteQuestion(id)}></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="editquiz2-footer-info">
          <span>{selectedIds.size} questions selected</span>
        </div>

        <div className="editquiz2-pagination">
          <button disabled className="page-btn" id="prevPage">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </button>
          <button className="page-btn active" id="page1">1</button>
          <button className="page-btn" id="page2">2</button>
          <span>...</span>
          <button className="page-btn" id="page9">9</button>
          <button className="page-btn" id="page10">10</button>
          <button className="page-btn" id="nextPage">
            Next <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className="actions">
          <button className="cancel-btn" id="cancelBtn">Cancel</button>
          <button className="delete-btn" id="deleteBtn">Delete</button>
        </div>
      </main>
    </div>
  );
};

export default Editquiz2;
