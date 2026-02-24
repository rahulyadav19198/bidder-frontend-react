// import axios from "axios";

// const REGISTER_USER_URL = 'http://localhost:8080/auth/register';
// const LOGIN_USER_URL = 'http://localhost:8081/auth/login';
// const CHECK_USERNAME_URL = "http://localhost:8080/auth/check-username";
// const CHECK_EMAIL_URL = "http://localhost:8080/auth/check-email";


// export const registerUserApi = (user) => {
//     return axios.post(REGISTER_USER_URL, user);
// };


// export const loginUserApi = (user) => {
//     return axios.post(LOGIN_USER_URL, user);
// };

// // Real-time availability checks
// export const checkUsernameApi = (username) => {
//     return axios.get(`${CHECK_USERNAME_URL}?username=${username}`);
// };

// export const checkEmailApi = (email) => {
//     return axios.get(`${CHECK_EMAIL_URL}?email=${email}`);
// };




import axios from "axios"

// 🔐 Separate client for AUTH service (no token interceptor)
const authApi = axios.create({
  baseURL: "http://localhost:8081"
})

// 🔐 User service auth endpoints (if needed)
const userAuthApi = axios.create({
  baseURL: "http://localhost:8080"
})

// REGISTER (User service)
export const registerUserApi = (user) => {
  return userAuthApi.post("/auth/register", user)
}

// LOGIN (JWT service)
export const loginUserApi = (user) => {
  return authApi.post("/auth/login", user)
}

// CHECK USERNAME
export const checkUsernameApi = (username) => {
  return userAuthApi.get(`/auth/check-username`, {
    params: { username }
  })
}

// CHECK EMAIL
export const checkEmailApi = (email) => {
  return userAuthApi.get(`/auth/check-email`, {
    params: { email }
  })
}