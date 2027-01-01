
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [issueForm, setIssueForm] = useState({
    title: "",
    description: "",
    category: "Water",
    priority: "Medium"
  });

  const [issues, setIssues] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch logged-in user's grievances
  const loadIssues = async (authToken) => {
    try {
      const response = await axios.get(`${API}/issues`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      setIssues(response.data.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load grievances."
      );
    }
  };

  useEffect(() => {
    if (token) {
      loadIssues(token);
    }
  }, [token]);

  // Handle login and registration fields
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Login / Register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const endpoint = isLogin ? "/login" : "/register";

      const response = await axios.post(
        `${API}/auth${endpoint}`,
        form
      );

      if (isLogin) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        setToken(response.data.token);
        setUser(response.data.user);
      } else {
        setMessage("Registration successful! Please log in.");
        setIsLogin(true);
        setForm({ name: "", email: "", password: "" });
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong."
      );
    }
  };

  // Submit grievance
  const handleIssueSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post(`${API}/issues`, issueForm, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage("Grievance submitted successfully!");

      setIssueForm({
        title: "",
        description: "",
        category: "Water",
        priority: "Medium"
      });

      loadIssues(token);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to submit grievance."
      );
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setIssues([]);
    setMessage("");
  };

  // Authentication screen
  if (!token) {
    return (
      <div className="page">
        <div className="auth-card">
          <h1>Resolve<span>X</span></h1>
          <p>Smart Issue & Grievance Management Platform</p>

          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          <p>
            {isLogin ? "Don't have an account?" : "Already registered?"}
            <button
              className="switch-btn"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    );
  }

  // Admin dashboard
  if (user?.role === "admin") {
    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <h1>Resolve<span>X</span> Admin</h1>
          <div>
            Welcome, {user?.name}!
            <button onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <main className="dashboard-content">
          <h2>Admin Dashboard</h2>
          <p>Manage all submitted grievances.</p>

          <section className="stats">
            <div className="stat-card">
              <h3>{issues.length}</h3>
              <p>Total Grievances</p>
            </div>
            <div className="stat-card">
              <h3>{issues.filter(i => i.status === "Pending").length}</h3>
              <p>Pending</p>
            </div>
            <div className="stat-card">
              <h3>{issues.filter(i => i.status === "In Progress").length}</h3>
              <p>In Progress</p>
            </div>
            <div className="stat-card">
              <h3>{issues.filter(i => i.status === "Resolved").length}</h3>
              <p>Resolved</p>
            </div>
          </section>

          <section className="panel">
            <h2>All Grievances</h2>

            {issues.length === 0 ? (
              <p>No grievances available.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.map(issue => (
                      <tr key={issue._id}>
                        <td>{issue.title}</td>
                        <td>{issue.category}</td>
                        <td>{issue.priority}</td>
                        <td>
  <span className={`status-badge ${issue.status.toLowerCase().replace(" ", "-")}`}>
    {issue.status}
  </span>
</td>
                        <td>
                          <select
                            value={issue.status}
                            onChange={async (e) => {
                              try {
                                await axios.patch(
                                  `${API}/issues/${issue._id}`,
                                  { status: e.target.value },
                                  {
                                    headers: {
                                      Authorization: `Bearer ${token}`
                                    }
                                  }
                                );
                                loadIssues(token);
                              } catch (error) {
                                setMessage(
                                  error.response?.data?.message ||
                                  "Unable to update status."
                                );
                              }
                            }}
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {message && <p className="message">{message}</p>}
        </main>
      </div>
    );
  }


  // User dashboard
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Resolve<span>X</span></h1>
        <div>
          Welcome, {user?.name || "User"}!
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h2>My Dashboard</h2>
        <p>Manage and track your grievances in one place.</p>

        <section className="stats">
          <div className="stat-card">
            <h3>{issues.length}</h3>
            <p>Total Grievances</p>
          </div>

          <div className="stat-card">
            <h3>{issues.filter(i => i.status === "Pending").length}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{issues.filter(i => i.status === "In Progress").length}</h3>
            <p>In Progress</p>
          </div>

          <div className="stat-card">
            <h3>{issues.filter(i => i.status === "Resolved").length}</h3>
            <p>Resolved</p>
          </div>
        </section>

        <section className="panel">
          <h2>Submit a New Grievance</h2>

          <form onSubmit={handleIssueSubmit}>
            <input
              placeholder="Grievance Title"
              value={issueForm.title}
              onChange={e =>
                setIssueForm({ ...issueForm, title: e.target.value })
              }
              required
            />

            <textarea
              placeholder="Describe your grievance..."
              value={issueForm.description}
              onChange={e =>
                setIssueForm({ ...issueForm, description: e.target.value })
              }
              required
            />

            <select
              value={issueForm.category}
              onChange={e =>
                setIssueForm({ ...issueForm, category: e.target.value })
              }
            >
              <option>Water</option>
              <option>Electricity</option>
              <option>Internet</option>
              <option>Infrastructure</option>
              <option>Other</option>
            </select>

            <select
              value={issueForm.priority}
              onChange={e =>
                setIssueForm({ ...issueForm, priority: e.target.value })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button type="submit">Submit Grievance</button>
          </form>
        </section>

        {message && <p className="message">{message}</p>}

        <section className="panel">
          <h2>My Grievances</h2>

          {issues.length === 0 ? (
            <p>No grievances submitted yet.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {issues.map(issue => (
                    <tr key={issue._id}>
                      <td>{issue.title}</td>
                      <td>{issue.category}</td>
                      <td>{issue.priority}</td>
                      <td>
  <span className={`status-badge ${issue.status.toLowerCase().replace(" ", "-")}`}>
    {issue.status}
  </span>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
