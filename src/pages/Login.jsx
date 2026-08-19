import { useState } from 'react'

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  function handleLogin(event) {
    event.preventDefault()

    if (username === "" && password === "") {
      setMessage("Please enter username and password.")
    }

    else if (username === "" || password === "") {
      setMessage("Please enter username and password.")
    }

    else if (username === "admin" && password === "1234") {
      setMessage("Login successful!")
      setIsLoggedIn(true)
    }

    else {
      setMessage("Invalid username or password.")
    }
  }

  function handleLogout() {
    setUsername("")
    setPassword("")
    setMessage("")
    setIsLoggedIn(false)
  }

  return (
    <div className="page-container">

      <div className="activity-heading">
        <div className="activity-number">
          1
        </div>

        <div>
          <p className="activity-label">ACTIVITY 1</p>
          <h1>Login Authentication</h1>
        </div>
      </div>

      <p className="subtitle">
        Username + password form with validation and a logged-in state.
      </p>

      {!isLoggedIn ? (
        <div className="activity-layout">

          <form
            className="form-card"
            onSubmit={handleLogin}
          >

            <h2>Login Form</h2>

            <label>
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <button
              type="submit"
              className="primary-button"
            >
              Login
            </button>

          </form>

          <div className="result-card">

            <p className="result-label">
              RESULT PANEL
            </p>

            <h2>Login Status</h2>

            {message !== "" ? (
              <div className="message-box">
                {message}
              </div>
            ) : (
              <p className="empty-result">
                Enter your username and password.
              </p>
            )}

            <div className="demo-note">
              <strong>Demo Credentials</strong>

              <p>Username: admin</p>
              <p>Password: 1234</p>
            </div>

          </div>

        </div>
      ) : (
        <div className="success-panel">

          <p className="result-label">
            LOGIN SUCCESSFUL
          </p>

          <h2>
            Welcome, {username}!
          </h2>

          <p>
            You have successfully logged in.
          </p>

          <button
            className="danger-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      )}

    </div>
  )
}

export default Login