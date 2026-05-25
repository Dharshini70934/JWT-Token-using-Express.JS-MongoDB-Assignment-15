import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// GET all students
router.get("/", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// POST add student
router.post("/", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Student Added", student });
});

// PUT update student
router.put("/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Student Updated", student });
});

// DELETE student
router.delete("/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted" });
});

export default router;