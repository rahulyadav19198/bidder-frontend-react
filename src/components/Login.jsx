import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUserApi } from '../services/AuthService'

const Login = () => {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [apiError, setApiError] = useState('')

  const navigate = useNavigate()

  const [errors, setErrors] = useState({
    username: '',
    password: ''
  })

  // ---------------- VALIDATION ----------------
  const validateForm = () => {
    let valid = true
    const errorCopy = { username: '', password: '' }

    if (!username.trim()) {
      errorCopy.username = 'Username is required'
      valid = false
    }

    if (!password.trim()) {
      errorCopy.password = 'Password is required'
      valid = false
    }

    setErrors(errorCopy)
    return valid
  }

  // ---------------- LOGIN ----------------
  const handleLogin = (e) => {
    e.preventDefault()
    setApiError('')

    if (!validateForm()) return

    const login = { username, password }

    loginUserApi(login)
      .then((response) => {

        const loggedInUsername = response.data.user.username

        const role = response.data.user.role
        const id = response.data.user.id
        const token = response.data.token

        sessionStorage.setItem('username', loggedInUsername)
        sessionStorage.setItem('id', id)
        sessionStorage.setItem('role', role)

        // STORE TOKEN
        sessionStorage.setItem("token", token)
        

        // ROLE BASED REDIRECT
      if (role === 'ADMIN') {
        navigate('/api/v1/login/admin-dashboard')
      } else {
        navigate('/api/v1/login/user-dashboard')
      }

      })
      .catch(error => {
        console.error(error)

        if (error.response && error.response.status === 401) {
          // backend may send string or { error: "" }
          const message =
            typeof error.response.data === 'string'
              ? error.response.data
              : error.response.data?.error

          setApiError(message || 'Invalid username or password')
        } else {
          setApiError('Server error. Please try again later.')
        }
      })
  }

  return (
    <div className="container">
      <div className="row justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="col-md-4">

          <div className="card shadow">
            <div className="card-body">

              <h3 className="text-center mb-4">Login</h3>

              {/* API ERROR */}
              {apiError && (
                <div className="alert alert-danger text-center">
                  {apiError}
                </div>
              )}

              <form onSubmit={handleLogin}>

                {/* USERNAME */}
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  {errors.username && (
                    <div className="invalid-feedback">
                      {errors.username}
                    </div>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                  <label className="form-label">Password</label>

                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />

                    <span
                      className="input-group-text"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </span>
                  </div>

                  {errors.password && (
                    <div className="invalid-feedback d-block">
                      {errors.password}
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login
