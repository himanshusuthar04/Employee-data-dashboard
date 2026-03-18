const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const connection = require("./config/db");
const employeeModel = require("./model/schema");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

connection();

app.post("/EmployeeData", async (req, res) => {
  try {
    const { name, salary, position } = req.body;

    if (!name || !salary || !position) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingEmployee = await employeeModel.findOne({ name });

    if (existingEmployee) {
      return res.status(400).json({
        message: "Employee already exists",
      });
    }

    const newEmployee = new employeeModel({
      name,
      salary,
      position,
    });

    await newEmployee.save();

    res.status(201).json({
      message: "Employee added successfully",
      data: newEmployee,
    });
  } catch (error) {
    console.error("POST Error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.get("/EmployeeData", async (req, res) => {
  try {
    const employees = await employeeModel.find();

    res.status(200).json(employees);
  } catch (error) {
    console.error("GET ALL Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.get("/EmployeeData/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Employee ID",
      });
    }

    const employee = await employeeModel.findById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json(employee);
  } catch (error) {
    console.error("GET BY ID Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.put("/EmployeeData/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, salary, position } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Employee ID",
      });
    }

    const updatedEmployee = await employeeModel.findByIdAndUpdate(
      id,
      { name, salary, position },
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      data: updatedEmployee,
    });
  } catch (error) {
    console.error("PUT Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.delete("/EmployeeData/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Employee ID",
      });
    }

    const deletedEmployee = await employeeModel.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json({
      message: "Employee deleted successfully",
    });
  } catch (error) {
    console.error("DELETE Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
