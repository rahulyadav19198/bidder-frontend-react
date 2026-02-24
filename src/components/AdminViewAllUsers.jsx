import { useEffect, useState } from "react";
import {
  getAllUsers,
  approveUser,
  rejectUser,
  deactivateUser // new API call
} from "../services/AdminService";
import { toast } from "react-toastify"

function AdminViewAllUsers() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    getAllUsers()
      .then((res) => {
        setUsers(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setUsers([]);
        setLoading(false);
      });
  };

  const handleApprove = (id) => {
    approveUser(id)
      .then(() => fetchUsers())
      .catch(err => console.error(err));
  };

  const handleReject = (id) => {
    rejectUser(id)
      .then(() => fetchUsers())
      .catch(err => console.error(err));
  };

  const handleDeactivate = (id, role) => {
    if (role === "ADMIN") {
      toast.warn("Cannot deactivate an admin user.");
      return;
    }

    if (window.confirm("Are you sure you want to deactivate this user?")) {
      deactivateUser(id)
        .then(() => fetchUsers())
        .catch(err => console.error(err));
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "APPROVED":
        return "bg-success";
      case "REJECTED":
        return "bg-danger";
      case "INACTIVE":
        return "bg-secondary";
      default:
        return "bg-warning";
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Loading users...</p>;
  }

  return (
    <div className="container py-4">
      <h3 className="fw-semibold mb-3">All Users</h3>

      {users.length === 0 ? (
        <div className="alert alert-info text-center">No users found</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Number Plate</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ width: "260px" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.numberPlate || "-"}</td>
                  <td>
                    <span className="badge bg-secondary">{user.role}</span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusClass(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    {user.role !== "ADMIN" ? (
                      <>
                        {/* Approve button for PENDING or INACTIVE users */}
                        {(user.status === "PENDING" || user.status === "INACTIVE") && (
                          <button
                            className="btn btn-sm btn-success me-2"
                            onClick={() => handleApprove(user.id)}
                          >
                            Approve
                          </button>
                        )}

                        {/* Reject only for PENDING users */}
                        {user.status === "PENDING" && (
                          <button
                            className="btn btn-sm btn-danger me-2"
                            onClick={() => handleReject(user.id)}
                          >
                            Reject
                          </button>
                        )}

                        {/* Deactivate for APPROVED or REJECTED users */}
                        {(user.status === "APPROVED" || user.status === "REJECTED") && (
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => handleDeactivate(user.id, user.role)}
                          >
                            Deactivate
                          </button>
                        )}

                        {/* Show text if no other action */}
                        {user.status === "APPROVED" && <span className="text-muted ms-2">No Action</span>}
                      </>
                    ) : (
                      <span className="text-muted">No Action</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}

export default AdminViewAllUsers;