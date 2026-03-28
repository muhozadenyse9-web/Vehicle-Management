import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VehicleDetails from './pages/VehicleDetails';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/vehicle/new" element={<ProtectedRoute><VehicleForm /></ProtectedRoute>} />
        <Route path="/vehicle/new" element={<ProtectedRoute><AddVehicle /></ProtectedRoute>} />
        <Route path="/vehicle/:id" element={<ProtectedRoute><VehicleDetails /></ProtectedRoute>} />
        <Route path="/vehicle/edit/:id" element={<ProtectedRoute><EditVehicle /></ProtectedRoute>} />
        
      </Routes>
    </Router>
  );
}

export default App;