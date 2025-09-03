import { useState, useEffect } from "react";
import { getAppointments, updateAppointmentStatus, deleteAppointment } from "../api/Appointments";
import { toast } from "react-toastify";

type Appointment = {
  id: string;
  patient_id: number;
  doctor_id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  reason?: string;
  notes?: string;
  appointment_type?: string;
  duration?: number;
  created_at?: string;
};

interface AppointmentListProps {
  userId: string;
  userRole: string;
}

const AppointmentList = ({ userId, userRole }: AppointmentListProps) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, [userId, userRole]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getAppointments(userId, userRole);
      setAppointments(data);
    } catch (error) {
      toast.error("Failed to fetch appointments");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId: string, newStatus: Appointment['status']) => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
      toast.success("Appointment status updated successfully");
      fetchAppointments(); // Refresh the list
    } catch (error) {
      toast.error("Failed to update appointment status"); 
      console.error(error);
    }
  };

  const handleDelete = async (appointmentId: string) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await deleteAppointment(appointmentId);
        toast.success("Appointment deleted successfully");
        fetchAppointments(); // Refresh the list
      } catch (error) {
        toast.error("Failed to delete appointment");
        console.error(error);
      }
    }
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-4">Loading appointments...</div>;
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No appointments found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">
        {userRole === 'Doctor' ? 'My Patient Appointments' : 
         userRole === 'Patient' ? 'My Appointments' : 
         'All Appointments'}
      </h2>
      
      <div className="grid gap-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="bg-white p-4 rounded-lg shadow border">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="font-medium">
                    {userRole === 'Doctor' ? appointment.patientName : appointment.doctorName}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Date:</strong> {new Date(appointment.date).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {appointment.time}</p>
                  {appointment.reason && (
                    <p><strong>Reason:</strong> {appointment.reason}</p>
                  )}
                  {appointment.appointment_type && (
                    <p><strong>Type:</strong> {appointment.appointment_type}</p>
                  )}
                  {appointment.duration && (
                    <p><strong>Duration:</strong> {appointment.duration} minutes</p>
                  )}
                  {userRole === 'admin' && (
                    <>
                      <p><strong>Patient:</strong> {appointment.patientName}</p>
                      <p><strong>Doctor:</strong> {appointment.doctorName}</p>
                    </>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2">
                {appointment.status === 'Scheduled' && (
                  <>
                    <button
                      onClick={() => handleStatusUpdate(appointment.id, 'Completed')}
                      className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(appointment.id, 'Cancelled')}
                      className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                    >
                      Cancel
                    </button>
                  </>
                )}
                
                {(userRole === 'admin' || userRole === 'Patient') && (
                  <button
                    onClick={() => handleDelete(appointment.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppointmentList; 