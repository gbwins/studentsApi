const express = require("express");

const app = express();
const PORT = 4000;

app.use(express.json()); //middleware to parse JSON request bodies

// In-memory database
let students = [];

// Add a new student
app.post("/students", (req, res) => {
    const { name, age, course } = req.body;


    if (!name || !age || !course) {
    return res.status(400).json({
        message: "Name, age, and course are required."
    });
  }

    const student = {
    id: students.length +1,
    name,
    age,
    course
  };

    students.push(student);

    res.status(201).json({
    message: "Students added successfully", 
    student
  });
});

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Get a student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if(!student) {
    return res.status(404).json({
      message: "Student not found."
    });
  }

  const { name, age, course } = req.body;

  if (name) student.name = name;
  if (age) student.age = age;
  if (course) student.course = course;

  res.json({
    message: "Student updated successfully.", student
  });
});

// Delete a student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found."
    });
  }

  const deletedStudent = students.splice(index, 1);

  res.json({
    message: "Student deleted successfully.",
    student: deletedStudent[0]
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);  
});