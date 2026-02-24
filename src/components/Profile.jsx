import React, { useEffect, useState } from 'react'
import { getUserProfileById } from '../services/UserService'

const Profile = () => {

  const [user, setUser] = useState(null)

  useEffect(() => {
    // normally id comes from login/session
    const userId = sessionStorage.getItem('id');

    getUserProfileById(userId)
      .then(response => {
        setUser(response.data)
      })
      .catch(error => {
        console.error(error)
      })
  }, [])

  if (!user) {
    return <div className="container mt-4">Loading profile...</div>
  }

  return (
    <div className="container mt-4">

      <h3 className="text-center mb-4">User Profile</h3>

      <table className="table table-bordered table-striped">
        <tbody>
          <tr>
            <th style={{ width: '30%' }}>User ID</th>
            <td>{user.id}</td>
          </tr>

          <tr>
            <th>Full Name</th>
            <td>{user.name}</td>
          </tr>

          <tr>
            <th>Username</th>
            <td>{user.username}</td>
          </tr>

          <tr>
            <th>Email</th>
            <td>{user.email}</td>
          </tr>

          <tr>
            <th>VIP Number Plate</th>
            <td>{user.numberPlate}</td>
          </tr>

          <tr>
            <th>Role</th>
            <td>
              <span className="badge bg-primary">{user.role}</span>
            </td>
          </tr>

          <tr>
            <th>Status</th>
            <td>
              <span
                className={`badge ${
                  user.status === 'APPROVED'
                    ? 'bg-success'
                    : 'bg-warning'
                }`}
              >
                {user.status}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Profile
