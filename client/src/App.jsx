import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Screens/Login';
import SignUp from './Screens/SignUp';
import Otp from './Screens/Otp';
import Home from './Screens/Home';
import Dashboard from './Screens/Dashboard';
import History from './Screens/History';
import Events from './Screens/Events';

function App() {

  return (
    <>
      <Router>
        <div>
          <Routes>
            <Route path="/login" element={<Login />} /> 
            <Route path="/signup" element={<SignUp />} />
            <Route path="/otp" element={<Otp />} /> 
            <Route path="/" element={<Home />} /> 
            <Route path="/dashboard" element={<Dashboard />} /> 
            <Route path="/history" element={<History />} /> 
            <Route path="/events" element={<Events />} /> 
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
