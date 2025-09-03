import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  available_days: string[];
  available_hours: string[];
}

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

interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

export default function AppointmentBooking() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [existingAppointments, setExistingAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    if (!user || user.role !== "Patient") {
      navigate("/unauthorized");
      return;
    }
    fetchDoctors();
    fetchExistingAppointments();
  }, [user, navigate]);

  const fetchDoctors = async () => {
    try {
      const response = await fetch("http://localhost:8000/doctors");
      const doctorsData = await response.json();
      setDoctors(doctorsData);
    } catch (error: unknown) {
      console.error("Failed to fetch doctors:", error);
      toast.error("Failed to fetch doctors");
    }
  };

  const fetchExistingAppointments = async () => {
    try {
      const response = await fetch(`http://localhost:8000/appointments?patient_id=${user?.id}`);
      const appointments = await response.json();
      setExistingAppointments(appointments);
    } catch (error: unknown) {
      console.error("Failed to fetch appointments:", error);
    }
  };

  const generateTimeSlots = (doctor: Doctor, date: string) => {
    const slots: TimeSlot[] = [];
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    
    if (!doctor.available_days.includes(dayOfWeek)) {
      return slots;
    }

    // Generate time slots from 9 AM to 5 PM
    for (let hour = 9; hour <= 17; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00`;
      const slot: TimeSlot = {
        time,
        available: doctor.available_hours.includes(time),
        appointmentId: undefined
      };
      
      // Check if slot is already booked
      const existingAppointment = existingAppointments.find(
        apt => apt.doctor_id === doctor.id && apt.date === date && apt.time === time
      );
      
      if (existingAppointment) {
        slot.available = false;
        slot.appointmentId = existingAppointment.id;
      }
      
      slots.push(slot);
    }
    
    return slots;
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDate("");
    setSelectedTime("");
    setTimeSlots([]);
  };

  // const handleDateSelect = (date: string) => {
  //   setSelectedDate(date);
  //   setSelectedTime("");
  //   if (selectedDoctor) {
  //     const slots = generateTimeSlots(selectedDoctor, date);
  //     setTimeSlots(slots);
  //   }
  // };
  
const handleDateSelect = (date: string) => {
  const dayOfWeek = new Date(date).toLocaleDateString("en-US", { weekday: "long" });

  if (selectedDoctor && !selectedDoctor.available_days.includes(dayOfWeek)) {
    // alert(`Doctor is not available on ${dayOfWeek}. Please select another date.`);
    toast.error(`Doctor is not available on ${dayOfWeek}. Please select another date.`);
    setSelectedDate(""); // Reset date
    setTimeSlots([]);
    return;
  }

  setSelectedDate(date);
  setSelectedTime("");
  if (selectedDoctor) {
    const slots = generateTimeSlots(selectedDoctor, date);
    setTimeSlots(slots);
  }
};


  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDoctor || !selectedDate || !selectedTime || !reason.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    try {
      const appointmentData = {
        patient_id: user?.id,
        doctor_id: selectedDoctor.id,
        patientName: user?.name,
        doctorName: selectedDoctor.name,
        date: selectedDate,
        time: selectedTime,
        status: "Scheduled",
        reason: reason.trim(),
        notes: ""
      };

      const response = await fetch("http://localhost:8000/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointmentData)
      });

      if (response.ok) {
        toast.success("Appointment booked successfully!");
        setReason("");
        setSelectedTime("");
        setSelectedDate("");
        setTimeSlots([]);
        fetchExistingAppointments();
      } else {
        toast.error("Failed to book appointment");
      }
    } catch (error: unknown) {
      console.error("Failed to book appointment:", error);
      toast.error("An error occurred while booking");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 1); // Allow booking up to 1 months ahead
    return maxDate.toISOString().split('T')[0];
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white shadow rounded-lg mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
              <div className="flex space-x-3">
                <button
                  onClick={() => navigate("/patient-dashboard")}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                >
                  Dashboard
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Select Doctor</h2>
              <div className="space-y-3">
                {doctors.map((doctor) => (
                  <button
                    key={doctor.id}
                    onClick={() => handleDoctorSelect(doctor)}
                    className={`w-full text-left p-4 border rounded-lg transition-colors ${
                      selectedDoctor?.id === doctor.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <h3 className="font-medium text-gray-900">{doctor.name}</h3>
                    <p className="text-sm text-gray-600">{doctor.specialization}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Available: {doctor.available_days.join(", ")}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Appointment Details</h2>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date *
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateSelect(e.target.value)}
                    min={getMinDate()}
                    max={getMaxDate()}
                    disabled={!selectedDoctor}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  />
                </div>

                {/* Time Slots */}
                {selectedDate && timeSlots.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Time *
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          onClick={() => handleTimeSelect(slot.time)}
                          disabled={!slot.available}
                          className={`p-3 text-sm font-medium rounded-md border transition-colors ${
                            selectedTime === slot.time
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : slot.available
                              ? "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                              : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                          }`}
                        >
                          {slot.time}
                          {!slot.available && slot.appointmentId && (
                            <span className="block text-xs text-red-500">Booked</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reason for Visit */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Visit *
                  </label>
                  <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={3}
                    required
                    maxLength={500}
                    placeholder="Please describe the reason for your appointment..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {reason.length}/500 characters
                  </p>
                </div>
            {selectedDoctor && selectedDate && selectedTime && (
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Appointment Summary</h3>
                <div className="text-sm text-blue-800 space-y-1">
                  <p><strong>Doctor:</strong> {selectedDoctor.name}</p>
                  <p><strong>Specialization:</strong> {selectedDoctor.specialization}</p>
                  <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {selectedTime}</p>
                  <p><strong>Patient:</strong> {user.name}</p>
                </div>
              </div>
            )}
                {/* Submit Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isLoading || !selectedDoctor || !selectedDate || !selectedTime || !reason.trim()}
                    className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                  >
                    {isLoading ? "Booking..." : "Book Appointment"}
                  </button>
                </div>
              </form>
            </div>

            {/* Selected Appointment Summary */}
            
          </div>
        </div>
      </div>
    </div>
  );
}
