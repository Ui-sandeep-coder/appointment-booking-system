import { Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import PatientDashboard from '../pages/PatientDashboard'
import DoctorDashboard from '../pages/DoctorDashboard'
import ProtectedRoute from './ProtectedRoute'
import Unauthorized from '../pages/Unauthorized'
import NotFound from '../pages/NotFound'
import PatientProfile from '../pages/PatientProfile'
import AppointmentBooking from '../pages/AppointmentBooking'
// import MedicalRecords from '../components/MedicalRecords'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/patient-dashboard" element={<ProtectedRoute requiredRole="patient"> <PatientDashboard /> </ProtectedRoute>} />
      <Route path="/doctor-dashboard" element={<ProtectedRoute requiredRole="doctor"> <DoctorDashboard /></ProtectedRoute>} />     
      <Route path="/profile" element={<ProtectedRoute requiredRole="patient"> <PatientProfile /> </ProtectedRoute>} />
      <Route path="/appointments" element={<ProtectedRoute requiredRole="patient"> <AppointmentBooking /> </ProtectedRoute>} /> 
      {/* <Route path="/medical-records" element={<ProtectedRoute requiredRole="doctor"> <MedicalRecords /> </ProtectedRoute>} />  */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />

    </Routes>
  )
} 

export default AppRoutes
