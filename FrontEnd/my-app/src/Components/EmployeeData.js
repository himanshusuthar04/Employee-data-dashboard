import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./EmployeeData.css";

const EmployeeData = () => {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("Default");

  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []); 
 
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/EmployeeData");

      setEmployees(res.data);
      setFilteredEmployees(res.data);
    } catch (error) {
      console.log("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...employees];

    const searchText = search.toLowerCase();

    result = result.filter(
      (emp) =>
        emp.name?.toLowerCase().includes(searchText) ||
        emp.position?.toLowerCase().includes(searchText)
      // ||emp.salary?.toLowerCase().includes(searchText)
    );

    if (sortType === "nameAsc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortType === "nameDesc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (sortType === "salaryHigh") {
      result.sort((a, b) => b.salary - a.salary);
    }

    if (sortType === "salaryLow") {
      result.sort((a, b) => a.salary - b.salary);
    }

    setFilteredEmployees(result);
  }, [search, employees, sortType]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/EmployeeData/${id}`);

      fetchEmployees();
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  return (
    <div className="data-container">
      <h2 className="data-title">Employee Management</h2>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          className="sort-select"
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value="Default">None</option>
          <option value="nameAsc">Name A → Z</option>
          <option value="nameDesc">Name Z → A</option>
          <option value="salaryHigh">Salary High → Low</option>
          <option value="salaryLow">Salary Low → High</option>
        </select>

        <button className="add-btn" onClick={() => navigate("/add")}>
          Add Employee
        </button>
      </div>

      {loading ? (
        <p className="info-text">Loading...</p>
      ) : filteredEmployees.length === 0 ? (
        <p className="info-text">No Employee Found</p>
      ) : (
        <div className="table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Name</th>
                <th>Position</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((emp, index) => (
                <tr key={emp._id}>
                  <td>{index + 1}</td>

                  <td>{emp.name}</td>

                  <td>{emp.position}</td>

                  <td>₹ {emp.salary}</td>

                  <td className="action-btns">
                    <button
                      className="edit-btn"
                      onClick={() => navigate(`/edit/${emp._id}`)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(emp._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeData;
