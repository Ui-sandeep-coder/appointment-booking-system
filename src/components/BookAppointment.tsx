// import { useEffect, useState } from "react";
// // import { createAppointment } from "../api/Appointments";
// import { toast } from "react-toastify";

// type Doctor = {
//   id: string;
//   name: string;
//   specialty?: string;
// };

// interface BookAppointmentProps {
//   patientId: string | number;
// }

// const BookAppointment = ({ patientId }: BookAppointmentProps) => {
//   const [doctors, setDoctors] = useState<Doctor[]>([]);
//   const [formData, setFormData] = useState({
//     doctor_id: "",
//     date: "",
//     time: "",
//     reason: "",
//     appointment_type: "Consultation",
//   });

//   useEffect(() => {
//     fetchDoctors();
//   }, []);

//   const fetchDoctors = async () => {
//     try {
//       const res = await fetch("http://localhost:8000/doctors");
//       if (!res.ok) throw new Error("Failed to fetch doctors");
//       const data = await res.json();
//       setDoctors(data);
//     } catch (error) {
//       toast.error("Unable to load doctors");
//       console.error(error);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.doctor_id || !formData.date || !formData.time) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     try {
//       await createAppointment({
//         patient_id: Number(patientId),
//         doctor_id: formData.doctor_id,
//         patientName: "", // Backend should populate this
//         doctorName: "",  // Backend should populate this
//         date: formData.date,
//         time: formData.time,
//         status: "Scheduled",
//         reason: formData.reason,
//         appointment_type: formData.appointment_type,
//       });
//       toast.success("Appointment booked successfully");
//       setFormData({
//         doctor_id: "",
//         date: "",
//         time: "",
//         reason: "",
//         appointment_type: "Consultation",
//       });
//     } catch (error) {
//       toast.error("Failed to book appointment");
//       console.error(error);
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow border">
//       <h2 className="text-xl font-semibold mb-4">Book New Appointment</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">

//         {/* Doctor Select */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Select Doctor *</label>
//           <select
//             name="doctor_id"
//             value={formData.doctor_id}
//             onChange={handleChange}
//             className="w-full border border-gray-300 rounded px-3 py-2"
//             required
//           >
//             <option value="">-- Choose Doctor --</option>
//             {doctors.map(doc => (
//               <option key={doc.id} value={doc.id}>
//                 {doc.name} {doc.specialty && `(${doc.specialty})`}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Date & Time */}
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-medium mb-1">Date *</label>
//             <input
//               type="date"
//               name="date"
//               value={formData.date}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded px-3 py-2"
//               min={new Date().toISOString().split("T")[0]}
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">Time *</label>
//             <input
//               type="time"
//               name="time"
//               value={formData.time}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded px-3 py-2"
//               required
//             />
//           </div>
//         </div>

//         {/* Appointment Type */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Type</label>
//           <select
//             name="appointment_type"
//             value={formData.appointment_type}
//             onChange={handleChange}
//             className="w-full border border-gray-300 rounded px-3 py-2"
//           >
//             <option value="Consultation">Consultation</option>
//             <option value="Follow-up">Follow-up</option>
//             <option value="Emergency">Emergency</option>
//           </select>
//         </div>

//         {/* Reason */}
//         <div>
//           <label className="block text-sm font-medium mb-1">Reason</label>
//           <textarea
//             name="reason"
//             value={formData.reason}
//             onChange={handleChange}
//             rows={3}
//             className="w-full border border-gray-300 rounded px-3 py-2"
//             placeholder="Enter reason for appointment"
//           />
//         </div>

//         {/* Submit */}
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Book Appointment
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default BookAppointment;