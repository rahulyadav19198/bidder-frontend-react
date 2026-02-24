import { useState } from "react";
import { scheduleBidding } from "../services/AdminService";
import { toast } from "react-toastify"

function ScheduleBidding() {

  const [vipNumber, setVipNumber] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [bidStartTime, setBidStartTime] = useState("");
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    vipNumber: "",
    basePrice: "",
    startTime: "",
    endTime: "",
    bidStartTime:""
  });

  // ---------------- VALIDATION ----------------
  const validateForm = () => {
    let valid = true;
    const errorCopy = {
      vipNumber: "",
      basePrice: "",
      startTime: "",
      endTime: "",
    bidStartTime:""
    };

    if (!vipNumber.trim()) {
      errorCopy.vipNumber = "VIP Number is required";
      valid = false;
    }

    if (!basePrice) {
      errorCopy.basePrice = "Base price is required";
      valid = false;
    } else if (basePrice <= 0) {
      errorCopy.basePrice = "Base price must be greater than 0";
      valid = false;
    }

    if (!startTime) {
      errorCopy.startTime = "Start time is required";
      valid = false;
    }

    if (!endTime) {
      errorCopy.endTime = "End time is required";
      valid = false;
    } else if (startTime && endTime && endTime <= startTime) {
      errorCopy.endTime = "End time must be after start time";
      valid = false;
    }

    if (!bidStartTime) {
      errorCopy.bidStartTime = "End time is required";
      valid = false;
    } 

    setErrors(errorCopy);
    return valid;
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const scheduleData = {
      vipNumber,
      basePrice,
      startTime,
      endTime,
      bidStartTime

    };

    setLoading(true);

    scheduleBidding(scheduleData)
      .then(() => {
        toast.success("Bidding scheduled successfully");
        setVipNumber("");
        setBasePrice("");
        setStartTime("");
        setEndTime("");
        setBidStartTime("");
        setErrors({
          vipNumber: "",
          basePrice: "",
          startTime: "",
          endTime: "",
          bidStartTime:""
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        let message = "Failed to schedule bidding";

  //if backend sends plain string
  if (typeof err.response?.data === "string") {
    message = err.response.data;
  }
  // if backend sends error object
  else if (err.response?.data?.message) {
    message = err.response.data.message;
  }
  else if (err.response?.data?.error) {
    message = err.response.data.error;
  }

  toast.error(message); // or setApiError(message)
  setLoading(false);
      });
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow">
            <div className="card-body">

              <h4 className="mb-3 text-center">Schedule New Bidding</h4>

              <form onSubmit={handleSubmit}>

                {/* VIP Number */}
                <div className="mb-3">
                  <label className="form-label">VIP Number</label>
                  <input
                    type="text"
                    className={`form-control ${errors.vipNumber ? "is-invalid" : ""}`}
                    placeholder="VIP-0002"
                    value={vipNumber}
                    onChange={(e) => setVipNumber(e.target.value)}
                  />
                  {errors.vipNumber && (
                    <div className="invalid-feedback">
                      {errors.vipNumber}
                    </div>
                  )}
                </div>

                {/* Base Price */}
                <div className="mb-3">
                  <label className="form-label">Base Price</label>
                  <input
                    type="number"
                    className={`form-control ${errors.basePrice ? "is-invalid" : ""}`}
                    placeholder="90000"
                    value={basePrice}
                    onChange={(e) => setBasePrice(e.target.value)}
                  />
                  {errors.basePrice && (
                    <div className="invalid-feedback">
                      {errors.basePrice}
                    </div>
                  )}
                </div>

                {/* Start Time */}
                <div className="mb-3">
                  <label className="form-label">BId Registration Start Time</label>
                  <input
                    type="datetime-local"
                    className={`form-control ${errors.startTime ? "is-invalid" : ""}`}
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                  {errors.startTime && (
                    <div className="invalid-feedback">
                      {errors.startTime}
                    </div>
                  )}
                </div>

                {/* End Time */}
                <div className="mb-3">
                  <label className="form-label">BId Registration End Time</label>
                  <input
                    type="datetime-local"
                    className={`form-control ${errors.endTime ? "is-invalid" : ""}`}
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                  {errors.endTime && (
                    <div className="invalid-feedback">
                      {errors.endTime}
                    </div>
                  )}
                </div>

                  {/* Actual Bid start time Time */}
                <div className="mb-3">
                  <label className="form-label">Live Bid Start Time</label>
                  <input
                    type="datetime-local"
                    className={`form-control ${errors.bidStartTime ? "is-invalid" : ""}`}
                    value={bidStartTime}
                    onChange={(e) => setBidStartTime(e.target.value)}
                  />
                  {errors.bidStartTime && (
                    <div className="invalid-feedback">
                      {errors.bidStartTime}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Scheduling..." : "Schedule Bidding"}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ScheduleBidding;
