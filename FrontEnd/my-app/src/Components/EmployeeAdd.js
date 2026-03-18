import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./EmployeeAdd.css";

const EmployeeAdd = () => {
  const [employee, setEmployee] = useState({
    name: "",
    position: "",
    salary: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/EmployeeData", employee);

      alert("Employee Added Successfully");

      setEmployee({
        name: "",
        position: "",
        salary: "",
      });

      navigate("/");
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
      alert("Something went wrong");
    }
  };

  return (
    <div className="add-page">
      <div className="form-container">
        <form className="employee-form" onSubmit={handleSubmit}>
          <h2 className="form-title">Add Employee</h2>

          <input
            type="text"
            name="name"
            placeholder="Enter Employee Name"
            value={employee.name}
            onChange={handleChange}
            className="form-input"
            required
          />

          <input
            type="text"
            name="position"
            placeholder="Enter Position"
            value={employee.position}
            onChange={handleChange}
            className="form-input"
            required
          />

          <input
            type="number"
            name="salary"
            placeholder="Enter Salary"
            value={employee.salary}
            onChange={handleChange}
            className="form-input"
            required
          />

          <div className="button-group">
            <button type="submit" className="submit-btn">
              Add Employee
            </button>

            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/")}
            >
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeAdd;
