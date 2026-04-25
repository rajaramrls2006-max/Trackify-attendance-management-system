const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/attendance")
  .then(() => {
    console.log("MongoDB Connected ✅");
  })
  .catch((err) => {
    console.log(err);
  });

// Schema

const studentSchema = new mongoose.Schema({
  name: String,
  status: {
    type: String,
    default: "absent" // default absent
  }
});

const Student = mongoose.model("Student", studentSchema);

// ROUTES (IMPORTANT FIXED PATH)
// Mark Present
app.put("/api/students/present/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  student.status = "present";
  await student.save();
  res.json(student);
});

// Mark Absent
app.put("/api/students/absent/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  student.status = "absent";
  await student.save();
  res.json(student);
});

// GET all students
app.get("/api/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// ADD student
app.post("/api/students", async (req, res) => {
  const newStudent = new Student({ name: req.body.name });
  await newStudent.save();
  res.json(newStudent);
});

// MARK attendance
app.put("/api/students/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  student.present = true;
  await student.save();
  res.json(student);
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});