import React, { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import {
  getBiddingById,
  getBidsBySchedule,
  placeBid
} from "../services/BiddingService";

import {
  connectSocket,
  disconnectSocket,
  subscribeTopic
} from "../services/socket";

function LiveBidding() {
  const { id } = useParams();

  const [schedule, setSchedule] = useState(null);
  const [bids, setBids] = useState([]);
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);

  const username = sessionStorage.getItem("username");

  //  LOAD DATA  
  const loadSchedule = () => {
    getBiddingById(id).then(res => setSchedule(res.data));
  };

  const loadBids = () => {
    getBidsBySchedule(id).then(res => setBids(res.data));
  };

  useEffect(() => {
    loadSchedule();
    loadBids();
  }, [id]);

  // SOCKET 
  useEffect(() => {
    connectSocket(() => {

      subscribeTopic(`/topic/auction/${id}`, dto => {
        setBids(dto.bids || []);
      });

      subscribeTopic(`/topic/schedule/${id}`, updated => {
        setSchedule(updated);
      });

      subscribeTopic(`/topic/winner/${id}`, finalSchedule => {
        setSchedule(finalSchedule);
      });

    });

    return () => disconnectSocket();
  }, [id]);

  //STATUS HELPERS 
  const isLive = schedule?.status?.toUpperCase() === "LIVE";
  const isClosed = schedule?.status?.toUpperCase() === "CLOSED";

  // HIGHEST BID 
  const highestBid = useMemo(() => {
    if (!bids || bids.length === 0) return null;
    return bids.reduce((max, b) =>
      b.bidAmount > max.bidAmount ? b : max
    );
  }, [bids]);

  const currentHighest =
    highestBid?.bidAmount ?? schedule?.basePrice ?? 0;

  const isHighestBidder =
    highestBid?.user?.username === username;

  //TIMER 
  useEffect(() => {
    if (!schedule) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const start = new Date(schedule.bidStartTime).getTime();
      const end = new Date(schedule.bidEndTime).getTime();

      if (now < start) {
        setTimeLeft(Math.floor((start - now) / 1000));
      } else if (now < end) {
        setTimeLeft(Math.floor((end - now) / 1000));
      } else {
        setTimeLeft(0);
        loadSchedule(); // refresh after end
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [schedule]);

  //BID ACTIONS
  const increaseBy1000 = () => {
    setAmount(currentHighest + 1000);
  };

  const submitBid = () => {
    setMsg("");

    if (!isLive) {
      setMsg("Bidding is not live");
      return;
    }

    if (isHighestBidder) {
      setMsg("You already have the highest bid");
      return;
    }

    if (!amount || Number(amount) <= currentHighest) {
      setMsg(`Bid must be greater than ₹ ${currentHighest}`);
      return;
    }

    placeBid(id, username, amount)
      .then(() => setAmount(""))
      .catch(err => setMsg(err.response?.data || "Bid failed"));
  };

  if (!schedule) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="container mt-4">
      <h3 className="text-center">🚗 Live VIP Number Bidding</h3>

      <div className="card p-3">
        <p><b>VIP:</b> {schedule.vipNumber}</p>
        <p><b>Status:</b> {schedule.status}</p>
        <p><b>Base Price:</b> ₹ {schedule.basePrice}</p>

        <h4 className="text-success">
          Highest Bid: ₹ {currentHighest}
        </h4>

        <p>
          Highest Bidder:
          <b> {highestBid?.user?.username || "No bids yet"}</b>
        </p>

        {isLive && (
          <div className="alert alert-warning">
            ⏱ Time Left: {timeLeft} sec
          </div>
        )}
      </div>

      {isLive && (
        <div className="card p-3 mt-3">
          <h5>Place Bid</h5>

          <input
            type="number"
            className="form-control mb-2"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />

          <button
            className="btn btn-secondary mb-2 w-100"
            onClick={increaseBy1000}
          >
            + ₹1000
          </button>

          {msg && <p className="text-danger">{msg}</p>}

          <button
            className="btn btn-primary w-100"
            onClick={submitBid}
          >
            Place Bid
          </button>
        </div>
      )}

      {isClosed && (
        <div className="alert alert-success mt-3">
          🏆 Winner:{" "}
          <b>
            {schedule.winner?.username ||
              highestBid?.user?.username ||
              "No bids"}
          </b>
          <br />
          Final Price: ₹ <b>{currentHighest}</b>
        </div>
      )}

      <div className="card p-3 mt-3">
        <h5>Bid History</h5>
        <table className="table table-bordered text-center">
          <thead className="table-dark">
            <tr>
              <th>User</th>
              <th>Amount</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {bids.map(b => (
              <tr key={b.id}>
                <td>{b.user.username}</td>
                <td>₹ {b.bidAmount}</td>
                <td>{new Date(b.bidTime).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LiveBidding;