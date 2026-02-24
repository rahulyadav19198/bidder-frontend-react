import React, { useEffect, useState } from 'react'
import { getUserProfileById, updateUserProfile } from '../services/UserService'
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify"

const EditProfile = () => {

  const navigate = useNavigate()

  const [id, setId] = useState(null)
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    // normally comes from login / token
    const userId = sessionStorage.getItem('id');

    getUserProfileById(userId)
      .then(response => {
        const user = response.data
        setId(user.id)
        setName(user.name)
        setUsername(user.username)
        setEmail(user.email)
      })
      .catch(error => {
        console.error(error)
      })
  }, [])

  const updateProfile = (e) => {
    e.preventDefault()

    const updatedUser = {
      name,
      username,
      email
    }

    updateUserProfile(id, updatedUser)
      .then(() => {
        toast.success('Profile updated successfully')
        navigate('/profile')
      })
      .catch(error => {
        console.error(error)
      })
  }

  return (
    <div className="container mt-4">

      <h3 className="text-center mb-4">Edit Profile</h3>

      <div className="card shadow-sm">
        <div className="card-body">

          <form onSubmit={updateProfile}>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-primary">
                Update Profile
              </button>

              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => navigate('/profile')}
              >
                Cancel
              </button>
            </div>

          </form>

        </div>
      </div>
    </div>
  )
}

export default EditProfile
