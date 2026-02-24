import React, { useEffect, useState } from "react";
import { getAllBiddings, getBiddingByUserId } from "../services/BiddingService";
import { useNavigate } from "react-router-dom";
import {
  connectWebSocket,
  disconnectWebSocket,
} from "../services/WebSocketService";

function Bidding() {
  const [biddings, setBiddings] = useState([]);
  const navigate = useNavigate();

  const userId = sessionStorage.getItem("id");
  const userRole = sessionStorage.getItem("role");

  const fetchBiddings = () => {
    if (userRole === "ADMIN") {
      getAllBiddings()
        .then(res => setBiddings(res.data))
        .catch(err => console.error(err));
    } else {
      getBiddingByUserId(userId)
        .then(res => setBiddings(res.data))
        .catch(err => console.error(err));
    }
  };

useEffect(() => {
  fetchBiddings();

  connectWebSocket(() => {
    console.log("Schedule update received");
    fetchBiddings();
  });

  return () => disconnectWebSocket();
}, []);

  const handleParticipate = id => {
    navigate(`/user/bidding/homepage/${id}`);
  };

  if (biddings.length === 0) {
    return <div className="container mt-4">No bidding available right now...</div>;
  }

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">🚗 VIP Number Plate Bidding</h3>

      <table className="table table-bordered table-striped text-center align-middle">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>VIP Number</th>
            <th>Base Price</th>
            <th>Bid Registration Start Time</th>
            <th>Bid Registration End Time</th>
            <th>Live Bidding Start Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {biddings.map(bid => (
            <tr key={bid.id}>
              <td>{bid.id}</td>
              <td>{bid.vipNumber}</td>
              <td>₹ {bid.basePrice}</td>
              <td>{new Date(bid.startTime).toLocaleString()}</td>
              <td>{new Date(bid.endTime).toLocaleString()}</td>
              <td>{new Date(bid.bidStartTime).toLocaleString()}</td>

              <td>
                <span
                  className={`badge ${
                    bid.status === "LIVE"
                      ? "bg-success"
                      : bid.status === "UPCOMING"
                      ? "bg-warning text-dark"
                      : bid.status === "CLOSED"
                      ? "bg-danger"
                      : "bg-secondary"
                  }`}
                >
                  {bid.status}
                </span>
              </td>

              <td>
                {bid.status === "LIVE" ? (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => handleParticipate(bid.id)}
                  >
                    Participate
                  </button>
                ) : (
                  <span className="text-muted">Not Available</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Bidding;