import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [marks, setMarks] = useState("");
  const [editId, setEditId] = useState(null);
  const [sortOrder, setSortOrder] = useState(null); // null, 'asc', 'desc'

  // Add or update student
  const handleAdd = () => {
    if (!name.trim() || !roll.trim() || !marks.trim()) return;

    const newStudent = { id: Date.now(), name, roll, marks: Number(marks) };

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId ? newStudent : student
        )
      );
      setEditId(null);
    } else {
      setStudents([...students, newStudent]);
    }

    setName("");
    setRoll("");
    setMarks("");
  };

  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  // Edit student
  const handleEdit = (student) => {
    setName(student.name);
    setRoll(student.roll);
    setMarks(student.marks);
    setEditId(student.id);
  };

  // Sorting function
  const handleSort = (order) => {
    setSortOrder(order);
    const sorted = [...students].sort((a, b) =>
      order === "asc" ? a.marks - b.marks : b.marks - a.marks
    );
    setStudents(sorted);
  };

  // Average marks
  const averageMarks =
    students.length > 0
      ? (
          students.reduce((acc, cur) => acc + cur.marks, 0) / students.length
        ).toFixed(2)
      : 0;

  return (
    <div className="app">
      <h1>Students Results</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Roll No."
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />
        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />
        <button onClick={handleAdd}>{editId !== null ? "Update" : "Add"}</button>
      </div>

      {students.length > 0 && (
        <div className="sort-buttons">
          <button onClick={() => handleSort("asc")}>Sort Asc</button>
          <button onClick={() => handleSort("desc")}>Sort Desc</button>
        </div>
      )}

      {students.length === 0 ? (
        <p>No students yet!</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No.</th>
                <th>Marks</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>{student.marks}</td>
                  <td>{student.marks >= 40 ? "Pass" : "Fail"}</td>
                  <td>
                    <button onClick={() => handleEdit(student)}>Edit</button>
                    <button onClick={() => handleDelete(student.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="average">Average Marks: {averageMarks}</p>
        </>
      )}
    </div>
  );
};

export default App;
