import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./EmployeeEdit.css";

const EmployeeEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    position: "",
    salary: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/EmployeeData/${id}`
        );
        setEmployee(res.data);
      } catch (error) {
        console.log("Error fetching employee:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEmployee();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:5000/EmployeeData/${id}`, {
        ...employee,
        salary: Number(employee.salary),
      });

      alert("Employee updated successfully");
      navigate("/");
    } catch (error) {
      console.log("Update Error:", error);
    }
  };

  if (loading) {
    return <h2 className="loading-text">Loading...</h2>;
  }

  return (
    <div className="edit-page">
      <div className="form-container">
        <h2 className="form-title">Edit Employee</h2>

        <form onSubmit={handleUpdate} className="employee-form">
          <input
            className="form-input"
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Employee Name"
            required
          />

          <input
            className="form-input"
            type="text"
            name="position"
            value={employee.position}
            onChange={handleChange}
            placeholder="Position"
            required
          />

          <input
            className="form-input"
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            placeholder="Salary"
            required
          />

          <div className="button-group">
            <button className="update-btn" type="submit">
              Update Employee
            </button>

            <button
              className="cancel-btn"
              type="button"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeEdit;