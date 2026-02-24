// import axios from "axios";

// const BASE_URL = "http://localhost:8080/admin";

// // 🔐 If you are using JWT, token can be added later
// // const token = localStorage.getItem("token");

// export const getAllUsers = () => {
//   return axios.get(`${BASE_URL}/user/list`);
// };

// export const approveUser = (userId) => {
//   return axios.patch(`${BASE_URL}/user/approve/${userId}`);
// };

// export const rejectUser = (userId) => {
//   return axios.patch(`${BASE_URL}/user/reject/${userId}`);
// };


// export const scheduleBidding = (scheduleData) => {
//   return axios.post(`${BASE_URL}/schedule-bidding`, scheduleData);
// };

// export const deactivateUser = (userId) => {
//   return axios.patch(`${BASE_URL}/user/deactivate/${userId}`);
// };



import api from "./ApiClient"

// GET ALL USERS
export const getAllUsers = () => {
  return api.get("/admin/user/list")
}

// APPROVE USER
export const approveUser = (userId) => {
  return api.patch(`/admin/user/approve/${userId}`)
}

// REJECT USER
export const rejectUser = (userId) => {
  return api.patch(`/admin/user/reject/${userId}`)
}

// DEACTIVATE USER
export const deactivateUser = (userId) => {
  return api.patch(`/admin/user/deactivate/${userId}`)
}

// SCHEDULE BIDDING
export const scheduleBidding = (scheduleData) => {
  return api.post("/admin/schedule-bidding", scheduleData)
}