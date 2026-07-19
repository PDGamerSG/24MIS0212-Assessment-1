import { useState } from "react";
import "./App.css";

const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "General Physician" },
  { id: 2, name: "Dr. Mark Williams", specialty: "Cardiologist" },
  { id: 3, name: "Dr. Emily Brown", specialty: "Dermatologist" },
  { id: 4, name: "Dr. James Lee", specialty: "Orthopedic" },
  { id: 5, name: "Dr. Priya Sharma", specialty: "Neurologist" },
];

const initialAppointments = [
  { id: 1, patient: "John Doe", doctor: "Dr. Sarah Johnson", date: "2026-07-20", status: "Confirmed" },
  { id: 2, patient: "Jane Smith", doctor: "Dr. Mark Williams", date: "2026-07-21", status: "Pending" },
];

function App() {
  const [page, setPage] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [form, setForm] = useState({ patient: "", doctor: doctors[0].name, date: "" });
  const [formMsg, setFormMsg] = useState("");

  // Login
  function handleLogin(e) {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      setLoginError("");
      setPage("dashboard");
    } else {
      setLoginError("Invalid username or password.");
    }
  }

  // Book appointment
  function handleBook(e) {
    e.preventDefault();
    if (!form.patient || !form.date) {
      setFormMsg("Please fill in all fields.");
      return;
    }
    const newAppt = {
      id: appointments.length + 1,
      patient: form.patient,
      doctor: form.doctor,
      date: form.date,
      status: "Pending",
    };
    setAppointments([...appointments, newAppt]);
    setForm({ patient: "", doctor: doctors[0].name, date: "" });
    setFormMsg("Appointment booked successfully!");
  }

  // Cancel appointment
  function handleCancel(id) {
    setAppointments(appointments.map((a) => a.id === id ? { ...a, status: "Cancelled" } : a));
  }

  // Logout
  function handleLogout() {
    setUsername("");
    setPassword("");
    setPage("login");
  }

  // ---- PAGES ----

  if (page === "login") {
    return (
      <div className="container">
        <h1>Hospital Appointment System</h1>
        <div className="card">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {loginError && <p className="error">{loginError}</p>}
            <button type="submit">Login</button>
          </form>
          <p className="hint">Use: admin / admin123</p>
        </div>
      </div>
    );
  }

  if (page === "dashboard") {
    return (
      <div className="container">
        <div className="topbar">
          <h1>Hospital Appointment System</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="nav">
          <button onClick={() => setPage("dashboard")} className="active">Dashboard</button>
          <button onClick={() => setPage("book")}>Book Appointment</button>
          <button onClick={() => setPage("appointments")}>My Appointments</button>
          <button onClick={() => setPage("doctors")}>Doctors</button>
        </div>

        <div className="grid3">
          <div className="stat-card">
            <h3>Total Appointments</h3>
            <p className="stat-num">{appointments.length}</p>
          </div>
          <div className="stat-card">
            <h3>Confirmed</h3>
            <p className="stat-num">{appointments.filter((a) => a.status === "Confirmed").length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p className="stat-num">{appointments.filter((a) => a.status === "Pending").length}</p>
          </div>
        </div>

        <div className="card">
          <h2>Recent Appointments</h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.patient}</td>
                  <td>{a.doctor}</td>
                  <td>{a.date}</td>
                  <td><span className={`badge ${a.status.toLowerCase()}`}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (page === "book") {
    return (
      <div className="container">
        <div className="topbar">
          <h1>Hospital Appointment System</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="nav">
          <button onClick={() => setPage("dashboard")}>Dashboard</button>
          <button onClick={() => setPage("book")} className="active">Book Appointment</button>
          <button onClick={() => setPage("appointments")}>My Appointments</button>
          <button onClick={() => setPage("doctors")}>Doctors</button>
        </div>

        <div className="card">
          <h2>Book an Appointment</h2>
          <form onSubmit={handleBook}>
            <label>Patient Name</label>
            <input
              type="text"
              placeholder="Enter patient name"
              value={form.patient}
              onChange={(e) => setForm({ ...form, patient: e.target.value })}
            />
            <label>Select Doctor</label>
            <select value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })}>
              {doctors.map((d) => (
                <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>
              ))}
            </select>
            <label>Appointment Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            {formMsg && <p className={formMsg.includes("success") ? "success" : "error"}>{formMsg}</p>}
            <button type="submit">Book Appointment</button>
          </form>
        </div>
      </div>
    );
  }

  if (page === "appointments") {
    return (
      <div className="container">
        <div className="topbar">
          <h1>Hospital Appointment System</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="nav">
          <button onClick={() => setPage("dashboard")}>Dashboard</button>
          <button onClick={() => setPage("book")}>Book Appointment</button>
          <button onClick={() => setPage("appointments")} className="active">My Appointments</button>
          <button onClick={() => setPage("doctors")}>Doctors</button>
        </div>

        <div className="card">
          <h2>All Appointments</h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.patient}</td>
                  <td>{a.doctor}</td>
                  <td>{a.date}</td>
                  <td><span className={`badge ${a.status.toLowerCase()}`}>{a.status}</span></td>
                  <td>
                    {a.status !== "Cancelled" && (
                      <button className="cancel-btn" onClick={() => handleCancel(a.id)}>Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (page === "doctors") {
    return (
      <div className="container">
        <div className="topbar">
          <h1>Hospital Appointment System</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="nav">
          <button onClick={() => setPage("dashboard")}>Dashboard</button>
          <button onClick={() => setPage("book")}>Book Appointment</button>
          <button onClick={() => setPage("appointments")}>My Appointments</button>
          <button onClick={() => setPage("doctors")} className="active">Doctors</button>
        </div>

        <div className="card">
          <h2>Available Doctors</h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Specialty</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((d) => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td>{d.name}</td>
                  <td>{d.specialty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
}

export default App;
