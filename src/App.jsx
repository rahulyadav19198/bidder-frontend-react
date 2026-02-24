import { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import Dashboard from './components/Dashboard'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import Login from './components/Login'
import Register from './components/Register'
import UserDashboard from './components/UserDashboard'
import Profile from './components/Profile'
import EditProfile from './components/EditProfile'
import Bidding from './components/Bidding'
import AdminDashboard from './components/AdminDashboard'
import AdminViewAllUsers from './components/AdminViewAllUsers'
import ScheduleBidding from './components/ScheduleBidding'
import LiveBidding from './components/LiveBidding'
import RegisterForNewNumber from './components/RegisterForNewNumber'
import useSessionManager from "./hooks/useSessionManager"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

function App() {

  //useSessionManager()   // session management enabled globally

  return (
    <>
      <BrowserRouter>
        <HeaderComponent /> 
        <div className="content">  
          <Routes>
            <Route path="/" element={<Dashboard/>} />
            <Route path='/api/v1/login' element={<Login />} />
            <Route path='/api/v1/register' element={<Register/>} />
            <Route path='/api/v1/login/user-dashboard' element={<UserDashboard/>} />
            <Route path='/api/v1/login/admin-dashboard' element={<AdminDashboard/>} />
            <Route path='/admin/view/all-users' element={<AdminViewAllUsers/>} />
            <Route path='admin/biddings' element={<ScheduleBidding/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/edit-profile' element={<EditProfile/>} />   
            <Route path='/bidding' element={<Bidding/>} /> 
            <Route path='/user/bidding/homepage/:id' element={<LiveBidding/>} />
            <Route path='/bidding/register' element={<RegisterForNewNumber/>} /> 
            
          </Routes>
        </div>

        <FooterComponent />
      </BrowserRouter>
      {/* Toast container */}
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  )
}

export default App
