import { useState } from 'react'

function AttendanceChecker() {
  const [employeeName, setEmployeeName] = useState("")
  const [timeIn, setTimeIn] = useState("")
  const [attendanceStatus, setAttendanceStatus] = useState("")
  const [followUpMessage, setFollowUpMessage] = useState("")
  const [displayTime, setDisplayTime] = useState("")
  const [message, setMessage] = useState("")
  const [showResult, setShowResult] = useState(false)

  function handleCheckAttendance() {
    if (employeeName === "" || timeIn === "") {
      setMessage("Please enter employee name and time in.")
      setShowResult(false)
    } else {
      const numericTime = Number(timeIn)

      if (numericTime < 0 || numericTime > 24) {
        setMessage("Please enter a valid time.")
        setShowResult(false)
      } else {
        const hour = Math.floor(numericTime)
        const decimal = numericTime - hour
        const minutes = Math.round(decimal * 60)

        let formattedMinutes = minutes

        if (formattedMinutes < 10) {
          formattedMinutes = "0" + formattedMinutes
        }

        setDisplayTime(hour + ":" + formattedMinutes + " AM")

        if (numericTime <= 8) {
          setAttendanceStatus("On Time")
          setFollowUpMessage("Good job!")
        } else if (numericTime <= 9) {
          setAttendanceStatus("Late")
          setFollowUpMessage("Please be on time tomorrow.")
        } else {
          setAttendanceStatus("Very Late")
          setFollowUpMessage("Report to your supervisor.")
        }

        setMessage("")
        setShowResult(true)
      }
    }
  }

  function handleReset() {
    setEmployeeName("")
    setTimeIn("")
    setAttendanceStatus("")
    setFollowUpMessage("")
    setDisplayTime("")
    setMessage("")
    setShowResult(false)
  }

  return (
    <div className="page-container">
      <div className="activity-heading">
        <div className="activity-number">
          5
        </div>

        <div>
          <p className="activity-label">
            ACTIVITY 5
          </p>

          <h1>Employee Attendance Checker</h1>
        </div>
      </div>

      <p className="subtitle">
        Classify a decimal time-in value as On Time, Late, or Very Late.
      </p>

      <div className="activity-layout">
        <div className="form-card">
          <h2>Employee Information</h2>

          <label>Employee Name</label>

          <input
            type="text"
            placeholder="Enter employee name"
            value={employeeName}
            onChange={(event) => setEmployeeName(event.target.value)}
          />

          <label>Time In</label>

          <input
            type="number"
            step="0.1"
            placeholder="Example: 8.5"
            value={timeIn}
            onChange={(event) => setTimeIn(event.target.value)}
          />

          <p className="input-help">
            Example: 8.5 = 8:30 AM
          </p>

          <div className="button-group">
            <button
              className="primary-button"
              onClick={handleCheckAttendance}
            >
              Check Attendance
            </button>

            <button
              className="secondary-button"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="result-card">
          <p className="result-label">
            RESULT PANEL
          </p>

          <h2>Attendance Result</h2>

          {message !== "" && (
            <div className="message-box">
              {message}
            </div>
          )}

          {showResult && (
            <div className="result-details">
              <p>
                <strong>Employee Name:</strong>
                <span>{employeeName}</span>
              </p>

              <p>
                <strong>Time In:</strong>
                <span>{displayTime}</span>
              </p>

              <p>
                <strong>Attendance Status:</strong>

                <span className="result-badge">
                  {attendanceStatus}
                </span>
              </p>

              <div className="attendance-message">
                {followUpMessage}
              </div>
            </div>
          )}

          {!showResult && message === "" && (
            <p className="empty-result">
              Enter employee information and check attendance.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AttendanceChecker