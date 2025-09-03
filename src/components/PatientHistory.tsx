import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type Appointment = {
  id: string;
  date: string;
  time: string;
  reason?: string;
  status: string;
};

type LabTest = {
  id: string;
  test_name: string;
  test_date: string;
  status: string;
  results?: string;
};

interface PatientHistoryProps {
  patientId: string | number;
}

const PatientHistory = ({ patientId }: PatientHistoryProps) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [labTests, setLabTests] = useState<LabTest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatientData();
  }, [patientId]);

  const fetchPatientData = async () => {
    try {
      setLoading(true);
      const apptRes = await fetch(`http://localhost:8000/appointments?patient_id=${patientId}`);
      const labRes = await fetch(`http://localhost:8000/lab_tests?patient_id=${patientId}`);

      if (!apptRes.ok || !labRes.ok) throw new Error("Failed to fetch data");

      const apptData = await apptRes.json();
      const labData = await labRes.json();

      setAppointments(apptData);
      setLabTests(labData);
    } catch (error) {
      toast.error("Failed to load patient history");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading history...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Past Appointments</h2>
        {appointments.length === 0 ? (
          <p className="text-gray-500">No past appointments found.</p>
        ) : (
          <ul className="list-disc pl-5">
            {appointments.map(appt => (
              <li key={appt.id}>
                {new Date(appt.date).toLocaleDateString()} {appt.time} - {appt.reason || "No reason"} ({appt.status})
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold">Lab Test History</h2>
        {labTests.length === 0 ? (
          <p className="text-gray-500">No lab tests found.</p>
        ) : (
          <ul className="list-disc pl-5">
            {labTests.map(test => (
              <li key={test.id}>
                {test.test_name} ({test.status}) - {new Date(test.test_date).toLocaleDateString()}
                {test.results && ` | Results: ${test.results}`}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PatientHistory;