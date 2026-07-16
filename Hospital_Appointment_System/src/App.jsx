import { useState } from "react";
import "./App.css";

const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "General Physician" },
  { id: 2, name: "Dr. Mark Williams", specialty: "Cardiologist" },
  { id: 3, name: "Dr. Emily Davis", specialty: "Dermatologist" },
];

function App() {
  const [form, setForm] = useState({
    patientName: "",
    doctor: "",
    date: "",
    time: "",
  });
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.patientName || !form.doctor || !form.date || !form.time) {
      setMessage("Please fill in all fields.");
      return;
    }
    const newAppointment = { ...form, id: Date.now() };
    setAppointments([...appointments, newAppointment]);
    setMessage("Appointment booked successfully!");
    setForm({ patientName: "", doctor: "", date: "", time: "" });
  }

  function handleDelete(id) {
    setAppointments(appointments.filter((a) => a.id !== id));
  }

  return (
    <div className="container">
      <h1>Hospital System</h1>

      <div className="card">
        <h2>Book an Appointment</h2>
        <form onSubmit={handleSubmit}>
          <label>Patient Name</label>
          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Select Doctor</label>
          <select name="doctor" value={form.doctor} onChange={handleChange}>
            <option value="">-- Choose a Doctor --</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name} — {doc.specialty}
              </option>
            ))}
          </select>

          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <label>Time</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />

          <button type="submit">Book Appointment</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>

      {appointments.length > 0 && (
        <div className="card">
          <h2>Booked Appointments</h2>
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.patientName}</td>
                  <td>{a.doctor}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(a.id)}
                    >
                      Cancel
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
}

export default App;
