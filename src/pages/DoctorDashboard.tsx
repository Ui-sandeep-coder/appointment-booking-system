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

// interface PatientProfile {
//   id: number;
//   user_id: number;
//   family_name: string;
//   given_name: string;
//   date_of_birth: string;
//   gender: string;
//   height: number | null;
//   weight: number | null;
//   medical_history: string;
//   emergency_contact: string;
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

// export default function DoctorDashboard() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [appointments, setAppointments] = useState<Appointment[]>([]);
//   const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
//   const [patientProfile, setPatientProfile] = useState<PatientProfile | null>(null);
//   const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [consultationForm, setConsultationForm] = useState({
//     symptoms: "",
//     diagnosis: "",
//     treatment: "",
//     prescription: "",
//     followUpDate: "",
//     notes: ""
//   });

//   useEffect(() => {
//     if (!user || user.role !== "Doctor") {
//       navigate("/unauthorized");
//       return;
//     }
//     fetchAppointments();
//   }, [user, navigate]);

//   const fetchAppointments = async () => {
//     try {
//       const response = await fetch(`http://localhost:8000/appointments?doctor_id=${user?.id}`);
//       const appointmentsData = await response.json();
//       setAppointments(appointmentsData);
//     } catch (error: unknown) {
//       console.error("Failed to fetch appointments:", error);
//       toast.error("Failed to fetch appointments");
//     }
//   };

//   const fetchPatientProfile = async (patientId: number) => {
//     try {
//       const response = await fetch(`http://localhost:8000/patient_profiles?user_id=${patientId}`);
//       const profiles = await response.json();
//       if (profiles.length > 0) {
//         setPatientProfile(profiles[0]);
//       }
//     } catch (error: unknown) {
//       console.error("Failed to fetch patient profile:", error);
//     }
//   };

//   const handleAppointmentSelect = (appointment: Appointment) => {
//     setSelectedAppointment(appointment);
//     fetchPatientProfile(appointment.patient_id);
//   };

//   const openConsultationModal = (appointment: Appointment) => {
//     setSelectedAppointment(appointment);
//     fetchPatientProfile(appointment.patient_id);
//     setIsConsultationModalOpen(true);
//   };

//   const closeConsultationModal = () => {
//     setIsConsultationModalOpen(false);
//     setSelectedAppointment(null);
//     setPatientProfile(null);
//     setConsultationForm({
//       symptoms: "",
//       diagnosis: "",
//       treatment: "",
//       prescription: "",
//       followUpDate: "",
//       notes: ""
//     });
//   };

//   const handleConsultationSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!selectedAppointment) return;

//     setIsLoading(true);

//     try {
//       // Update appointment status
//       const appointmentUpdate = await fetch(`http://localhost:8000/appointments/${selectedAppointment.id}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           ...selectedAppointment,
//           status: 'Completed',
//           notes: consultationForm.notes
//         })
//       });

//       if (appointmentUpdate.ok) {
//         // Create medical record
//         const medicalRecord: Omit<MedicalRecord, 'id'> = {
//           appointment_id: selectedAppointment.id,
//           patient_id: selectedAppointment.patient_id,
//           doctor_id: selectedAppointment.doctor_id,
//           visit_date: selectedAppointment.date,
//           symptoms: consultationForm.symptoms,
//           diagnosis: consultationForm.diagnosis,
//           treatment: consultationForm.treatment,
//           prescription: consultationForm.prescription,
//           follow_up_date: consultationForm.followUpDate || undefined,
//           notes: consultationForm.notes
//         };

//         const recordResponse = await fetch('http://localhost:8000/medical_records', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(medicalRecord)
//         });

//         if (recordResponse.ok) {
//           toast.success("Consultation completed successfully!");
//           closeConsultationModal();
//           fetchAppointments();
//         } else {
//           toast.error("Failed to save medical record");
//         }
//       } else {
//         toast.error("Failed to update appointment");
//       }
//     } catch (error: unknown) {
//       console.error("Failed to complete consultation:", error);
//       toast.error("An error occurred");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setConsultationForm(prev => ({
//       ...prev,
//       [name]: value
//     }));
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

//   if (!user) return null;

import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface Appointment {
  id: string;
  patient_id: number;
  doctor_id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: string;
  reason: string;
  notes?: string;
}

interface PatientProfile {
  id: number;
  user_id: number;
  family_name: string;
  given_name: string;
  date_of_birth: string;
  gender: string;
  height: number | null;
  weight: number | null;
  medical_history: string;
  emergency_contact: string;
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
  status: "Scheduled" | "Completed" | "Cancelled";
}

export default function DoctorDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [patientProfile, setPatientProfile] = useState<PatientProfile | null>(
    null
  );
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  // const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [consultationForm, setConsultationForm] = useState({
    symptoms: "",
    diagnosis: "",
    treatment: "",
    prescription: "",
    followUpDate: "",
    notes: "",
  });
// console.log("appointments", appointments);
  useEffect(() => {
    if (!user || user.role !== "Doctor") {
      navigate("/unauthorized");
      return;
    }
    fetchAppointments();
  }, [user, navigate]);

  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        `http://localhost:8000/appointments?doctor_id=${user?.id}`
      );
      const appointmentsData = await response.json();
      // Filter out cancelled appointments
      const filteredAppointments = appointmentsData.filter(
        (apt: any) => apt.status !== "Cancelled"
      );
      // Sort appointments: Scheduled first, then Completed

      const sortedAppointments = filteredAppointments.sort((a: any, b: any) => {
        const statusOrder: Record<Appointment["status"], number> = {
          Scheduled: 1,
          Completed: 2,
          Cancelled: 3, // not used here but good for completeness
        };

        return statusOrder[a.status] - statusOrder[b.status];
      });

      setAppointments(sortedAppointments);
      // console.log("appointmentsData", filteredAppointments);
    } catch (error: unknown) {
      console.error("Failed to fetch appointments:", error);
      toast.error("Failed to fetch appointments");
    }
  };

  const fetchPatientProfile = async (patientId: number) => {
    try {
      const response = await fetch(
        `http://localhost:8000/patient_profiles?user_id=${patientId}`
      );
      const profiles = await response.json();
      if (profiles.length > 0) {
        setPatientProfile(profiles[0]);
      }
    } catch (error: unknown) {
      console.error("Failed to fetch patient profile:", error);
    }
  };

  const fetchMedicalRecords = async (patientId: number) => {
    try {
      const response = await fetch(
        `http://localhost:8000/medical_records?patient_id=${patientId}`
      );
      const records = await response.json();
      setMedicalRecords(records);
    } catch (error) {
      console.error("Failed to fetch medical records:", error);
      toast.error("Failed to load medical records");
    }
  };

  const handleAppointmentSelect = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    fetchPatientProfile(appointment.patient_id);
    fetchMedicalRecords(appointment.patient_id);
  };

  const openConsultationModal = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    fetchPatientProfile(appointment.patient_id);
    // setIsConsultationModalOpen(true);
  };

  const closeConsultationModal = () => {
    // setIsConsultationModalOpen(false);
    setSelectedAppointment(null);
    setPatientProfile(null);
    setConsultationForm({
      symptoms: "",
      diagnosis: "",
      treatment: "",
      prescription: "",
      followUpDate: "",
      notes: "",
    });
  };

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointment) return;

    setIsLoading(true);

    try {
      const appointmentUpdate = await fetch(
        `http://localhost:8000/appointments/${selectedAppointment.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...selectedAppointment,
            status: "Completed",
            notes: consultationForm.notes,
          }),
        }
      );

      if (appointmentUpdate.ok) {
        const medicalRecord: Omit<MedicalRecord, "id"> = {
          appointment_id: selectedAppointment.id,
          patient_id: selectedAppointment.patient_id,
          doctor_id: selectedAppointment.doctor_id,
          visit_date: selectedAppointment.date,
          symptoms: consultationForm.symptoms,
          diagnosis: consultationForm.diagnosis,
          treatment: consultationForm.treatment,
          prescription: consultationForm.prescription,
          follow_up_date: consultationForm.followUpDate || undefined,
          notes: consultationForm.notes,
        };

        const recordResponse = await fetch(
          "http://localhost:8000/medical_records",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(medicalRecord),
          }
        );

        if (recordResponse.ok) {
          toast.success("Consultation completed successfully!");
          closeConsultationModal();
          fetchAppointments();
          fetchMedicalRecords(selectedAppointment.patient_id);
        } else {
          toast.error("Failed to save medical record");
        }
      } else {
        toast.error("Failed to update appointment");
      }
    } catch (error: unknown) {
      console.error("Failed to complete consultation:", error);
      toast.error("An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setConsultationForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    toast.success("Logged out successfully");
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white shadow rounded-lg mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Doctor Dashboard
              </h1>
              <div className="flex space-x-3">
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Appointments List */}
          <div className="lg:col-span-1 h-[calc(100vh-150px)] overflow-y-auto">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">
                  Today's Appointments
                </h2>
              </div>
              <div className="divide-y divide-gray-200">
                {appointments.length === 0 ? (
                  <div className="px-6 py-8 text-center text-gray-500">
                    No appointments scheduled for today
                  </div>
                ) : (
                  appointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className={`p-6 cursor-pointer transition-colors ${
                        selectedAppointment?.id === appointment.id
                          ? "bg-blue-50"
                          : "hover:bg-gray-50"
                      }`}
                      onClick={() => handleAppointmentSelect(appointment)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900">
                            {appointment.patientName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {new Date(appointment.date).toLocaleDateString()} at{" "}
                            {appointment.time}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            Reason: {appointment.reason}
                          </p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                              appointment.status
                            )}`}
                          >
                            {appointment.status}
                          </span>
                          {appointment.status === "Scheduled" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openConsultationModal(appointment);
                              }}
                              className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
                            >
                              Start Consultation
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="lg:col-span-3 space-y-6 h-[calc(100vh-150px)] overflow-y-auto">
            {selectedAppointment && patientProfile ? (
              <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">
                    Patient Information
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Name</h3>
                    <p className="text-sm text-gray-900">
                      {patientProfile.given_name} {patientProfile.family_name}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Date of Birth
                    </h3>
                    <p className="text-sm text-gray-900">
                      {new Date(
                        patientProfile.date_of_birth
                      ).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Gender
                    </h3>
                    <p className="text-sm text-gray-900">
                      {patientProfile.gender}
                    </p>
                  </div>
                  {patientProfile.height && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700">
                        Height
                      </h3>
                      <p className="text-sm text-gray-900">
                        {patientProfile.height} cm
                      </p>
                    </div>
                  )}
                  {patientProfile.weight && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700">
                        Weight
                      </h3>
                      <p className="text-sm text-gray-900">
                        {patientProfile.weight} kg
                      </p>
                    </div>
                  )}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">
                      Medical History
                    </h3>
                    <p className="text-sm text-gray-900">
                      {patientProfile.medical_history ||
                        "No significant medical history"}
                    </p>
                  </div>
                  {patientProfile.emergency_contact && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700">
                        Emergency Contact
                      </h3>
                      <p className="text-sm text-gray-900">
                        {patientProfile.emergency_contact}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white shadow rounded-lg p-6">
                <div className="text-center text-gray-500">
                  <p>Select an appointment to view patient details</p>
                </div>
              </div>
            )}
            {medicalRecords.length > 0 && (
              <div className="bg-white shadow rounded-lg mb-8">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">
                    Medical Records
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  {medicalRecords.map((record) => (
                    <div key={record.id} className="border p-4 rounded-md">
                      <p>
                        <strong>Visit Date:</strong>{" "}
                        {new Date(record.visit_date).toLocaleDateString()}
                      </p>
                      <p>
                        <strong>Symptoms:</strong> {record.symptoms}
                      </p>
                      <p>
                        <strong>Diagnosis:</strong> {record.diagnosis}
                      </p>
                      <p>
                        <strong>Treatment:</strong> {record.treatment}
                      </p>
                      <p>
                        <strong>Prescription:</strong> {record.prescription}
                      </p>
                      <p>
                        <strong>Notes:</strong> {record.notes}
                      </p>
                      {record.follow_up_date && (
                        <p>
                          <strong>Follow-up Date:</strong>{" "}
                          {new Date(record.follow_up_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Start Consultation
              </h2>

              {selectedAppointment?.status === "Scheduled" ? (
                <form onSubmit={handleConsultationSubmit} className="space-y-4">
                  {/* Symptoms */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Symptoms *
                    </label>
                    <textarea
                      name="symptoms"
                      value={consultationForm.symptoms}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Describe the patient's symptoms..."
                    />
                  </div>

                  {/* Diagnosis */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Diagnosis *
                    </label>
                    <textarea
                      name="diagnosis"
                      value={consultationForm.diagnosis}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your diagnosis..."
                    />
                  </div>

                  {/* Treatment */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Treatment Plan *
                    </label>
                    <textarea
                      name="treatment"
                      value={consultationForm.treatment}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Describe the treatment plan..."
                    />
                  </div>

                  {/* Prescription */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prescription
                    </label>
                    <textarea
                      name="prescription"
                      value={consultationForm.prescription}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter prescription details..."
                    />
                  </div>

                  {/* Follow-up Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      name="followUpDate"
                      value={consultationForm.followUpDate}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      name="notes"
                      value={consultationForm.notes}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Any additional notes..."
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                    >
                      {isLoading ? "Saving..." : "Complete Consultation"}
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-sm text-gray-600">
                  Select a scheduled appointment to begin the consultation.
                  Completed appointments cannot be edited.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// import { useEffect, useMemo, useState } from "react";
// import { useAuth } from "../hooks/useAuth";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import MedicalRecords from "../components/MedicalRecords";

// type AppointmentStatus = "Scheduled" | "Completed" | "Cancelled" | string;

// interface Appointment {
//   id: string;
//   patient_id: number;
//   doctor_id: string;
//   patientName: string;
//   doctorName: string;
//   date: string; // ISO date
//   time: string; // HH:mm
//   status: AppointmentStatus;
//   reason: string;
//   notes?: string;
// }

// interface PatientProfile {
//   id: number;
//   user_id: number;
//   family_name: string;
//   given_name: string;
//   date_of_birth: string;
//   gender: string;
//   height: number | null;
//   weight: number | null;
//   medical_history: string;
//   emergency_contact: string;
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

// const API_BASE =
//   (import.meta as any)?.env?.VITE_API_BASE_URL ?? "http://localhost:8000";

// const normalize = (s?: string) => (s ?? "").trim().toLowerCase();
// const getStatusColor = (status: string) => {
//   switch (normalize(status)) {
//     case "scheduled":
//       return "bg-blue-100 text-blue-800";
//     case "completed":
//       return "bg-green-100 text-green-800";
//     case "cancelled":
//     case "canceled":
//       return "bg-red-100 text-red-800";
//     default:
//       return "bg-gray-100 text-gray-800";
//   }
// };

// export default function DoctorDashboard() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [appointments, setAppointments] = useState<Appointment[]>([]);
//   const [selectedAppointment, setSelectedAppointment] =
//     useState<Appointment | null>(null);

//   const [patientProfile, setPatientProfile] = useState<PatientProfile | null>(
//     null
//   );
//   const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
//   const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

//   // Guard
//   useEffect(() => {
//     if (!user || (user as any).role !== "Doctor") {
//       navigate("/unauthorized");
//       return;
//     }
//   }, [user, navigate]);

//   // Fetch doctor appointments
//   useEffect(() => {
//     if (!user?.id) return;
//     (async () => {
//       try {
//         const res = await fetch(
//           `${API_BASE}/appointments?doctor_id=${user.id}`
//         );
//         const data = (await res.json()) as Appointment[];
//         setAppointments(Array.isArray(data) ? data : []);
//       } catch (e) {
//         console.error("Failed to fetch appointments:", e);
//         toast.error("Failed to fetch appointments");
//       }
//     })();
//   }, [user?.id]);

//   // Fetch patient profile
//   const fetchPatientProfile = async (patientUserId: number) => {
//     try {
//       const res = await fetch(
//         `${API_BASE}/patient_profiles?user_id=${patientUserId}`
//       );
//       const profiles = await res.json();
//       setPatientProfile(Array.isArray(profiles) && profiles[0] ? profiles[0] : null);
//     } catch (e) {
//       console.error("Failed to fetch patient profile:", e);
//     }
//   };

//   // Fetch all records for patient
//   const fetchMedicalRecords = async (patientUserId: number) => {
//     try {
//       const res = await fetch(
//         `${API_BASE}/medical_records?patient_id=${patientUserId}`
//       );
//       const recs = (await res.json()) as MedicalRecord[];
//       setMedicalRecords(Array.isArray(recs) ? recs : []);
//     } catch (e) {
//       console.error("Failed to fetch medical records:", e);
//       toast.error("Failed to load medical records");
//     }
//   };

//   const handleAppointmentSelect = (apt: Appointment) => {
//     setSelectedAppointment(apt);
//     fetchPatientProfile(apt.patient_id);
//     fetchMedicalRecords(apt.patient_id);
//   };

//   const openConsultationModal = (apt: Appointment) => {
//     setSelectedAppointment(apt);
//     fetchPatientProfile(apt.patient_id);
//     setIsConsultationModalOpen(true);
//   };

//   const closeConsultationModal = () => {
//     setIsConsultationModalOpen(false);
//   };

//   // After creating/updating a record inside modal
//   const handleRecordSaved = async () => {
//     if (!selectedAppointment) return;
//     // refresh lists
//     await Promise.all([
//       fetchMedicalRecords(selectedAppointment.patient_id),
//       (async () => {
//         const res = await fetch(
//           `${API_BASE}/appointments?doctor_id=${user?.id}`
//         );
//         const data = (await res.json()) as Appointment[];
//         setAppointments(Array.isArray(data) ? data : []);
//       })(),
//     ]);
//     toast.success("Consultation saved");
//     setIsConsultationModalOpen(false);
//   };

//   // Only today's appointments in the list UI
//   const todaysAppointments = useMemo(() => {
//     const today = new Date();
//     const y = today.getFullYear();
//     const m = today.getMonth();
//     const d = today.getDate();
//     return appointments.filter((a) => {
//       const dt = new Date(a.date);
//       return dt.getFullYear() === y && dt.getMonth() === m && dt.getDate() === d;
//     });
//   }, [appointments]);

//   if (!user) return null;

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white shadow rounded-lg mb-8">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <div className="flex justify-between items-center">
//               <h1 className="text-2xl font-bold text-gray-900">
//                 Doctor Dashboard
//               </h1>
//               <div className="flex gap-3">
//                 <button
//                   onClick={() => navigate("/medical-records")}
//                   className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
//                 >
//                   View Medical Records
//                 </button>
//                 <button
//                   onClick={() => {
//                     logout();
//                     navigate("/");
//                     toast.success("Logged out successfully");
//                   }}
//                   className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700"
//                 >
//                   Logout
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Body grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Appointments list */}
//           <div className="lg:col-span-2">
//             <div className="bg-white shadow rounded-lg">
//               <div className="px-6 py-4 border-b border-gray-200">
//                 <h2 className="text-lg font-medium text-gray-900">
//                   Today&apos;s Appointments
//                 </h2>
//               </div>

//               <div className="divide-y divide-gray-200">
//                 {todaysAppointments.length === 0 ? (
//                   <div className="px-6 py-8 text-center text-gray-500">
//                     No appointments scheduled for today
//                   </div>
//                 ) : (
//                   todaysAppointments.map((appointment) => (
//                     <div
//                       key={appointment.id}
//                       className={`p-6 cursor-pointer transition-colors ${
//                         selectedAppointment?.id === appointment.id
//                           ? "bg-blue-50"
//                           : "hover:bg-gray-50"
//                       }`}
//                       onClick={() => handleAppointmentSelect(appointment)}
//                     >
//                       <div className="flex justify-between items-start">
//                         <div className="flex-1">
//                           <h3 className="text-lg font-medium text-gray-900">
//                             {appointment.patientName}
//                           </h3>
//                           <p className="text-sm text-gray-600">
//                             {new Date(appointment.date).toLocaleDateString()} at{" "}
//                             {appointment.time}
//                           </p>
//                           <p className="text-sm text-gray-500 mt-1">
//                             Reason: {appointment.reason}
//                           </p>

//                           <div className="mt-3">
//                             {normalize(appointment.status) === "scheduled" && (
//                               <button
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   openConsultationModal(appointment);
//                                 }}
//                                 className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
//                               >
//                                 Start Consultation
//                               </button>
//                             )}
//                           </div>
//                         </div>

//                         <div className="flex flex-col items-end space-y-2">
//                           <span
//                             className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
//                               appointment.status
//                             )}`}
//                           >
//                             {appointment.status}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>
//             </div>

//             {/* Patient's Medical Records (list) */}
//             {selectedAppointment && (
//               <div className="bg-white shadow rounded-lg mt-8">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-medium text-gray-900">
//                     Medical Records
//                   </h2>
//                 </div>
//                 <div className="p-6 space-y-4">
//                   {medicalRecords.length === 0 ? (
//                     <div className="text-gray-500">
//                       No records for this patient yet.
//                     </div>
//                   ) : (
//                     medicalRecords.map((record) => (
//                       <div key={record.id} className="border p-4 rounded-md">
//                         <p>
//                           <strong>Visit Date:</strong>{" "}
//                           {new Date(record.visit_date).toLocaleDateString()}
//                         </p>
//                         <p>
//                           <strong>Symptoms:</strong> {record.symptoms}
//                         </p>
//                         <p>
//                           <strong>Diagnosis:</strong> {record.diagnosis}
//                         </p>
//                         <p>
//                           <strong>Treatment:</strong> {record.treatment}
//                         </p>
//                         {record.prescription && (
//                           <p>
//                             <strong>Prescription:</strong> {record.prescription}
//                           </p>
//                         )}
//                         {record.follow_up_date && (
//                           <p>
//                             <strong>Follow‑up:</strong>{" "}
//                             {new Date(
//                               record.follow_up_date
//                             ).toLocaleDateString()}
//                           </p>
//                         )}
//                         {record.notes && (
//                           <p>
//                             <strong>Notes:</strong> {record.notes}
//                           </p>
//                         )}
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Patient details */}
//           <div className="lg:col-span-1">
//             {selectedAppointment && patientProfile ? (
//               <div className="bg-white shadow rounded-lg">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-medium text-gray-900">
//                     Patient Information
//                   </h2>
//                 </div>
//                 <div className="p-6 space-y-4">
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-700">Name</h3>
//                     <p className="text-sm text-gray-900">
//                       {patientProfile.given_name} {patientProfile.family_name}
//                     </p>
//                   </div>
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-700">
//                       Date of Birth
//                     </h3>
//                     <p className="text-sm text-gray-900">
//                       {new Date(
//                         patientProfile.date_of_birth
//                       ).toLocaleDateString()}
//                     </p>
//                   </div>
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-700">
//                       Gender
//                     </h3>
//                     <p className="text-sm text-gray-900">
//                       {patientProfile.gender}
//                     </p>
//                   </div>

//                   {patientProfile.height && (
//                     <div>
//                       <h3 className="text-sm font-medium text-gray-700">
//                         Height
//                       </h3>
//                       <p className="text-sm text-gray-900">
//                         {patientProfile.height} cm
//                       </p>
//                     </div>
//                   )}
//                   {patientProfile.weight && (
//                     <div>
//                       <h3 className="text-sm font-medium text-gray-700">
//                         Weight
//                       </h3>
//                       <p className="text-sm text-gray-900">
//                         {patientProfile.weight} kg
//                       </p>
//                     </div>
//                   )}
//                   <div>
//                     <h3 className="text-sm font-medium text-gray-700">
//                       Medical History
//                     </h3>
//                     <p className="text-sm text-gray-900">
//                       {patientProfile.medical_history ||
//                         "No significant medical history"}
//                     </p>
//                   </div>
//                   {patientProfile.emergency_contact && (
//                     <div>
//                       <h3 className="text-sm font-medium text-gray-700">
//                         Emergency Contact
//                       </h3>
//                       <p className="text-sm text-gray-900">
//                         {patientProfile.emergency_contact}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ) : (
//               <div className="bg-white shadow rounded-lg p-6">
//                 <div className="text-center text-gray-500">
//                   <p>Select an appointment to view patient details</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Consultation Modal (reusing MedicalRecords component) */}
//       {isConsultationModalOpen && selectedAppointment && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
//           <div className="relative top-16 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-lg font-medium text-gray-900">
//                 Consultation – {selectedAppointment.patientName}
//               </h3>
//               <button
//                 onClick={closeConsultationModal}
//                 className="text-gray-400 hover:text-gray-600"
//                 aria-label="Close"
//               >
//                 <svg
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               </button>
//             </div>

//             {/* Full medical record form inside modal */}
//             <MedicalRecords
//               appointment={selectedAppointment}
//               onRecordCreated={handleRecordSaved}
//               // mark appointment completed after save
//               markAppointmentCompleted
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
