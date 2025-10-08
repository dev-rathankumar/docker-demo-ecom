import { useState } from "react";

const Home = () => {
  const { user, logout } = useState("");

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#">
            Tech With Rathan
          </a>
          <div className="navbar-nav ms-auto">
            <div className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-white fw-semibold"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {user && user.fullName}
              </a>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <div className="welcome-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="card welcome-card text-center" style={{ backgroundColor: '#bfc7ce' }}>
                <div className="card-body p-5">
                  <div className="mb-4">
                    <img className="display-1 mb-3" src="https://techwithrathan.com/assets/images/tech-with-rathan-blue.svg" alt="" />
                  
                    <h1 className="text-gradient fw-bold mb-3">
                      Welcome to Tech With Rathan Community
                    </h1>
                   
                  </div>

                  <div className="row text-center mb-4">
                    <div className="col-md-4 mb-3">
                      <div className="p-3">
                        <div className="h2 text-primary mb-2">🚀</div>
                        <h5 className="fw-bold">Learn</h5>
                        <p className="text-muted small">
                          Expand your tech skills
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="p-3">
                        <div className="h2 text-success mb-2">💡</div>
                        <h5 className="fw-bold">Build</h5>
                        <p className="text-muted small">
                          Create amazing projects
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="p-3">
                        <div className="h2 text-warning mb-2">🤝</div>
                        <h5 className="fw-bold">Connect</h5>
                        <p className="text-muted small">
                          Network with developers
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="alert alert-info border-0 rounded-3"
                    role="alert"
                  >
                    <strong>Pro Tip:</strong> Check out our latest tutorials and
                    join our community discussions!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
