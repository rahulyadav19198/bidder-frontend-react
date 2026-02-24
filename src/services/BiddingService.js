import api from "./ApiClient"

// REQUIRED BY Bidding.jsx
export const getAllBiddings = () => {
  return api.get("/bidding/view")
}

// SINGLE SCHEDULE
export const getBiddingById = (id) => {
  return api.get(`/bidding/view/${id}`)
}

export const getBiddingByUserId = (id) => {
  return api.get(`/bidding/view/user/${id}`)
}

// ALL BIDS FOR A SCHEDULE
export const getBidsBySchedule = (id) => {
  return api.get(`/bidding/bids/${id}`)
}

// PLACE BID
export const placeBid = (id, username, amount) => {
  return api.post(`/bidding/bid/${id}`, null, {
    params: { username, amount }
  })
}

export const updateWinner = (id) => {
  return api.post(`/bidding/addWinner/${id}`)
}

export const getLiveVipNumbers = () => {
  return api.get("/bidding/live-vip-numbers")
}

export const getLiveVipNumbersById = (id) => {
  return api.get(`/bidding/live-vip-numbers/${id}`)
}

export const getLiveVipNumbersByIdRegister = (id) => {
  return api.get(`/bidding/live-vip-numbers-register/${id}`)
}

// REGISTER for VIP number
export const registerForVipNumber = (userId, vipNumber) => {
  return api.post(`/bidding/user/register/${userId}`, null, {
    params: { vipNumber }
  })
}