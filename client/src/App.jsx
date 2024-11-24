import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Screens/Login';
import SignUp from './Screens/SignUp';
import Otp from './Screens/Otp';
import Home from './Screens/Home';
import Dashboard from './Screens/Dashboard';
import History from './Screens/History';
import Events from './Screens/Events';
import ForgotPassword from './components/ForgotPassword';
import ScrollToTop from './components/ScrollToTop';
import Hackathondetails from './Screens/Hackathondetails';
import Jointeam from './Screens/Jointeam';
import Createteam from './Screens/Createteam';
import Teamup from './Screens/Teamup';
import HackPop from './components/HackPop';
import ResetPassword from './components/ResetPassword';

function App() {

  return (
    <>
      <Router>
        <ScrollToTop/>
        <div>
          <Routes>
            <Route path="/login" element={<Login />} /> 
            <Route path="/signup" element={<SignUp />} />
            <Route path="/otp" element={<Otp />} /> 
            <Route path="/" element={<Home />} /> 
            <Route path="/dashboard" element={<Dashboard />} /> 
            <Route path="/history" element={<History />} /> 
            <Route path="/events" element={<Events />} /> 
            <Route path="/hackathondetails/:teamLeaderId" element={<Hackathondetails />} />
            <Route path="/jointeam" element={<Jointeam />} />
            <Route path="/teamup" element={<Teamup />} />
            <Route path="/createteam" element={<Createteam />} />
            <Route path="/hackpop" element={<HackPop />} />  
            <Route path="/forgot-password" element={<ForgotPassword />} /> 
            <Route path="/reset-password/:token" element={<ResetPassword />} /> 
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
