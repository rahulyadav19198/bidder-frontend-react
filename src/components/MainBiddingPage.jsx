import React, { useEffect, useState } from "react";
import { getAllBiddings } from "../services/BiddingService";
import { useNavigate } from "react-router-dom";

function Bidding() {

  const [biddings, setBiddings] = useState([]);
  const navigate = useNavigate();

  // -------- FETCH BIDDINGS --------
  const fetchBiddings = () => {
    getAllBiddings()
      .then(response => {

        const liveBiddings = response.data.filter(
        bidding => bidding.status === "LIVE"
      );
      setBiddings(liveBiddings);
      })
      .catch(error => {
        console.error("Error fetching bidding data", error);
      });
  };

  // -------- AUTO REFRESH (10 sec) --------
  useEffect(() => {
    fetchBiddings();
    const interval = setInterval(fetchBiddings, 10000);
    return () => clearInterval(interval);
  }, []);

  if (biddings.length === 0) {
    return <div className="container mt-4">Loading bidding details...</div>;
  }

  return (
    <div className="container mt-4">

      <h3 className="text-center mb-4">🚗 VIP Number Plate Bidding</h3>

      <table className="table table-bordered table-striped text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>VIP Number</th>
            <th>Base Price</th>
            <th>Start Time</th>
            <th>End Time</th>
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

              {/* STATUS */}
              <td>
                <span
                  className={`badge ${
                    bid.status === "LIVE"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {bid.status}
                </span>
              </td>

              {/* ACTION */}
              <td>
                {bid.status === "LIVE" ? (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => navigate(`/bidding/${bid.id}`)}
                  >
                    Participate
                  </button>
                ) : (
                  <span className="text-muted">Closed</span>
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
