
const express = require("express");
const mongoose = require("mongoose");
const Employee = require("../models/Employee");

const router = express.Router();

// GET: Fetch all employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Add a new employee
router.post("/", async (req, res) => {
  try {
    const { name, email, designation } = req.body;

    if (!name?.trim() || !email?.trim() || !designation?.trim()) {
      return res.status(400).json({
        message: "Name, email and designation are required",
      });
    }

    const employee = await Employee.create({
      name,
      email,
      designation,
    });

    res.status(201).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already exists" });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: error.message });
  }
});

// PUT: Update an employee
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, designation } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid employee ID" });
    }

    if (!name?.trim() || !email?.trim() || !designation?.trim()) {
      return res.status(400).json({
        message: "Name, email and designation are required",
      });
    }

    const employee = await Employee.findByIdAndUpdate(
      id,
      { name, email, designation },
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already exists" });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: error.message });
  }
});

// DELETE: Remove an employee
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid employee ID" });
    }

    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
