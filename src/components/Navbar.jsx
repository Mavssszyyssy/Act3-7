import logo from '../assets/logo.png'

function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img
          src={logo}
          alt="Logo"
          className="navbar-logo"
        />

        <span>React Activity Portal</span>
      </div>

      <div className="nav-links">
        <button
          className={activePage === "home" ? "active-nav" : ""}
          onClick={() => setActivePage("home")}
        >
          Home
        </button>

        <button
          className={activePage === "activity1" ? "active-nav" : ""}
          onClick={() => setActivePage("activity1")}
        >
          Activity 1
        </button>

        <button
          className={activePage === "activity2" ? "active-nav" : ""}
          onClick={() => setActivePage("activity2")}
        >
          Activity 2
        </button>

        <button
          className={activePage === "activity3" ? "active-nav" : ""}
          onClick={() => setActivePage("activity3")}
        >
          Activity 3
        </button>

        <button
          className={activePage === "activity4" ? "active-nav" : ""}
          onClick={() => setActivePage("activity4")}
        >
          Activity 4
        </button>

        <button
          className={activePage === "activity5" ? "active-nav" : ""}
          onClick={() => setActivePage("activity5")}
        >
          Activity 5
        </button>
      </div>
    </nav>
  )
}

export default Navbar