const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const Student = mongoose.model("Student", new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  branch: { type: String, required: true }
}));

// POST: add a student
app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body || {});
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET: retrieve all students
app.get("/students", async (req, res) => {
  try {
    res.json(await Student.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT: update a student by ID
app.put("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body || {}, {
      returnDocument: "after",
      runValidators: true
    });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE: delete a student by ID
app.delete("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => app.listen(3000, () => console.log("Server: http://localhost:3000/students")))
  .catch((err) => console.log("MongoDB error:", err.message));