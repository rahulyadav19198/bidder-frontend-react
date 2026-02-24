import React, { useEffect, useState } from "react";
import { getLiveVipNumbersById, registerForVipNumber } from "../services/BiddingService";
import { toast } from "react-toastify"

function RegisterForNewNumber() {
  const userId = sessionStorage.getItem("id");

  /* ---------------- STATE ---------------- */
  const [vipNumbers, setVipNumbers] = useState([]);
  const [selectedVipNumber, setSelectedVipNumber] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [error, setError] = useState(""); // backend or validation messages
  const [loading, setLoading] = useState(false);
  const [inactiveMessage, setInactiveMessage] = useState(""); // for backend string message

  /* ---------------- FETCH VIP NUMBERS ---------------- */
  useEffect(() => {
    if (!userId) {
      setError("User not logged in");
      return;
    }

    loadVipNumbers();
  }, [userId]);

  const loadVipNumbers = () => {
    getLiveVipNumbersById(userId)
      .then((res) => {
        if (typeof res.data === "string") {
          // user is inactive or backend sends a message
          setInactiveMessage(res.data);
          setVipNumbers([]);
        } else if (Array.isArray(res.data)) {
          setVipNumbers(res.data);
          setInactiveMessage("");
        } else {
          setVipNumbers([]);
          setInactiveMessage("Unexpected response from server");
        }
      })
      .catch((err) => {
        let message = "Failed to load VIP numbers";
        if (err.response) {
          if (typeof err.response.data === "string") message = err.response.data;
          else if (err.response.data?.message) message = err.response.data.message;
          else if (err.response.data?.error) message = err.response.data.error;
        }
        setInactiveMessage(message);
        setVipNumbers([]);
      });
  };

  /* ---------------- VIP CHANGE ---------------- */
  const handleVipChange = (e) => {
    const vipNum = e.target.value;
    setSelectedVipNumber(vipNum);

    const selected = vipNumbers.find((v) => v.vipNumber === vipNum);
    if (selected) {
      setBasePrice(selected.basePrice);
      setError("");
    } else {
      setBasePrice("");
    }
  };

  /* ---------------- SUBMIT ---------------- */
  const handleRegister = (e) => {
    e.preventDefault();

    if (!selectedVipNumber) {
      setError("Please select a VIP number");
      return;
    }

    setLoading(true);
    setError("");

    registerForVipNumber(userId, selectedVipNumber)
      .then(() => {
        toast.success("Successfully registered for VIP number");
        setSelectedVipNumber("");
        setBasePrice("");
        loadVipNumbers();
      })
      .catch((err) => {
        let message = "Registration failed";
        if (err.response) {
          if (typeof err.response.data === "string") message = err.response.data;
          else if (err.response.data?.message) message = err.response.data.message;
          else if (err.response.data?.error) message = err.response.data.error;
        }
        setError(message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container">
      <div className="row justify-content-center" style={{ minHeight: "70vh" }}>
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-4">Register for New VIP Number</h4>

              <form onSubmit={handleRegister}>
                {/* VIP DROPDOWN */}
                <div className="mb-3">
                  <label className="form-label">VIP Number Plate</label>
                  <select
                    className="form-select"
                    value={selectedVipNumber}
                    onChange={handleVipChange}
                    disabled={vipNumbers.length === 0}
                  >
                    <option value="">-- Select VIP Number --</option>
                    {vipNumbers.map((v) => (
                      <option key={v.id} value={v.vipNumber}>
                        VIP-{v.vipNumber}
                      </option>
                    ))}
                  </select>

                  {/* Show backend inactive message or validation errors below dropdown */}
                  {(inactiveMessage || error) && (
                    <div className="text-danger mt-2">
                      {inactiveMessage || error}
                    </div>
                  )}
                </div>

                {/* BASE PRICE */}
                <div className="mb-3">
                  <label className="form-label">Base Price</label>
                  <input
                    type="text"
                    className="form-control"
                    value={basePrice ? `₹ ${basePrice}` : ""}
                    readOnly
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading || vipNumbers.length === 0}
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterForNewNumber;