const mongoose = require("mongoose");

const employeeSchema = mongoose.Schema(
  {
    name: { type: String, require: true },
    salary: { type: String, require: true },
    position: { type: String, require: true },
  },
  { timestamps: true }
);
const employeeModel = mongoose.model("Employee", employeeSchema);

module.exports = employeeModel;
