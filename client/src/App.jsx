import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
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
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <div>
          <Routes>
            <Route path="/login" element={<Login />} /> {/* Login page route */}
            <Route path="/signup" element={<SignUp />} /> {/* SignUp page route */}
            <Route path="/otp" element={<Otp />} /> {/* Oto page route */}
            <Route path="/" element={<Home />} /> {/* Home page route */}
            <Route path="/dashboard" element={<Dashboard />} /> {/* Dashboard page route */}
            <Route path="/history" element={<History />} /> {/* History page route */}
            <Route path="/events" element={<Events />} /> {/* Events page route */}
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
