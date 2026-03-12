import React, { useEffect, useState } from "react";
import API_URL from "./api";

function App() {

  const [employees, setEmployees] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const fetchEmployees = async () => {
    const res = await fetch(`${API_URL}/employees`);
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async () => {

    await fetch(`${API_URL}/employees`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        employee_id: employeeId,
        full_name: name,
        email: email,
        department: department
      })
    });

    setEmployeeId("");
    setName("");
    setEmail("");
    setDepartment("");

    fetchEmployees();
  };

  const deleteEmployee = async (id) => {

    await fetch(`${API_URL}/employees/${id}`, {
      method: "DELETE"
    });

    fetchEmployees();
  };

  const markAttendance = async () => {

    await fetch(`${API_URL}/attendance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        employee_id: employeeId,
        date: date,
        status: status
      })
    });

    alert("Attendance Marked");

    setEmployeeId("");
    setDate("");
    setStatus("Present");
  };

  return (

    <div style={{ padding: 40 }}>

      <h1>HRMS Lite Dashboard</h1>

      <h2>Add Employee</h2>

      <input
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <h2>Employee List</h2>

      {employees.map((emp) => (

        <div key={emp._id}>

          {emp.employee_id} - {emp.full_name} - {emp.department}

          <button onClick={() => deleteEmployee(emp._id)}>
            Delete
          </button>

        </div>

      ))}

      <h2>Mark Attendance</h2>

      <input
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button onClick={markAttendance}>
        Mark Attendance
      </button>

    </div>

  );
}

export default App;