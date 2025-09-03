// type Appointment = {
//   id: string;
//   patient_id: number;
//   doctor_id: string;
//   patientName: string;
//   doctorName: string;
//   date: string;
//   time: string;
//   status: 'Scheduled' | 'Completed' | 'Cancelled';
//   reason?: string;
//   notes?: string;
//   appointment_type?: string;
//   duration?: number;
//   created_at?: string;
// };

// type User = {
//   id: string | number;
//   name?: string;
//   email: string;
//   password: string;
//   role?: string;
// };

// // Get appointments based on user role and ID
// export const getAppointments = async (userId: string, userRole: string) => {
//   try {
//     const response = await fetch("http://localhost:8000/appointments");
//     if (!response.ok) {
//       throw new Error("Failed to fetch appointments");
//     }
    
//     const appointments: Appointment[] = await response.json();
    
//     // Filter appointments based on user role
//     let filteredAppointments: Appointment[] = [];
    
//     if (userRole === "Doctor") {
//       // For doctors: get appointments where they are the assigned doctor
//       filteredAppointments = appointments.filter(
//         (appointment) => appointment.doctor_id === userId
//       );
//     } else if (userRole === "Patient") {
//       // For patients: get appointments where they are the patient
//       filteredAppointments = appointments.filter(
//         (appointment) => appointment.patient_id.toString() === userId
//       );
//     } else if (userRole === "admin") {
//       // For admins: get all appointments
//       filteredAppointments = appointments;
//     }
    
//     return filteredAppointments;
//   } catch (error) {
//     console.error("Error fetching appointments:", error);
//     throw error;
//   }
// };

// // Create a new appointment
// export const createAppointment = async (appointmentData: Omit<Appointment, 'id'>) => {
//   try {
//     const response = await fetch("http://localhost:8000/appointments", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         ...appointmentData,
//         id: Date.now().toString(), // Generate a simple ID
//       }),
//     });
    
//     if (!response.ok) {
//       throw new Error("Failed to create appointment");
//     }
    
//     return await response.json();
//   } catch (error) {
//     console.error("Error creating appointment:", error);
//     throw error;
//   }
// };

// // Update appointment status
// export const updateAppointmentStatus = async (appointmentId: string, status: Appointment['status']) => {
//   try {
//     const response = await fetch(`http://localhost:8000/appointments/${appointmentId}`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ status }),
//     });
    
//     if (!response.ok) {
//       throw new Error("Failed to update appointment");
//     }
    
//     return await response.json();
//   } catch (error) {
//     console.error("Error updating appointment:", error);
//     throw error;
//   }
// };

// // Delete appointment
// export const deleteAppointment = async (appointmentId: string) => {
//   try {
//     const response = await fetch(`http://localhost:8000/appointments/${appointmentId}`, {
//       method: "DELETE",
//     });
    
//     if (!response.ok) {
//       throw new Error("Failed to delete appointment");
//     }
    
//     return true;
//   } catch (error) {
//     console.error("Error deleting appointment:", error);
//     throw error;
//   }
// };

// // Get user info for appointment creation
// export const getUserInfo = async (userId: string, userRole: string) => {
//   try {
//     let endpoint = "";
    
//     if (userRole === "Doctor") {
//       endpoint = "http://localhost:8000/doctors";
//     } else {
//       endpoint = "http://localhost:8000/users";
//     }
    
//     const response = await fetch(endpoint);
//     if (!response.ok) {
//       throw new Error("Failed to fetch user info");
//     }
    
//     const users: User[] = await response.json();
//     const user = users.find((u) => u.id.toString() === userId);
    
//     return user;
//   } catch (error) {
//     console.error("Error fetching user info:", error);
//     throw error;
//   }
// }; 