import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {

  const navigate = useNavigate()

  return (
    <div className="container-fluid">

      {/* Center Wrapper */}
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>

        <div className="text-center w-100">

          {/* Heading */}
          <h2 className="fw-bold mb-2">
            Welcome to VIP Number Plate Bidding System
          </h2>
          <p className="text-muted mb-4">
            Manage bidding efficiently from one place
          </p>

          {/* Cards */}
          <div className="row justify-content-center">

            <div className="col-md-4">
              <div className="card shadow-sm mb-3">
                <div className="card-body text-center">
                  <h5 className="card-title">Login</h5>
                  <p className="text-muted">
                    Existing users can login here
                  </p>
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => navigate('/api/v1/login')}
                  >
                    Login
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm mb-3">
                <div className="card-body text-center">
                  <h5 className="card-title">Sign Up</h5>
                  <p className="text-muted">
                    New users can create an account
                  </p>
                  <button
                    className="btn btn-success w-100"
                    onClick={() => navigate('/api/v1/register')}
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard
