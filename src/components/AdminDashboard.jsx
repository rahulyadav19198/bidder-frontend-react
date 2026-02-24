import { Link } from 'react-router-dom'

function AdminDashboard() {
  return (
    <div className="container py-5">

      {/* Page Title */}
      <h2 className="fw-semibold mb-1">Admin Dashboard</h2>
      <p className="text-muted mb-4">
        Manage users, bids, and system settings
      </p>

      {/* Dashboard Cards */}
      <div className="row g-4 justify-content-center">

        {/* VIEW PROFILE */}
        <div className="col-md-4">
          <Link to="/profile" className="text-decoration-none text-dark">
            <div className="card shadow-sm text-center h-100">
              <div className="card-body py-4">
                <i className="bi bi-person fs-1 text-primary"></i>
                <h5 className="mt-3">View Profile</h5>
                <p className="text-muted mb-0">Check your personal details</p>
              </div>
            </div>
          </Link>
        </div>

        {/* EDIT PROFILE */}
        <div className="col-md-4">
          <Link to="/edit-profile" className="text-decoration-none text-dark">
            <div className="card shadow-sm text-center h-100">
              <div className="card-body py-4">
                <i className="bi bi-pencil-square fs-1 text-success"></i>
                <h5 className="mt-3">Edit Profile</h5>
                <p className="text-muted mb-0">Update account information</p>
              </div>
            </div>
          </Link>
        </div>

        {/* VIEW ALL USERS */}
        <div className="col-md-4">
          <Link to="/admin/view/all-users" className="text-decoration-none text-dark">
            <div className="card shadow-sm text-center h-100">
              <div className="card-body py-4">
                <i className="bi bi-people fs-1 text-warning"></i>
                <h5 className="mt-3">View All Users</h5>
                <p className="text-muted mb-0">Approve or reject users</p>
              </div>
            </div>
          </Link>
        </div>

        {/* VIEW SCHEDULED BIDDINGS */}
        <div className="col-md-4">
          <Link to="/admin/biddings" className="text-decoration-none text-dark">
            <div className="card shadow-sm text-center h-100">
              <div className="card-body py-4">
                <i className="bi bi-calendar-event fs-1 text-info"></i>
                <h5 className="mt-3">Scheduled Biddings</h5>
                <p className="text-muted mb-0">View all scheduled bids</p>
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

      </div>
    </div>
  )
}

export default AdminDashboard
