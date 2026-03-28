const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

//in memory data
let students = [
  {id: 1, name: "John Doe"},
  {id: 2, name: "Jane Doe"},
];


//fetching all students
app.get("/", (req, res) => {
  res.json(students);
});

//create students
app.post("/students", (req, res) => {
  const {name, school} = req.body;
  const newStudent = {id: students.length + 1, name, school};
  students.push(newStudent);
  res.status(201).json(newStudent);

});

app.put("student/:id",(req, res) => {
  const id = parseInt(req.params.id);
  students = students.map(s => s.id === id ? {...s,... req.body} : s);
  res.status(200).json({message: "Student updated successfully"});
})
//delete a student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(id);
  students = students.filter(s => s.id !== id);
  res.status(200).json({message: "Student deleted successfully",students: students});
});

//fetching a specific student
app.get("/students/:id/school/:name", (req, res) => {
  const {id} = req.params;
  const student = students.find(s => s.id === parseInt(id));
  if(!student) {
    return res.status(404).json({message: "Student not found"});
  }
  res.json(student);
  +6
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});