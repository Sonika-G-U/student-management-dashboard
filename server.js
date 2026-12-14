const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [
  { id: 1, name: "Ashwin Kumar", email: "ashwin@example.com", course: "DevOps", year: "3rd Year" },
  { id: 2, name: "Rahul Sharma", email: "rahul@example.com", course: "Python", year: "3rd Year" },
  { id: 3, name: "Ananya Rao", email: "ananya@example.com", course: "Web Development", year: "2nd Year" }
];

app.get("/api/students", (req, res) => res.json(students));

app.post("/api/students", (req, res) => {
  const { name, email, course, year } = req.body;
  if (!name || !email || !course || !year) {
    return res.status(400).json({ message: "All fields are required." });
  }
  const student = {
    id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
    name, email, course, year
  };
  students.push(student);
  res.status(201).json(student);
});

app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = students.length;
  students = students.filter(s => s.id !== id);
  if (students.length === before) return res.status(404).json({ message: "Student not found." });
  res.json({ message: "Student deleted successfully." });
});

app.listen(PORT, () => {
  console.log(`Student Management Dashboard running at http://localhost:${PORT}`);
});