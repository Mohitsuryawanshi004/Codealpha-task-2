import React, { useState, useEffect } from "react";
import "./App.css";   // 👈 CSS import zaroori hai

const API = "http://localhost:3000/api";

function App() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [events, setEvents] = useState([]);

  const [userName, setUserName] = useState("");
  const [eventId, setEventId] = useState("");

  const [searchName, setSearchName] = useState("");
  const [registrations, setRegistrations] = useState([]);

  // Fetch events
  const getEvents = async () => {
    const res = await fetch(`${API}/events`);
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    getEvents();
  }, []);

  // Add event
  const addEvent = async () => {
    await fetch(`${API}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, date, location }),
    });
    alert("Event Added");
    getEvents();
  };

  // Register user
  const registerUser = async () => {
    await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, event: eventId }),
    });
    alert("Registered");
  };

  // Get registrations
  const getRegistrations = async () => {
    const res = await fetch(`${API}/my-registrations/${searchName}`);
    const data = await res.json();
    setRegistrations(data);
  };

  return (
    <div className="container">
      <h1>Event Registration System</h1>

      <h2>Add Event</h2>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Date" onChange={(e) => setDate(e.target.value)} />
      <input placeholder="Location" onChange={(e) => setLocation(e.target.value)} />
      <button onClick={addEvent}>Add Event</button>

      <h2>All Events</h2>
      <ul>
        {events.map((e) => (
          <li key={e._id}>
            {e.title} | {e.date} | {e.location} <br />
            <b>ID:</b> {e._id}
          </li>
        ))}
      </ul>

      <h2>Register User</h2>
      <input placeholder="User Name" onChange={(e) => setUserName(e.target.value)} />
      <input placeholder="Event ID" onChange={(e) => setEventId(e.target.value)} />
      <button onClick={registerUser}>Register</button>

      <h2>My Registrations</h2>
      <input placeholder="User Name" onChange={(e) => setSearchName(e.target.value)} />
      <button onClick={getRegistrations}>Get Registrations</button>

      <ul>
        {registrations.map((r) => (
          <li key={r._id}>
            {r.userName} registered for {r.event.title} ({r.event.location})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
