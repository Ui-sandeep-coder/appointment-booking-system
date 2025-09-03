import { useState, useEffect } from "react";
import { toast } from "react-toastify";

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface Prescription {
  id: string;
  medical_record_id: string;
  patient_id: number;
  doctor_id: string;
  prescription_date: string;
  medications: Medication[];
  status: 'Active' | 'Completed' | 'Discontinued';
  created_at: string;
}

interface PrescriptionListProps {
  patientId?: number;
  doctorId?: string;
  userRole: string;
}

const PrescriptionList = ({ patientId, doctorId, userRole }: PrescriptionListProps) => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<Prescription>>({
    medications: [{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }],
    status: 'Active'
  });

  useEffect(() => {
    fetchPrescriptions();
  }, [patientId, doctorId]);

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      let url = 'http://localhost:8000/prescriptions';
      
      if (patientId) {
        url += `?patient_id=${patientId}`;
      } else if (doctorId) {
        url += `?doctor_id=${doctorId}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch prescriptions');
      }
      
      const data = await response.json();
      setPrescriptions(data);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
      toast.error('Failed to fetch prescriptions');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMedicationChange = (index: number, field: keyof Medication, value: string) => {
    setFormData(prev => ({
      ...prev,
      medications: prev.medications?.map((med, i) => 
        i === index ? { ...med, [field]: value } : med
      ) || []
    }));
  };

  const addMedication = () => {
    setFormData(prev => ({
      ...prev,
      medications: [...(prev.medications || []), { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]
    }));
  };

  const removeMedication = (index: number) => {
    setFormData(prev => ({
      ...prev,
      medications: prev.medications?.filter((_, i) => i !== index) || []
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.medications?.some(med => med.name && med.dosage)) {
      toast.error('Please fill in at least one medication completely');
      return;
    }

    try {
      const submitData = {
        ...formData,
        patient_id: patientId || 0,
        doctor_id: doctorId || '',
        prescription_date: new Date().toISOString().split('T')[0],
        created_at: new Date().toISOString()
      };

      const response = await fetch('http://localhost:8000/prescriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData)
      });

      if (response.ok) {
        toast.success('Prescription created successfully');
        setIsCreating(false);
        setFormData({ medications: [{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }], status: 'Active' });
        fetchPrescriptions();
      } else {
        toast.error('Failed to create prescription');
      }
    } catch (error) {
      console.error('Error creating prescription:', error);
      toast.error('An error occurred');
    }
  };

  const updatePrescriptionStatus = async (prescriptionId: string, newStatus: Prescription['status']) => {
    try {
      const response = await fetch(`http://localhost:8000/prescriptions/${prescriptionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        toast.success('Prescription status updated');
        fetchPrescriptions();
      } else {
        toast.error('Failed to update prescription status');
      }
    } catch (error) {
      console.error('Error updating prescription:', error);
      toast.error('An error occurred');
    }
  };

  if (loading) {
    return <div className="text-center py-4">Loading prescriptions...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Prescriptions</h2>
        {userRole === 'Doctor' && (
          <button
            onClick={() => setIsCreating(!isCreating)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {isCreating ? 'Cancel' : 'New Prescription'}
          </button>
        )}
      </div>

      {/* Create Prescription Form */}
      {isCreating && (
        <div className="bg-white p-6 rounded-lg shadow border">
          <h3 className="text-lg font-medium mb-4">Create New Prescription</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                name="status"
                value={formData.status || 'Active'}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Discontinued">Discontinued</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Medications</label>
              <div className="space-y-3">
                {formData.medications?.map((med, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-3 p-3 border rounded">
                    <input
                      type="text"
                      placeholder="Medication name"
                      value={med.name}
                      onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Dosage"
                      value={med.dosage}
                      onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Frequency"
                      value={med.frequency}
                      onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Duration"
                      value={med.duration}
                      onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Instructions"
                        value={med.instructions}
                        onChange={(e) => handleMedicationChange(index, 'instructions', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                      />
                      {formData.medications!.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMedication(index)}
                          className="px-3 py-2 text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addMedication}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  + Add Medication
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Create Prescription
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Prescriptions List */}
      {prescriptions.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No prescriptions found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {prescriptions.map((prescription) => (
            <div key={prescription.id} className="bg-white p-4 rounded-lg shadow border">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium">Prescription #{prescription.id}</h3>
                  <p className="text-sm text-gray-600">
                    Date: {new Date(prescription.prescription_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    prescription.status === 'Active' ? 'bg-green-100 text-green-800' :
                    prescription.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {prescription.status}
                  </span>
                  {userRole === 'Doctor' && prescription.status === 'Active' && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => updatePrescriptionStatus(prescription.id, 'Completed')}
                        className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => updatePrescriptionStatus(prescription.id, 'Discontinued')}
                        className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Discontinue
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                {prescription.medications.map((med, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-sm">
                      <div><strong>Name:</strong> {med.name}</div>
                      <div><strong>Dosage:</strong> {med.dosage}</div>
                      <div><strong>Frequency:</strong> {med.frequency}</div>
                      <div><strong>Duration:</strong> {med.duration}</div>
                    </div>
                    {med.instructions && (
                      <div className="mt-2 text-sm text-gray-600">
                        <strong>Instructions:</strong> {med.instructions}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PrescriptionList; 