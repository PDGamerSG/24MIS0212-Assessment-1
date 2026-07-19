import { useState } from "react";
import "./App.css";

const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "General Physician" },
  { id: 2, name: "Dr. Mark Williams", specialty: "Cardiologist" },
<<<<<<< HEAD
  { id: 3, name: "Dr. Emily Brown", specialty: "Dermatologist" },
=======
  { id: 3, name: "Dr. Emily Clark", specialty: "Dermatologist" },
>>>>>>> conflict-branch
];

function App() {
  return (
    <div>
      <h1>Hospital Appointment Booking System</h1>
      <h2>Login Page</h2>

      <input type="text" placeholder="Username" />
      <br /><br />

      <input type="password" placeholder="Password" />
      <br /><br />

      <button>Login</button>
    </div>
  );
}

export default App;
