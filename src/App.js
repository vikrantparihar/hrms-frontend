import React, { useEffect, useState } from "react";
import API_URL from "./api";

function App() {

  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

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
        full_name: name,
        email: email,
        department: department
      })
    });

    fetchEmployees();
  };

  const deleteEmployee = async (id) => {

    await fetch(`${API_URL}/employees/${id}`, {
      method: "DELETE"
    });

    fetchEmployees();
  };

  return (
    <div style={{ padding: 40 }}>

      <h1>HRMS Lite Dashboard</h1>

      <h2>Add Employee</h2>

      <input
        placeholder="Full Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Department"
        onChange={(e) => setDepartment(e.target.value)}
      />

      <button onClick={addEmployee}>Add Employee</button>

      <h2>Employee List</h2>

      {employees.map((emp) => (

        <div key={emp._id}>

          {emp.full_name} - {emp.department}

          <button onClick={() => deleteEmployee(emp._id)}>
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default App;