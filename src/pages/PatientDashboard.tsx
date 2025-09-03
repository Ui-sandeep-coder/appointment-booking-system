// import { useState, useEffect } from "react";
// import { useAuth } from "../hooks/useAuth";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// interface Appointment {
//   id: string;
//   patient_id: number;
//   doctor_id: string;
//   patientName: string;
//   doctorName: string;
//   date: string;
//   time: string;
//   status: string;
//   reason: string;
//   notes?: string;
// }

// interface MedicalRecord {
//   id: string;
//   appointment_id: string;
//   patient_id: number;
//   doctor_id: string;
//   visit_date: string;
//   symptoms: string;
//   diagnosis: string;
//   treatment: string;
//   prescription: string;
//   follow_up_date?: string;
//   notes: string;
// }

// export default function PatientDashboard() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [appointments, setAppointments] = useState<Appointment[]>([]);
//   const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     if (!user || user.role !== "Patient") {
//       navigate("/unauthorized");
//       return;
//     }
//     fetchData();
//   }, [user, navigate]);

//   const fetchData = async () => {
//     setIsLoading(true);
//     try {
//       const [appointmentsResponse, recordsResponse] = await Promise.all([
//         fetch(`http://localhost:8000/appointments?patient_id=${user?.id}`),
//         fetch(`http://localhost:8000/medical_records?patient_id=${user?.id}`)
//       ]);

//       if (appointmentsResponse.ok) {
//         const appointmentsData = await appointmentsResponse.json();
//         setAppointments(appointmentsData);
//       }

//       if (recordsResponse.ok) {
//         const recordsData = await recordsResponse.json();
//         setMedicalRecords(recordsData);
//       }
//     } catch (error: unknown) {
//       console.error("Failed to fetch data:", error);
//       toast.error("Failed to load dashboard data");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//     toast.success("Logged out successfully");
//   };

//   const getStatusColor = (status: string) => {
//     switch (status.toLowerCase()) {
//       case 'scheduled':
//         return 'bg-blue-100 text-blue-800';
//       case 'completed':
//         return 'bg-green-100 text-green-800';
//       case 'cancelled':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const upcomingAppointments = appointments.filter(apt => 
//     apt.status === 'Scheduled' && new Date(apt.date) >= new Date()
//   );

//   const recentAppointments = appointments
//     .filter(apt => apt.status === 'Completed')
//     .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
//     .slice(0, 5);

//   const recentMedicalRecords = medicalRecords
//     .sort((a, b) => new Date(b.visit_date).getTime() - new Date(a.visit_date).getTime())
//     .slice(0, 3);

//   if (!user) return null;

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white shadow rounded-lg mb-8">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <div className="flex justify-between items-center">
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
//                 <p className="text-gray-600">Welcome back, {user.name}</p>
//               </div>
//               <div className="flex space-x-3">
//                 <button
//                   onClick={() => navigate("/appointments")}
//                   className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
//                 >
//                   Book Appointment
//                 </button>
//                 <button
//                   onClick={() => navigate("/profile")}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
//                 >
//                   My Profile
//                 </button>
//                 <button
//                   onClick={handleLogout}
//                   className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700"
//                 >
//                   Logout
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {isLoading ? (
//           <div className="text-center py-12">
//             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//             <p className="mt-2 text-gray-600">Loading dashboard...</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Quick Stats */}
//             <div className="lg:col-span-3">
//               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//                 <div className="bg-white rounded-lg shadow p-6">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                       <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
//                         <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <div className="ml-4">
//                       <p className="text-sm font-medium text-gray-500">Total Appointments</p>
//                       <p className="text-2xl font-semibold text-gray-900">{appointments.length}</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white rounded-lg shadow p-6">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                       <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
//                         <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <div className="ml-4">
//                       <p className="text-sm font-medium text-gray-500">Completed</p>
//                       <p className="text-2xl font-semibold text-gray-900">
//                         {appointments.filter(apt => apt.status === 'Completed').length}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white rounded-lg shadow p-6">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                       <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
//                         <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <div className="ml-4">
//                       <p className="text-sm font-medium text-gray-500">Upcoming</p>
//                       <p className="text-2xl font-semibold text-gray-900">{upcomingAppointments.length}</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white rounded-lg shadow p-6">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                       <div className="w-8 h-8 bg-purple-100 rounded-md flex items-center justify-center">
//                         <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <div className="ml-4">
//                       <p className="text-sm font-medium text-gray-500">Medical Records</p>
//                       <p className="text-2xl font-semibold text-gray-900">{medicalRecords.length}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Upcoming Appointments */}
//             <div className="lg:col-span-2">
//               <div className="bg-white shadow rounded-lg">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-medium text-gray-900">Upcoming Appointments</h2>
//                 </div>
//                 <div className="divide-y divide-gray-200">
//                   {upcomingAppointments.length === 0 ? (
//                     <div className="px-6 py-8 text-center text-gray-500">
//                       <p>No upcoming appointments</p>
//                       <button
//                         onClick={() => navigate("/appointment-booking")}
//                         className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
//                       >
//                         Book your first appointment
//                       </button>
//                     </div>
//                   ) : (
//                     upcomingAppointments.map((appointment) => (
//                       <div key={appointment.id} className="p-6">
//                         <div className="flex justify-between items-start">
//                           <div className="flex-1">
//                             <h3 className="text-lg font-medium text-gray-900">
//                               {appointment.doctorName}
//                             </h3>
//                             <p className="text-sm text-gray-600">
//                               {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
//                             </p>
//                             <p className="text-sm text-gray-500 mt-1">
//                               Reason: {appointment.reason}
//                             </p>
//                           </div>
//                           <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
//                             {appointment.status}
//                           </span>
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>

//               {/* Recent Medical Records */}
//               <div className="bg-white shadow rounded-lg mt-8">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-medium text-gray-900">Recent Medical Records</h2>
//                 </div>
//                 <div className="divide-y divide-gray-200">
//                   {recentMedicalRecords.length === 0 ? (
//                     <div className="px-6 py-8 text-center text-gray-500">
//                       <p>No medical records available</p>
//                     </div>
//                   ) : (
//                     recentMedicalRecords.map((record) => (
//                       <div key={record.id} className="p-6">
//                         <div className="flex justify-between items-start">
//                           <div className="flex-1">
//                             <h3 className="text-lg font-medium text-gray-900">
//                               Visit on {new Date(record.visit_date).toLocaleDateString()}
//                             </h3>
//                             <p className="text-sm text-gray-600 mt-1">
//                               <strong>Symptoms:</strong> {record.symptoms}
//                             </p>
//                             <p className="text-sm text-gray-600">
//                               <strong>Diagnosis:</strong> {record.diagnosis}
//                             </p>
//                             <p className="text-sm text-gray-600">
//                               <strong>Treatment:</strong> {record.treatment}
//                             </p>
//                             {record.prescription && (
//                               <p className="text-sm text-gray-600">
//                                 <strong>Prescription:</strong> {record.prescription}
//                               </p>
//                             )}
//                             {record.follow_up_date && (
//                               <p className="text-sm text-blue-600">
//                                 <strong>Follow-up:</strong> {new Date(record.follow_up_date).toLocaleDateString()}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Quick Actions & Recent Activity */}
//             <div className="lg:col-span-1">
//               {/* Quick Actions */}
//               <div className="bg-white shadow rounded-lg mb-8">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
//                 </div>
//                 <div className="p-6 space-y-3">
//                   <button
//                     onClick={() => navigate("/appointments")}
//                     className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
//                   >
//                     <div className="flex items-center">
//                       <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                       <span className="font-medium text-gray-900">Book New Appointment</span>
//                     </div>
//                   </button>

//                   <button
//                     onClick={() => navigate("/profile")}
//                     className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
//                   >
//                     <div className="flex items-center">
//                       <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                       </svg>
//                       <span className="font-medium text-gray-900">Update Profile</span>
//                     </div>
//                   </button>
//                 </div>
//               </div>

//               {/* Recent Appointments */}
//               <div className="bg-white shadow rounded-lg">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-medium text-gray-900">Recent Appointments</h2>
//                 </div>
//                 <div className="divide-y divide-gray-200">
//                   {recentAppointments.length === 0 ? (
//                     <div className="px-6 py-8 text-center text-gray-500">
//                       <p>No recent appointments</p>
//                     </div>
//                   ) : (
//                     recentAppointments.map((appointment) => (
//                       <div key={appointment.id} className="p-4">
//                         <div className="flex justify-between items-start">
//                           <div className="flex-1">
//                             <h4 className="text-sm font-medium text-gray-900">
//                               {appointment.doctorName}
//                             </h4>
//                             <p className="text-xs text-gray-600">
//                               {new Date(appointment.date).toLocaleDateString()}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-1">
//                               {appointment.reason}
//                             </p>
//                           </div>
//                           <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
//                             {appointment.status}
//                           </span>
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ConfirmModal from "../components/ConfirmModal";

/** ---------- Types ---------- */
type AppointmentStatus = "Scheduled" | "Completed" | "Cancelled" | string;

interface Appointment {
  id: string;
  patient_id: number;
  doctor_id: string;
  patientName: string;
  doctorName: string;
  date: string;     
  time: string;      
  status: AppointmentStatus;
  reason: string;
  notes?: string;
}

interface MedicalRecord {
  id: string;
  appointment_id: string;
  patient_id: number;
  doctor_id: string;
  visit_date: string;    
  symptoms: string;
  diagnosis: string;
  treatment: string;
  prescription: string;
  follow_up_date?: string;
  notes: string;
}

/** ---------- Config ---------- */
const API_BASE =
  (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:8000";

/** ---------- Helpers ---------- */
const formatDate = (iso: string) =>
  new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(new Date(iso));

const normalizeStatus = (s?: string) => (s || "").trim().toLowerCase();

const getStatusColor = (status: AppointmentStatus) => {
  switch (normalizeStatus(status)) {
    case "scheduled":
      return "bg-blue-100 text-blue-800";
    case "completed":
      return "bg-green-100 text-green-800";
    case "cancelled":
    case "canceled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

/** ---------- Component ---------- */
export default function PatientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeRecordId, setActiveRecordId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);  
const [showConfirmModal, setShowConfirmModal] = useState(false);
const [appointmentToCancel, setAppointmentToCancel] = useState<string | null>(null);


  // Redirect if not a patient
  useEffect(() => {
    if (!user || (user as any).role !== "Patient") {
      navigate("/unauthorized");
    }
  }, [user, navigate]);

  /** Fetch data */
  const fetchData = useCallback(async () => {
    if (!user?.id) return;
    setIsLoading(true);
    setError(null);
    const ac = new AbortController();
    // console.log("Fetching dashboard data for user:", ac);

    try {
      const qs = `patient_id=${user.id}`;
      const [aptRes, recRes] = await Promise.all([
        fetch(`${API_BASE}/appointments?${qs}`, { signal: ac.signal }),
        fetch(`${API_BASE}/medical_records?${qs}`, { signal: ac.signal }),
      ]);

      if (!aptRes.ok) throw new Error("Failed to load appointments");
      if (!recRes.ok) throw new Error("Failed to load medical records");

      const [aptData, recData] = (await Promise.all([
        aptRes.json(),
        recRes.json(),
      ])) as [Appointment[], MedicalRecord[]];

      setAppointments(Array.isArray(aptData) ? aptData : []);
      setMedicalRecords(Array.isArray(recData) ? recData : []);
    } catch (e: any) {
      if (e?.name !== "AbortError") {
        console.error("Dashboard fetch error:", e);
        setError(e?.message || "Failed to load dashboard data");
        toast.error(e?.message || "Failed to load dashboard data");
      }
    } finally {
      setIsLoading(false);
    }

    return () => ac.abort();
  }, [user?.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /** Derived collections (memoized) */
  const upcomingAppointments = useMemo(() => {
    const now = new Date();
    return appointments
      .filter(
        (a) =>
          normalizeStatus(a.status) === "scheduled" &&
          new Date(a.date).getTime() >= now.setHours(0, 0, 0, 0)
      )
      .sort(
        (a, b) =>
          new Date(a.date).getTime() - new Date(b.date).getTime() ||
          a.time.localeCompare(b.time)
      );
  }, [appointments]);

  const recentAppointments = useMemo(() => {
    return appointments
      .filter((a) => normalizeStatus(a.status) === "completed")
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime() ||
          b.time.localeCompare(a.time)
      )
      .slice(0, 5);
  }, [appointments]);

  const recentMedicalRecords = useMemo(() => {
    return [...medicalRecords]
      .sort(
        (a, b) =>
          new Date(b.visit_date).getTime() - new Date(a.visit_date).getTime()
      )
      .slice(0, 3);
  }, [medicalRecords]);

  /** Map: appointment_id -> record */
  const recordByAppointmentId = useMemo(() => {
    const map = new Map<string, MedicalRecord>();
    medicalRecords.forEach((r) => map.set(r.appointment_id, r));
    return map;
  }, [medicalRecords]);

  /** Actions */
  const handleLogout = () => {
    logout();
    navigate("/");
    toast.success("Logged out successfully");
  };

  
const requestCancelAppointment = (appointmentId: string) => {
  setAppointmentToCancel(appointmentId);
  setShowConfirmModal(true);
};


  const handleCancelAppointment = async (appointmentId: string) => {  
    try {
      const res = await fetch(`${API_BASE}/appointments/${appointmentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Cancelled" }),
      });
      if (!res.ok) throw new Error("Failed to cancel appointment");

      setAppointments((prev) =>
        prev.map((a) =>
          a.id === appointmentId ? { ...a, status: "Cancelled" } : a
        )
      );
      toast.success("Appointment cancelled");
    } catch (e: any) {
      console.error(e);
      toast.error(e?.message || "Failed to cancel appointment");
    }
  };

  const openRecord = (recordId: string) => setActiveRecordId(recordId);
  const closeRecord = () => setActiveRecordId(null);

  if (!user) return null;

  const activeRecord = activeRecordId
    ? medicalRecords.find((r) => r.id === activeRecordId) || null
    : null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white shadow rounded-lg mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Patient Dashboard
                </h1>
                <p className="text-gray-600">Welcome back, {user.name}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate("/appointments")}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => navigate("/profile")}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                >
                  My Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            <p className="mt-2 text-gray-600">Loading dashboard...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Stats */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                  title="Total Appointments"
                  value={appointments.length}
                  iconBg="bg-blue-100"
                  iconColor="text-blue-600"
                  iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
                <StatCard
                  title="Completed"
                  value={appointments.filter(
                    (a) => normalizeStatus(a.status) === "completed"
                  ).length}
                  iconBg="bg-green-100"
                  iconColor="text-green-600"
                  iconPath="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
                <StatCard
                  title="Upcoming"
                  value={upcomingAppointments.length}
                  iconBg="bg-blue-100"
                  iconColor="text-blue-600"
                  iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
                <StatCard
                  title="Medical Records"
                  value={medicalRecords.length}
                  iconBg="bg-purple-100"
                  iconColor="text-purple-600"
                  iconPath="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="lg:col-span-2">
              <section className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">
                    Upcoming Appointments
                  </h2>
                  {/* {upcomingAppointments.length > 0 && (
                    <button
                      onClick={() => navigate("/appointments")}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      See all
                    </button>
                  )} */}
                </div>

                <div className="divide-y divide-gray-200">
                  {upcomingAppointments.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-500">
                      <p>No upcoming appointments</p>
                      <button
                        onClick={() => navigate("/appointment-booking")}
                        className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Book your first appointment
                      </button>
                    </div>
                  ) : (
                    upcomingAppointments.map((a) => {
                      const linkedRecord = recordByAppointmentId.get(a.id);
                      return (
                        <div key={a.id} className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="text-lg font-medium text-gray-900">
                                {a.doctorName}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {formatDate(a.date)} at {a.time}
                              </p>
                              <p className="text-sm text-gray-500 mt-1">
                                Reason: {a.reason}
                              </p>

                              <div className="mt-3 flex flex-wrap gap-2">
                                {linkedRecord ? (
                                  <button
                                    onClick={() => openRecord(linkedRecord.id)}
                                    className="text-xs px-3 py-1 rounded-md border border-blue-300 text-blue-700 hover:bg-blue-50"
                                  >
                                    View Record
                                  </button>
                                ) : (
                                  <span className="text-xs text-gray-400">
                                    Record not available yet
                                  </span>
                                )}

                                {/* <button
                                  onClick={() =>
                                    navigate("/appointment-booking", {
                                      state: { rescheduleAppointment: a },
                                    })
                                  }
                                  className="text-xs px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
                                >
                                  Reschedule
                                </button> */}

                                  {showConfirmModal && appointmentToCancel && (
                                    <ConfirmModal
                                      message="Are you sure you want to cancel this appointment?"
                                      onConfirm={() => handleCancelAppointment(appointmentToCancel)}
                                      onCancel={() => {
                                        setShowConfirmModal(false);
                                        setAppointmentToCancel(null);
                                      }}
                                    />
                                  )}

                                {normalizeStatus(a.status) === "scheduled" && (
                                  <button
                                    onClick={() =>
                                      requestCancelAppointment(a.id)
                                    }
                                    className="text-xs px-3 py-1 rounded-md border border-red-300 text-red-700 hover:bg-red-50"
                                  >
                                    Cancel
                                  </button>
                                )}
                              </div>
                            </div>

                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                                a.status
                              )}`}
                            >
                              {a.status}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>

              {/* Recent Medical Records */}
              <section className="bg-white shadow rounded-lg mt-8">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">
                    Recent Medical Records
                  </h2>
                  {/* {medicalRecords.length > 0 && (
                    <button
                      onClick={() => navigate("/medical-records")}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      See all
                    </button>
                  )} */}
                </div>

                <div className="divide-y divide-gray-200">
                  {recentMedicalRecords.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-500">
                      <p>No medical records available</p>
                    </div>
                  ) : (
                    recentMedicalRecords.map((r) => (
                      <div key={r.id} className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900">
                              Visit on {formatDate(r.visit_date)}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              <strong>Symptoms:</strong> {r.symptoms}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Diagnosis:</strong> {r.diagnosis}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Treatment:</strong> {r.treatment}
                            </p>
                            {r.prescription && (
                              <p className="text-sm text-gray-600">
                                <strong>Prescription:</strong> {r.prescription}
                              </p>
                            )}
                            {r.follow_up_date && (
                              <p className="text-sm text-blue-600">
                                <strong>Follow-up:</strong>{" "}
                                {formatDate(r.follow_up_date)}
                              </p>
                            )}

                            <div className="mt-3">
                              <button
                                onClick={() => openRecord(r.id)}
                                className="text-xs px-3 py-1 rounded-md border border-blue-300 text-blue-700 hover:bg-blue-50"
                              >
                                View Details
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>

            {/* Quick Actions & Recent Appointments */}
            <div className="lg:col-span-1">
              {/* Quick Actions */}
              <section className="bg-white shadow rounded-lg mb-8">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">
                    Quick Actions
                  </h2>
                </div>
                <div className="p-6 space-y-3">
                  <button
                    onClick={() => navigate("/appointments")}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <Icon
                        className="text-blue-600 mr-3"
                        path="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                      <span className="font-medium text-gray-900">
                        Book New Appointment
                      </span>
                    </div>
                  </button>

                  <button
                    onClick={() => navigate("/profile")}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <Icon
                        className="text-blue-600 mr-3"
                        path="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                      <span className="font-medium text-gray-900">
                        Update Profile
                      </span>
                    </div>
                  </button>
                </div>
              </section>

              {/* Recent Appointments */}
              <section className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">
                    Recent Appointments
                  </h2>
                  {/* {recentAppointments.length > 0 && (
                    <button
                      onClick={() => navigate("/appointments")}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      See all
                    </button>
                  )} */}
                </div>

                <div className="divide-y divide-gray-200">
                  {recentAppointments.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-500">
                      <p>No recent appointments</p>
                    </div>
                  ) : (
                    recentAppointments.map((a) => (
                      <div key={a.id} className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900">
                              {a.doctorName}
                            </h4>
                            <p className="text-xs text-gray-600">
                              {formatDate(a.date)}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {a.reason}
                            </p>
                          </div>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                              a.status
                            )}`}
                          >
                            {a.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-6 max-w-3xl mx-auto">
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Something went wrong
                  </h3>
                  <div className="mt-2 text-sm text-red-700">{error}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Medical Record Modal */}
      {activeRecord && (
        <RecordModal record={activeRecord} onClose={closeRecord} />
      )}
    </div>
  );
}

/** ---------- Small Components ---------- */
function StatCard(props: {
  title: string;
  value: number | string;
  iconBg: string;
  iconColor: string;
  iconPath: string;
}) {
  const { title, value, iconBg, iconColor, iconPath } = props;
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div
            className={`w-8 h-8 ${iconBg} rounded-md flex items-center justify-center`}
          >
            <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
            </svg>
          </div>
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

function Icon({ className, path }: { className?: string; path: string }) {
  return (
    <svg className={`w-5 h-5 ${className || ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
    </svg>
  );
}

function RecordModal({
  record,
  onClose,
}: {
  record: MedicalRecord;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Medical Record – {formatDate(record.visit_date)}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5 space-y-3">
          <Row label="Symptoms" value={record.symptoms} />
          <Row label="Diagnosis" value={record.diagnosis} />
          <Row label="Treatment" value={record.treatment} />
          {record.prescription && (
            <Row label="Prescription" value={record.prescription} />
          )}
          {record.follow_up_date && (
            <Row label="Follow-up" value={formatDate(record.follow_up_date)} />
          )}
          {record.notes && <Row label="Notes" value={record.notes} />}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-1 text-sm font-medium text-gray-500">
        {label}
      </div>
      <div className="col-span-2 text-sm text-gray-900">{value}</div>
    </div>
  );
}
