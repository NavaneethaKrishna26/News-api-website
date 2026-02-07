function Navbar({ setCategory }) {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
      <div className="container-fluid">
        <span className="navbar-brand">
          <span className="badge rounded-pill text-bg-success fs-4">
            K News
          </span>
        </span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <button
              className="nav-link active btn btn-link"
              onClick={() => setCategory("business")}
            >
              Business
            </button>

            <button
              className="nav-link btn btn-link"
              onClick={() => setCategory("entertainment")}
            >
              Entertainment
            </button>

            <button
              className="nav-link btn btn-link"
              onClick={() => setCategory("general")}
            >
              General
            </button>

            <button
              className="nav-link btn btn-link"
              onClick={() => setCategory("health")}
            >
              Health
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
