import { useState } from 'react'

function PasswordChecker() {
  const [password, setPassword] = useState("")
  const [strength, setStrength] = useState("")
  const [statusMessage, setStatusMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [showResult, setShowResult] = useState(false)

  function handleCheckPassword() {
    if (password === "") {
      setErrorMessage("Please enter a password.")
      setStrength("")
      setStatusMessage("")
      setShowResult(false)
    } else if (password.length < 6) {
      setStrength("Weak Password")
      setStatusMessage(
        "Status: Weak – Create a stronger password."
      )
      setErrorMessage("")
      setShowResult(true)
    } else if (password.length <= 9) {
      setStrength("Medium Password")
      setStatusMessage(
        "Status: Weak – Create a stronger password."
      )
      setErrorMessage("")
      setShowResult(true)
    } else {
      setStrength("Strong Password")
      setStatusMessage(
        "Status: Strong – You can use this password."
      )
      setErrorMessage("")
      setShowResult(true)
    }
  }

  function handleClear() {
    setPassword("")
    setStrength("")
    setStatusMessage("")
    setErrorMessage("")
    setShowResult(false)
  }

  return (
    <div className="page-container">
      <div className="activity-heading">
        <div className="activity-number">
          3
        </div>

        <div>
          <p className="activity-label">
            ACTIVITY 3
          </p>

          <h1>Password Strength Checker</h1>
        </div>
      </div>

      <p className="subtitle">
        Classify a password by length as Weak, Medium, or Strong.
      </p>

      <div className="activity-layout">
        <div className="form-card">
          <h2>Password Checker</h2>

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <div className="password-length">
            Characters: {password.length}
          </div>

          <div className="button-group">
            <button
              className="primary-button"
              onClick={handleCheckPassword}
            >
              Check Password
            </button>

            <button
              className="secondary-button"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </div>

        <div className="result-card">
          <p className="result-label">
            RESULT PANEL
          </p>

          <h2>Password Status</h2>

          {errorMessage !== "" && (
            <div className="message-box">
              {errorMessage}
            </div>
          )}

          {showResult && (
            <div>
              <h3 className="password-result">
                {strength}
              </h3>

              <p>
                {statusMessage}
              </p>

              <div className="strength-container">
                <div
                  className={
                    strength === "Weak Password" ||
                    strength === "Medium Password" ||
                    strength === "Strong Password"
                      ? "strength-bar active-strength"
                      : "strength-bar"
                  }
                ></div>

                <div
                  className={
                    strength === "Medium Password" ||
                    strength === "Strong Password"
                      ? "strength-bar active-strength"
                      : "strength-bar"
                  }
                ></div>

                <div
                  className={
                    strength === "Strong Password"
                      ? "strength-bar active-strength"
                      : "strength-bar"
                  }
                ></div>
              </div>
            </div>
          )}

          {!showResult && errorMessage === "" && (
            <p className="empty-result">
              Enter a password to check its strength.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default PasswordChecker