import { Link } from 'react-router-dom'

function UserDashboard() {
  return (
    <div className="container py-4">
      {/* Page Title */}
      <div className="mb-4">
        <h3 className="fw-semibold">Dashboard</h3>
        <p className="text-muted mb-0">
          Manage your account and participate in number plate bidding
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="row g-4">
        <div className="col-md-4">
          <Link
            to="/profile"
            className="text-decoration-none text-dark"
          >
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-person-circle fs-1 text-primary"></i>
                <h5 className="card-title mt-3">View Profile</h5>
                <p className="card-text text-muted">
                  Check your personal details
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4">
          <Link
            to="/edit-profile"
            className="text-decoration-none text-dark"
          >
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-pencil-square fs-1 text-success"></i>
                <h5 className="card-title mt-3">Edit Profile</h5>
                <p className="card-text text-muted">
                  Update your account information
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4">
          <Link
            to="/bidding"
            className="text-decoration-none text-dark"
          >
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-currency-rupee fs-1 text-warning"></i>
                <h5 className="card-title mt-3">View Bidding</h5>
                <p className="card-text text-muted">
                  Track and place bids
                </p>
              </div>
            </div>
          </Link>
        </div>


         <div className="col-md-4">
          <Link
            to="/bidding/register"
            className="text-decoration-none text-dark"
          >
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="bi bi-currency-rupee fs-1 text-warning"></i>
                <h5 className="card-title mt-3">Register For New Bidding</h5>
                <p className="card-text text-muted">
                  Register for New VIP Number Bidding
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
