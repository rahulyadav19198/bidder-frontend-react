import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  registerUserApi,
  checkUsernameApi,
  checkEmailApi
} from '../services/AuthService'
import { getLiveVipNumbers } from '../services/BiddingService'
import { toast } from "react-toastify"

const Register = () => {
  const navigate = useNavigate()

  /* ---------------- STATE ---------------- */
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [vipNumbers, setVipNumbers] = useState([])
  const [selectedVipId, setSelectedVipId] = useState('')
  const [selectedVipNumber, setSelectedVipNumber] = useState('')
  const [basePrice, setBasePrice] = useState('')

  const [errors, setErrors] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    numberPlate: ''
  })

  const [usernameAvailable, setUsernameAvailable] = useState(true)
  const [emailAvailable, setEmailAvailable] = useState(true)

  /* ---------------- FETCH VIP NUMBERS ---------------- */
  useEffect(() => {
    getLiveVipNumbers()
      .then(res => setVipNumbers(res.data))
      .catch(err => console.error(err))
  }, [])

  /* ---------------- DEBOUNCE HELPER ---------------- */
  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(...args), delay);
    };
  }

  /* ---------------- REAL-TIME USERNAME CHECK ---------------- */
  const checkUsername = debounce(async (value) => {
    if (!value) return;
    try {
      const res = await checkUsernameApi(value)
      setUsernameAvailable(res.data)
      setErrors(prev => ({
        ...prev,
        username: res.data ? '' : 'Username already taken'
      }))
    } catch (err) {
      console.error(err)
    }
  }, 500)

  /* ---------------- REAL-TIME EMAIL CHECK ---------------- */
  const checkEmail = debounce(async (value) => {
    if (!value) return;
    try {
      const res = await checkEmailApi(value)
      setEmailAvailable(res.data)
      setErrors(prev => ({
        ...prev,
        email: res.data ? '' : 'Email already registered'
      }))
    } catch (err) {
      console.error(err)
    }
  }, 500)

  /* ---------------- VALIDATION ---------------- */
  const validateForm = () => {
    let valid = true
    const errorCopy = { ...errors }

    if (!username.trim()) {
      errorCopy.username = 'Username is required.'
      valid = false
    } else if (!usernameAvailable) {
      errorCopy.username = 'Username already taken.'
      valid = false
    }

    if (!name.trim()) {
      errorCopy.name = 'Full name is required.'
      valid = false
    }

    if (!email.trim()) {
      errorCopy.email = 'Email is required.'
      valid = false
    } else if (!emailAvailable) {
      errorCopy.email = 'Email already registered.'
      valid = false
    } else {
      // Regex check for valid email format
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        errorCopy.email = 'Enter a valid email address.'
        valid = false
      } else {
        errorCopy.email = ''
      }
    }

    if (!password.trim()) {
      errorCopy.password = 'Password is required.'
      valid = false
    }

    if (!selectedVipId) {
      errorCopy.numberPlate = 'VIP Number Plate is required.'
      valid = false
    }

    setErrors(errorCopy)
    return valid
  }

  /* ---------------- VIP CHANGE ---------------- */
  const handleVipChange = (e) => {
    const vipId = e.target.value
    setSelectedVipId(vipId)

    const selected = vipNumbers.find(v => v.id.toString() === vipId)
    if (selected) {
      setSelectedVipNumber(selected.vipNumber)
      setBasePrice(selected.basePrice)
      setErrors(prev => ({ ...prev, numberPlate: '' }))
    } else {
      setSelectedVipNumber('')
      setBasePrice('')
    }
  }

  /* ---------------- SUBMIT ---------------- */
  const registerUser = (e) => {
    e.preventDefault()
    if (!validateForm()) return

    const user = {
      username,
      name,
      email,
      password,
      numberPlate: selectedVipNumber
    }

    registerUserApi(user)
      .then(() => {
        toast.warn('Registration successful. Waiting for admin approval.')
        sessionStorage.setItem('username', username)
        sessionStorage.setItem('role', "USER")
        navigate('/api/v1/login/user-dashboard')
      })
      .catch(() => toast.error('Registration failed'))
  }

  return (
    <div className="container">
      <div className="row justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-4">User Registration</h3>

              <form onSubmit={registerUser}>

                {/* Username */}
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                    value={username}
                    onChange={e => {
                      setUsername(e.target.value)
                      checkUsername(e.target.value)
                    }}
                  />
                  {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                </div>

                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={email}
                    onChange={e => {
                      setEmail(e.target.value)
                      checkEmail(e.target.value)
                    }}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                    />
                    <span
                      className="input-group-text"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </span>
                  </div>
                  {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                </div>

                {/* VIP DROPDOWN */}
                <div className="mb-3">
                  <label className="form-label">VIP Number Plate</label>
                  <select
                    className={`form-select ${errors.numberPlate ? 'is-invalid' : ''}`}
                    onChange={handleVipChange}
                  >
                    <option value="">-- Select VIP Number --</option>
                    {vipNumbers.map(v => (
                      <option key={v.id} value={v.id}>
                        VIP-{v.vipNumber}
                      </option>
                    ))}
                  </select>
                  {errors.numberPlate && <div className="invalid-feedback">{errors.numberPlate}</div>}
                </div>

                {/* BASE PRICE */}
                <div className="mb-3">
                  <label className="form-label">Base Price</label>
                  <input
                    type="text"
                    className="form-control"
                    value={basePrice ? `₹ ${basePrice}` : ''}
                    readOnly
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Register
                </button>

              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register