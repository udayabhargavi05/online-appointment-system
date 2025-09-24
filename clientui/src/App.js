import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ResponsiveAppBar from './components/ResponsiveAppBar';
import Home from './components/Home';
import DoctorDetails from './components/DoctorDetails';
import DoctorBooking from './components/DoctorBooking'; 
import Login from './components/Login';
import Services from './components/Services';
import Dashboard from './components/Dashboard';
import Logout from './components/Logout';
import Profile from './components/Profile';
import Register from "./components/Register";

function App() {
  return (
    <div className="App">
      <Router>
        <ResponsiveAppBar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/doctordetails" element={<DoctorDetails />} />
         <Route path="/book/:id" element={<DoctorBooking />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
