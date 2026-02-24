import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BsHouseDoorFill } from 'react-icons/bs'

const HeaderComponent = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const username = sessionStorage.getItem('username')
  const role = sessionStorage.getItem('role')

  // In home page !! login and register page hide Home Icon, Welcome and Logout icon.
  const hideUserInfo =
    location.pathname === '/api/v1/login' ||
    location.pathname === '/api/v1/register' ||
    location.pathname === '/'

  const logout = () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?')
    if (confirmLogout) {
      sessionStorage.clear()
      navigate('/')
    }
  }

  //manage home page icon basis of user role
  const goHome = () => {

    if(role == "ADMIN")
    {
      navigate('/api/v1/login/admin-dashboard')
    }
    else{
      navigate('/api/v1/login/user-dashboard')
    }
    
  }

  return (
    <header
      className="d-flex justify-content-between align-items-center px-4"
      style={{
        backgroundColor: '#0d6efd',
        color: 'white',
        height: '60px'
      }}
    >
      {/* LEFT SECTION (layout only) */}
      <div className="d-flex align-items-center gap-2">
        <span className="fw-bold fs-5">
          VIP Number Plate Bidding System
        </span>

        {/* ICON condition remains separate */}
        {!hideUserInfo && (
          <div
            style={{ cursor: 'pointer' }}
            onClick={goHome}
          >
            <BsHouseDoorFill size={20} />
          </div>
        )}
      </div>

      {/* RIGHT SECTION */}
      {!hideUserInfo && (
        <div className="d-flex align-items-center gap-3">
          <span className="fw-semibold">
            Welcome, {username}
          </span>
          <button className="btn btn-sm btn-light" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </header>
  )
}

export default HeaderComponent