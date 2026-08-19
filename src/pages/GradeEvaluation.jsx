import { useState } from 'react'

function GradeEvaluation() {
  const [studentName, setStudentName] = useState("")
  const [score, setScore] = useState("")
  const [remarks, setRemarks] = useState("")
  const [message, setMessage] = useState("")
  const [showResult, setShowResult] = useState(false)

  function handleEvaluate(event) {
    event.preventDefault()

    if (studentName === "" || score === "") {
      setMessage("Please enter student name and score.")
      setShowResult(false)
    }

    else {
      const numericScore = Number(score)

      if (numericScore < 0 || numericScore > 100) {
        setMessage("Invalid score")
        setShowResult(false)
      }

      else if (numericScore >= 90) {
        setRemarks("Excellent")
        setMessage("")
        setShowResult(true)
      }

      else if (numericScore >= 85) {
        setRemarks("Very Good")
        setMessage("")
        setShowResult(true)
      }

      else if (numericScore >= 80) {
        setRemarks("Good")
        setMessage("")
        setShowResult(true)
      }

      else if (numericScore >= 75) {
        setRemarks("Passed")
        setMessage("")
        setShowResult(true)
      }

      else {
        setRemarks("Failed")
        setMessage("")
        setShowResult(true)
      }
    }
  }

  function handleClear() {
    setStudentName("")
    setScore("")
    setRemarks("")
    setMessage("")
    setShowResult(false)
  }

  return (
    <div className="page-container">

      <div className="activity-heading">
        <div className="activity-number">
          2
        </div>

        <div>
          <p className="activity-label">ACTIVITY 2</p>
          <h1>Student Grade Evaluation</h1>
        </div>
      </div>

      <p className="subtitle">
        Evaluate a score into Excellent to Failed, with range validation.
      </p>

      <div className="activity-layout">

        <form
          className="form-card"
          onSubmit={handleEvaluate}
        >

          <h2>Student Information</h2>

          <label>
            Student Name
          </label>

          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={(event) => setStudentName(event.target.value)}
          />

          <label>
            Score
          </label>

          <input
            type="number"
            placeholder="Enter score"
            value={score}
            onChange={(event) => setScore(event.target.value)}
          />

          <div className="button-group">

            <button
              type="submit"
              className="primary-button"
            >
              Evaluate
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={handleClear}
            >
              Clear
            </button>

          </div>

        </form>

        <div className="result-card">

          <p className="result-label">
            RESULT PANEL
          </p>

          <h2>Evaluation Result</h2>

          {message !== "" && (
            <div className="message-box">
              {message}
            </div>
          )}

          {showResult && (
            <div className="result-details">

              <p>
                <strong>Student Name:</strong>
                <span>{studentName}</span>
              </p>

              <p>
                <strong>Score:</strong>
                <span>{score}</span>
              </p>

              <p>
                <strong>Remarks:</strong>
                <span className="result-badge">
                  {remarks}
                </span>
              </p>

            </div>
          )}

          {!showResult && message === "" && (
            <p className="empty-result">
              Enter student information and click Evaluate.
            </p>
          )}

        </div>

      </div>

    </div>
  )
}

export default GradeEvaluation