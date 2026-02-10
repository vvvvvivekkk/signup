import React, { useState } from 'react'

function Signup() {

  const [d, setD] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleSubmit = async () => {
    // UserController expects query params: n, e, p, or we can send JSON if we update backend
    // Using URLSearchParams as per previous working implementation for /api/signup
    const params = new URLSearchParams();
    params.append('n', d.name);
    params.append('e', d.email);
    params.append('p', d.password);

    try {
      const response = await fetch("http://localhost:8081/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params
      });

      if (response.ok) {
        alert("Signup successful!");
      } else {
        alert("Signup failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error submitting form");
    }
  };

  return (
    <div>
      <center>
        <div>
          <h2>Signup</h2>

          <input
            type="text"
            placeholder="username"
            value={d.name}
            onChange={(e) => setD({ ...d, name: e.target.value })}
          />
          <br />

          <input
            type="email"
            placeholder="email"
            value={d.email}
            onChange={(e) => setD({ ...d, email: e.target.value })}
          />
          <br />

          <input
            type="password"
            placeholder="password"
            value={d.password}
            onChange={(e) => setD({ ...d, password: e.target.value })}
          />
          <br />

          <button onClick={handleSubmit}>Signup</button>

          <br /><br />

          <div>Name : {d.name}</div>
          <div>Email : {d.email}</div>
          <div>Password : {d.password}</div>

        </div>
      </center>
    </div>
  )
}

export default Signup
