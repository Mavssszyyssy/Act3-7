function Home({ setActivePage }) {
  return (
    <div className="page-container home-page">
      <div className="home-header">
        <p className="activity-label">
          REACT JS PRACTICAL ACTIVITY
        </p>

        <h1>React Activity Portal</h1>

        <p className="subtitle">
          Five React activities in one cosmic workspace.
        </p>
      </div>

      <div className="home-grid">
        <button
          type="button"
          className="home-card"
          onClick={() => setActivePage("activity1")}
        >
          <div className="home-number">1</div>

          <div className="home-card-content">
            <h3>Login Authentication</h3>
            <p>Username and password authentication.</p>
          </div>
        </button>

        <button
          type="button"
          className="home-card"
          onClick={() => setActivePage("activity2")}
        >
          <div className="home-number">2</div>

          <div className="home-card-content">
            <h3>Student Grade Evaluation</h3>
            <p>Evaluate student scores and remarks.</p>
          </div>
        </button>

        <button
          type="button"
          className="home-card"
          onClick={() => setActivePage("activity3")}
        >
          <div className="home-number">3</div>

          <div className="home-card-content">
            <h3>Password Strength Checker</h3>
            <p>Check password strength using its length.</p>
          </div>
        </button>

        <button
          type="button"
          className="home-card"
          onClick={() => setActivePage("activity4")}
        >
          <div className="home-number">4</div>

          <div className="home-card-content">
            <h3>Electricity Bill Calculator</h3>
            <p>Calculate electricity bills using kWh.</p>
          </div>
        </button>

        <button
          type="button"
          className="home-card"
          onClick={() => setActivePage("activity5")}
        >
          <div className="home-number">5</div>

          <div className="home-card-content">
            <h3>Employee Attendance Checker</h3>
            <p>Evaluate employee attendance time.</p>
          </div>
        </button>
      </div>
    </div>
  )
}

export default Home