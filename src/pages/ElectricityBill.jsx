import { useState } from 'react'

function ElectricityBill() {
  const [customerName, setCustomerName] = useState("")
  const [consumption, setConsumption] = useState("")
  const [rate, setRate] = useState(0)
  const [totalBill, setTotalBill] = useState(0)
  const [usageStatus, setUsageStatus] = useState("")
  const [message, setMessage] = useState("")
  const [showResult, setShowResult] = useState(false)

  function handleCalculate() {
    if (customerName === "" || consumption === "") {
      setMessage("Please enter customer name and consumption.")
      setShowResult(false)
    }

    else {
      const kwh = Number(consumption)
      let currentRate = 0
      let bill = 0
      let status = ""

      if (kwh < 0) {
        setMessage("Please enter a valid consumption.")
        setShowResult(false)
        return
      }

      else if (kwh <= 100) {
        currentRate = 10
      }

      else if (kwh <= 200) {
        currentRate = 12
      }

      else if (kwh <= 300) {
        currentRate = 15
      }

      else {
        currentRate = 18
      }

      bill = kwh * currentRate

      if (bill >= 5000) {
        status = "High Electricity Usage"
      }

      else {
        status = "Normal Electricity Usage"
      }

      setRate(currentRate)
      setTotalBill(bill)
      setUsageStatus(status)
      setMessage("")
      setShowResult(true)
    }
  }

  function handleClear() {
    setCustomerName("")
    setConsumption("")
    setRate(0)
    setTotalBill(0)
    setUsageStatus("")
    setMessage("")
    setShowResult(false)
  }

  return (
    <div className="page-container">

      <div className="activity-heading">

        <div className="activity-number teal-number">
          4
        </div>

        <div>
          <p className="activity-label teal-text">
            ACTIVITY 4
          </p>

          <h1>Electricity Bill Calculator</h1>
        </div>

      </div>

      <p className="subtitle">
        Compute a bill from kWh consumption across tiered rates.
      </p>

      <div className="activity-layout">

        <div className="form-card">

          <h2>Customer Information</h2>

          <label>
            Customer Name
          </label>

          <input
            type="text"
            placeholder="Enter customer name"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
          />

          <label>
            Consumption (kWh)
          </label>

          <input
            type="number"
            placeholder="Enter kWh consumption"
            value={consumption}
            onChange={(event) => setConsumption(event.target.value)}
          />

          <div className="button-group">

            <button
              className="primary-button teal-button"
              onClick={handleCalculate}
            >
              Calculate Bill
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

          <h2>Electricity Bill</h2>

          {message !== "" && (
            <div className="message-box">
              {message}
            </div>
          )}

          {showResult && (
            <div className="result-details">

              <p>
                <strong>Customer Name:</strong>
                <span>{customerName}</span>
              </p>

              <p>
                <strong>Consumption:</strong>
                <span>{consumption} kWh</span>
              </p>

              <p>
                <strong>Rate Applied:</strong>
                <span>₱{rate} per kWh</span>
              </p>

              <p>
                <strong>Total Bill:</strong>
                <span>
                  ₱{totalBill.toFixed(2)}
                </span>
              </p>

              <p>
                <strong>Usage Status:</strong>
              </p>

              <div className="usage-status">
                {usageStatus}
              </div>

            </div>
          )}

          {!showResult && message === "" && (
            <p className="empty-result">
              Enter customer information to calculate the bill.
            </p>
          )}

        </div>

      </div>

    </div>
  )
}

export default ElectricityBill