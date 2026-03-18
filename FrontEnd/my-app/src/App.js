// 1. Install all library in this terminal
// npm install react@18 react-dom@18 react-router-dom@6

import "./App.css";
import { Route, Routes } from "react-router-dom";
import EmployeeData from "./Components/EmployeeData";
import EmployeeAdd from "./Components/EmployeeAdd";
import Employee404 from "./Components/Employee404";
import EmployeeEdit from "./Components/EmployeeEdit";

function App() {
  return (
    <div className="app-wrapper">
      <main className="app-content">
        <Routes>
          <Route path="/" element={<EmployeeData />} />
          <Route path="/add" element={<EmployeeAdd />} />
          <Route path="/edit/:id" element={<EmployeeEdit />} />
          <Route path="*" element={<Employee404 />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
