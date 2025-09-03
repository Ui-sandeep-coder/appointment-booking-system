// import { useState, useEffect } from "react";
// import { toast } from "react-toastify";

// interface VitalSigns {
//   blood_pressure: string;
//   heart_rate: string;
//   temperature: string;
//   oxygen_saturation: string;
// }

// interface MedicalRecord {
//   id: string;
//   appointment_id: string;
//   patient_id: number;
//   doctor_id: string;
//   visit_date: string;
//   visit_type: string;
//   chief_complaint: string;
//   symptoms: string;
//   vital_signs: VitalSigns;
//   examination_findings: string;
//   diagnosis: string;
//   differential_diagnosis: string[];
//   treatment_plan: string;
//   prescription: string;
//   follow_up_date: string;
//   follow_up_instructions: string;
//   notes: string;
//   created_at: string;
//   updated_at: string;
// }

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
// }

// interface MedicalRecordsProps {
//   appointment?: Appointment;
//   onRecordCreated?: () => void;
// }

// const MedicalRecords = ({ appointment, onRecordCreated }: MedicalRecordsProps) => {
//   const [isCreating, setIsCreating] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [existingRecord, setExistingRecord] = useState<MedicalRecord | null>(null);
//   const [formData, setFormData] = useState<Partial<MedicalRecord>>({
//     visit_type: "Initial Consultation",
//     vital_signs: {
//       blood_pressure: "",
//       heart_rate: "",
//       temperature: "",
//       oxygen_saturation: ""
//     },
//     differential_diagnosis: [""],
//     follow_up_date: ""
//   });

//   useEffect(() => {
//     fetchExistingRecord();
//   }, [appointment.id]);

//   const fetchExistingRecord = async () => {
//     try {
//       const response = await fetch(`http://localhost:8000/medical_records?appointment_id=${appointment.id}`);
//       const records = await response.json();
//       if (records.length > 0) {
//         setExistingRecord(records[0]);
//         setFormData(records[0]);
//       }
//     } catch (error) {
//       console.error("Failed to fetch medical record:", error);
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleVitalSignsChange = (field: keyof VitalSigns, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       vital_signs: {
//         ...prev.vital_signs!,
//         [field]: value
//       }
//     }));
//   };

//   const handleDifferentialDiagnosisChange = (index: number, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       differential_diagnosis: prev.differential_diagnosis?.map((item, i) => 
//         i === index ? value : item
//       ) || [""]
//     }));
//   };

//   const addDifferentialDiagnosis = () => {
//     setFormData(prev => ({
//       ...prev,
//       differential_diagnosis: [...(prev.differential_diagnosis || [""]), ""]
//     }));
//   };

//   const removeDifferentialDiagnosis = (index: number) => {
//     setFormData(prev => ({
//       ...prev,
//       differential_diagnosis: prev.differential_diagnosis?.filter((_, i) => i !== index) || [""]
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const submitData = {
//         ...formData,
//         appointment_id: appointment.id,
//         patient_id: appointment.patient_id,
//         doctor_id: appointment.doctor_id,
//         visit_date: appointment.date,
//         updated_at: new Date().toISOString()
//       };

//       if (existingRecord) {
//         // Update existing record
//         const response = await fetch(`http://localhost:8000/medical_records/${existingRecord.id}`, {
//           method: 'PUT',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(submitData)
//         });
//         if (response.ok) {
//           toast.success("Medical record updated successfully!");
//           setIsCreating(false);
//           fetchExistingRecord();
//           onRecordCreated();
//         } else {
//           toast.error("Failed to update medical record");
//         }
//       } else {
//         // Create new record
//         const response = await fetch('http://localhost:8000/medical_records', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             ...submitData,
//             id: Date.now().toString(),
//             created_at: new Date().toISOString()
//           })
//         });
//         if (response.ok) {
//           toast.success("Medical record created successfully!");
//           setIsCreating(false);
//           fetchExistingRecord();
//           onRecordCreated();
//         } else {
//           toast.error("Failed to create medical record");
//         }
//       }
//     } catch (error) {
//       console.error("An error occurred:", error);
//       toast.error("An error occurred");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (existingRecord && !isCreating) {
//     return (
//       <div className="bg-white shadow rounded-lg p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-lg font-medium text-gray-900">Medical Record</h3>
//           <button
//             onClick={() => setIsCreating(true)}
//             className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
//           >
//             Edit Record
//           </button>
//         </div>
        
//         <div className="space-y-6">
//           {/* Visit Information */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Visit Type</label>
//               <p className="mt-1 text-sm text-gray-900">{existingRecord.visit_type}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Chief Complaint</label>
//               <p className="mt-1 text-sm text-gray-900">{existingRecord.chief_complaint}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Visit Date</label>
//               <p className="mt-1 text-sm text-gray-900">{new Date(existingRecord.visit_date).toLocaleDateString()}</p>
//             </div>
//           </div>

//           {/* Symptoms and Vital Signs */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Symptoms</label>
//               <p className="mt-1 text-sm text-gray-900">{existingRecord.symptoms}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Vital Signs</label>
//               <div className="mt-1 text-sm text-gray-900 space-y-1">
//                 <p>BP: {existingRecord.vital_signs.blood_pressure}</p>
//                 <p>HR: {existingRecord.vital_signs.heart_rate}</p>
//                 <p>Temp: {existingRecord.vital_signs.temperature}°F</p>
//                 <p>O2: {existingRecord.vital_signs.oxygen_saturation}</p>
//               </div>
//             </div>
//           </div>

//           {/* Examination and Diagnosis */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Examination Findings</label>
//             <p className="mt-1 text-sm text-gray-900">{existingRecord.examination_findings}</p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Primary Diagnosis</label>
//               <p className="mt-1 text-sm text-gray-900">{existingRecord.diagnosis}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Differential Diagnosis</label>
//               <div className="mt-1 text-sm text-gray-900">
//                 {existingRecord.differential_diagnosis.map((diag, index) => (
//                   <span key={index} className="inline-block bg-gray-100 rounded-full px-3 py-1 text-sm mr-2 mb-2">
//                     {diag}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Treatment and Follow-up */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Treatment Plan</label>
//               <p className="mt-1 text-sm text-gray-900">{existingRecord.treatment_plan}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Follow-up Date</label>
//               <p className="mt-1 text-sm text-gray-900">
//                 {existingRecord.follow_up_date ? new Date(existingRecord.follow_up_date).toLocaleDateString() : 'Not scheduled'}
//               </p>
//             </div>
//           </div>

//           {/* Prescription and Notes */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Prescription</label>
//             <p className="mt-1 text-sm text-gray-900">{existingRecord.prescription}</p>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Follow-up Instructions</label>
//             <p className="mt-1 text-sm text-gray-900">{existingRecord.follow_up_instructions}</p>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Additional Notes</label>
//             <p className="mt-1 text-sm text-gray-900">{existingRecord.notes}</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h3 className="text-lg font-medium text-gray-900">
//           {existingRecord ? 'Edit Medical Record' : 'Create Medical Record'}
//         </h3>
//         {existingRecord && (
//           <button
//             onClick={() => setIsCreating(false)}
//             className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
//           >
//             Cancel
//           </button>
//         )}
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Visit Information */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Visit Type *
//             </label>
//             <select
//               name="visit_type"
//               value={formData.visit_type || ""}
//               onChange={handleInputChange}
//               required
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="Initial Consultation">Initial Consultation</option>
//               <option value="Follow-up">Follow-up</option>
//               <option value="Emergency">Emergency</option>
//               <option value="Routine Checkup">Routine Checkup</option>
//               <option value="Specialist Consultation">Specialist Consultation</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Chief Complaint *
//             </label>
//             <input
//               type="text"
//               name="chief_complaint"
//               value={formData.chief_complaint || ""}
//               onChange={handleInputChange}
//               required
//               maxLength={200}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               placeholder="e.g., Chest pain, fever, headache"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Visit Date
//             </label>
//             <input
//               type="date"
//               value={appointment.date}
//               disabled
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
//             />
//           </div>
//         </div>

//         {/* Symptoms */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Symptoms *
//           </label>
//           <textarea
//             name="symptoms"
//             value={formData.symptoms || ""}
//             onChange={handleInputChange}
//             required
//             rows={3}
//             maxLength={500}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Describe the patient's symptoms in detail..."
//           />
//           <p className="text-sm text-gray-500 mt-1">
//             {formData.symptoms?.length || 0}/500 characters
//           </p>
//         </div>

//         {/* Vital Signs */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-3">Vital Signs</label>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">Blood Pressure</label>
//               <input
//                 type="text"
//                 value={formData.vital_signs?.blood_pressure || ""}
//                 onChange={(e) => handleVitalSignsChange('blood_pressure', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="120/80"
//               />
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">Heart Rate</label>
//               <input
//                 type="text"
//                 value={formData.vital_signs?.heart_rate || ""}
//                 onChange={(e) => handleVitalSignsChange('heart_rate', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="72"
//               />
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">Temperature</label>
//               <input
//                 type="text"
//                 value={formData.vital_signs?.temperature || ""}
//                 onChange={(e) => handleVitalSignsChange('temperature', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="98.6"
//               />
//             </div>
//             <div>
//               <label className="block text-xs font-medium text-gray-600 mb-1">O2 Saturation</label>
//               <input
//                 type="text"
//                 value={formData.vital_signs?.oxygen_saturation || ""}
//                 onChange={(e) => handleVitalSignsChange('oxygen_saturation', e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="98%"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Examination Findings */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Examination Findings *
//           </label>
//           <textarea
//             name="examination_findings"
//             value={formData.examination_findings || ""}
//             onChange={handleInputChange}
//             required
//             rows={3}
//             maxLength={500}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Physical examination findings, test results, etc..."
//           />
//           <p className="text-sm text-gray-500 mt-1">
//             {formData.examination_findings?.length || 0}/500 characters
//           </p>
//         </div>

//         {/* Diagnosis */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Primary Diagnosis *
//             </label>
//             <input
//               type="text"
//               name="diagnosis"
//               value={formData.diagnosis || ""}
//               onChange={handleInputChange}
//               required
//               maxLength={200}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Primary diagnosis"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Differential Diagnosis
//             </label>
//             <div className="space-y-2">
//               {formData.differential_diagnosis?.map((diag, index) => (
//                 <div key={index} className="flex gap-2">
//                   <input
//                     type="text"
//                     value={diag}
//                     onChange={(e) => handleDifferentialDiagnosisChange(index, e.target.value)}
//                     className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                     placeholder="Alternative diagnosis"
//                   />
//                   {formData.differential_diagnosis!.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={() => removeDifferentialDiagnosis(index)}
//                       className="px-3 py-2 text-red-600 hover:text-red-800"
//                     >
//                       Remove
//                     </button>
//                   )}
//                 </div>
//               ))}
//               <button
//                 type="button"
//                 onClick={addDifferentialDiagnosis}
//                 className="text-sm text-blue-600 hover:text-blue-800"
//               >
//                 + Add Differential Diagnosis
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Treatment Plan */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Treatment Plan *
//           </label>
//           <textarea
//             name="treatment_plan"
//             value={formData.treatment_plan || ""}
//             onChange={handleInputChange}
//             required
//             rows={3}
//             maxLength={500}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Describe the treatment plan, medications, procedures, etc..."
//           />
//           <p className="text-sm text-gray-500 mt-1">
//             {formData.treatment_plan?.length || 0}/500 characters
//           </p>
//         </div>

//         {/* Prescription */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Prescription
//           </label>
//           <textarea
//             name="prescription"
//             value={formData.prescription || ""}
//             onChange={handleInputChange}
//             rows={3}
//             maxLength={500}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Medications, dosages, instructions..."
//           />
//           <p className="text-sm text-gray-500 mt-1">
//             {formData.prescription?.length || 0}/500 characters
//           </p>
//         </div>

//         {/* Follow-up */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Follow-up Date
//             </label>
//             <input
//               type="date"
//               name="follow_up_date"
//               value={formData.follow_up_date || ""}
//               onChange={handleInputChange}
//               min={new Date().toISOString().split('T')[0]}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Follow-up Instructions
//             </label>
//             <input
//               type="text"
//               name="follow_up_instructions"
//               value={formData.follow_up_instructions || ""}
//               onChange={handleInputChange}
//               maxLength={200}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Instructions for follow-up visit"
//             />
//           </div>
//         </div>

//         {/* Additional Notes */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Additional Notes
//           </label>
//           <textarea
//             name="notes"
//             value={formData.notes || ""}
//             onChange={handleInputChange}
//             rows={4}
//             maxLength={1000}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Any additional observations, recommendations, or notes..."
//           />
//           <p className="text-sm text-gray-500 mt-1">
//             {formData.notes?.length || 0}/1000 characters
//           </p>
//         </div>

//         {/* Submit Button */}
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
//           >
//             {isLoading ? 'Saving...' : (existingRecord ? 'Update Record' : 'Create Record')}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default MedicalRecords; 




// import { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import { toast } from "react-toastify";

// interface VitalSigns {
//   blood_pressure: string;
//   heart_rate: string;
//   temperature: string;
//   oxygen_saturation: string;
// }

// interface MedicalRecord {
//   id: string;
//   appointment_id: string;
//   patient_id: number;
//   doctor_id: string;
//   visit_date: string;
//   visit_type: string;
//   chief_complaint: string;
//   symptoms: string;
//   vital_signs: VitalSigns;
//   examination_findings: string;
//   diagnosis: string;
//   differential_diagnosis: string[];
//   treatment_plan: string;
//   prescription: string;
//   follow_up_date: string;
//   follow_up_instructions: string;
//   notes: string;
//   created_at: string;
//   updated_at: string;
// }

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
// }

// interface MedicalRecordsProps {
//   appointment?: Appointment;
//   onRecordCreated?: () => void;
// }

// export default function MedicalRecords({ appointment: propAppointment, onRecordCreated }: MedicalRecordsProps) {
//   const { appointmentId } = useParams();
//   const [appointment, setAppointment] = useState<Appointment | null>(propAppointment || null);
//   const [isCreating, setIsCreating] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [existingRecord, setExistingRecord] = useState<MedicalRecord | null>(null);
//   const [formData, setFormData] = useState<Partial<MedicalRecord>>({
//     visit_type: "Initial Consultation",
//     vital_signs: { blood_pressure: "", heart_rate: "", temperature: "", oxygen_saturation: "" },
//     differential_diagnosis: [""],
//     follow_up_date: ""
//   });

//   useEffect(() => {
//     if (!appointment && appointmentId) {
//       fetch(`http://localhost:8000/appointments/${appointmentId}`)
//         .then(res => res.json())
//         .then(data => setAppointment(data))
//         .catch(() => toast.error("Failed to load appointment"));
//     }
//   }, [appointmentId]);

//   useEffect(() => {
//     if (appointment?.id) {
//       fetch(`http://localhost:8000/medical_records?appointment_id=${appointment.id}`)
//         .then(res => res.json())
//         .then(records => {
//           if (records.length > 0) {
//             setExistingRecord(records[0]);
//             setFormData(records[0]);
//           }
//         })
//         .catch(() => toast.error("Failed to load medical record"));
//     }
//   }, [appointment?.id]);

//   if (!appointment) {
//     return <div className="p-6">Loading appointment...</div>;
//   }

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleVitalSignsChange = (field: keyof VitalSigns, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       vital_signs: { ...prev.vital_signs!, [field]: value }
//     }));
//   };

//   const handleDifferentialDiagnosisChange = (index: number, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       differential_diagnosis: prev.differential_diagnosis?.map((item, i) => (i === index ? value : item)) || [""]
//     }));
//   };

//   const addDifferentialDiagnosis = () => {
//     setFormData(prev => ({
//       ...prev,
//       differential_diagnosis: [...(prev.differential_diagnosis || [""]), ""]
//     }));
//   };

//   const removeDifferentialDiagnosis = (index: number) => {
//     setFormData(prev => ({
//       ...prev,
//       differential_diagnosis: prev.differential_diagnosis?.filter((_, i) => i !== index) || [""]
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     try {
//       const submitData = {
//         ...formData,
//         appointment_id: appointment.id,
//         patient_id: appointment.patient_id,
//         doctor_id: appointment.doctor_id,
//         visit_date: appointment.date,
//         updated_at: new Date().toISOString()
//       };
//       if (existingRecord) {
//         const response = await fetch(`http://localhost:8000/medical_records/${existingRecord.id}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(submitData)
//         });
//         if (!response.ok) throw new Error();
//         toast.success("Medical record updated successfully!");
//       } else {
//         const response = await fetch("http://localhost:8000/medical_records", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             ...submitData,
//             id: Date.now().toString(),
//             created_at: new Date().toISOString()
//           })
//         });
//         if (!response.ok) throw new Error();
//         toast.success("Medical record created successfully!");
//       }
//       setIsCreating(false);
//       if (onRecordCreated) onRecordCreated();
//     } catch {
//       toast.error("Failed to save medical record");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (existingRecord && !isCreating) {
// return (
//       <div className="bg-white shadow rounded-lg p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-lg font-medium">Medical Record</h3>
//           <button onClick={() => setIsCreating(true)} className="px-4 py-2 text-sm text-white bg-blue-600 rounded">
//             Edit Record
//           </button>
//         </div>
//         <div className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium">Visit Type</label>
//               <p>{existingRecord.visit_type}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Chief Complaint</label>
//               <p>{existingRecord.chief_complaint}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Visit Date</label>
//               <p>{new Date(existingRecord.visit_date).toLocaleDateString()}</p>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium">Symptoms</label>
//               <p>{existingRecord.symptoms}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Vital Signs</label>
//               <p>BP: {existingRecord.vital_signs.blood_pressure}</p>
//               <p>HR: {existingRecord.vital_signs.heart_rate}</p>
//               <p>Temp: {existingRecord.vital_signs.temperature}</p>
//               <p>O2: {existingRecord.vital_signs.oxygen_saturation}</p>
//             </div>
//           </div>
//           <div>
//             <label className="block text-sm font-medium">Examination Findings</label>
//             <p>{existingRecord.examination_findings}</p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium">Primary Diagnosis</label>
//               <p>{existingRecord.diagnosis}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Differential Diagnosis</label>
//               <div>
//                 {existingRecord.differential_diagnosis.map((diag, i) => (
//                   <span key={i} className="inline-block bg-gray-100 rounded-full px-3 py-1 text-sm mr-2 mb-2">
//                     {diag}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium">Treatment Plan</label>
//               <p>{existingRecord.treatment_plan}</p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium">Follow-up Date</label>
//               <p>{existingRecord.follow_up_date ? new Date(existingRecord.follow_up_date).toLocaleDateString() : "Not scheduled"}</p>
//             </div>
//           </div>
//           <div>
//             <label className="block text-sm font-medium">Prescription</label>
//             <p>{existingRecord.prescription}</p>
//           </div>
//           <div>
//             <label className="block text-sm font-medium">Follow-up Instructions</label>
//             <p>{existingRecord.follow_up_instructions}</p>
//           </div>
//           <div>
//             <label className="block text-sm font-medium">Additional Notes</label>
//             <p>{existingRecord.notes}</p>
//           </div>
//         </div>
//       </div>
//     );
//   }
//  return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-sm font-medium mb-2">Visit Type *</label>
//             <select
//               name="visit_type"
//               value={formData.visit_type || ""}
//               onChange={handleInputChange}
//               required
//               className="w-full border px-3 py-2 rounded"
//             >
//               <option value="Initial Consultation">Initial Consultation</option>
//               <option value="Follow-up">Follow-up</option>
//               <option value="Emergency">Emergency</option>
//               <option value="Routine Checkup">Routine Checkup</option>
//               <option value="Specialist Consultation">Specialist Consultation</option>
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-2">Chief Complaint *</label>
//             <input
//               type="text"
//               name="chief_complaint"
//               value={formData.chief_complaint || ""}
//               onChange={handleInputChange}
//               required
//               className="w-full border px-3 py-2 rounded"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-2">Visit Date</label>
//             <input
//               type="date"
//               value={appointment.date}
//               disabled
//               className="w-full border px-3 py-2 rounded bg-gray-100"
//             />
//           </div>
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-2">Symptoms *</label>
//           <textarea
//             name="symptoms"
//             value={formData.symptoms || ""}
//             onChange={handleInputChange}
//             required
//             rows={3}
//             className="w-full border px-3 py-2 rounded"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-3">Vital Signs</label>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <input
//               type="text"
//               value={formData.vital_signs?.blood_pressure || ""}
//               onChange={(e) => handleVitalSignsChange("blood_pressure", e.target.value)}
//               placeholder="BP"
//               className="border px-3 py-2 rounded"
//             />
//             <input
//               type="text"
//               value={formData.vital_signs?.heart_rate || ""}
//               onChange={(e) => handleVitalSignsChange("heart_rate", e.target.value)}
//               placeholder="HR"
//               className="border px-3 py-2 rounded"
//             />
//             <input
//               type="text"
//               value={formData.vital_signs?.temperature || ""}
//               onChange={(e) => handleVitalSignsChange("temperature", e.target.value)}
//               placeholder="Temp"
//               className="border px-3 py-2 rounded"
//             />
//             <input
//               type="text"
//               value={formData.vital_signs?.oxygen_saturation || ""}
//               onChange={(e) => handleVitalSignsChange("oxygen_saturation", e.target.value)}
//               placeholder="O2"
//               className="border px-3 py-2 rounded"
//             />
//           </div>
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-2">Examination Findings *</label>
//           <textarea
//             name="examination_findings"
//             value={formData.examination_findings || ""}
//             onChange={handleInputChange}
//             required
//             rows={3}
//             className="w-full border px-3 py-2 rounded"
//           />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-2">Primary Diagnosis *</label>
//             <input
//               type="text"
//               name="diagnosis"
//               value={formData.diagnosis || ""}
//               onChange={handleInputChange}
//               required
//               className="w-full border px-3 py-2 rounded"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-2">Differential Diagnosis</label>
//             {formData.differential_diagnosis?.map((diag, index) => (
//               <div key={index} className="flex gap-2 mb-2">
//                 <input
//                   type="text"
//                   value={diag}
//                   onChange={(e) => handleDifferentialDiagnosisChange(index, e.target.value)}
//                   className="flex-1 border px-3 py-2 rounded"
//                 />
//                 {formData.differential_diagnosis!.length > 1 && (
//                   <button type="button" onClick={() => removeDifferentialDiagnosis(index)} className="text-red-600">
//                     Remove
//                   </button>
//                 )}
//               </div>
//             ))}
//             <button type="button" onClick={addDifferentialDiagnosis} className="text-blue-600">
//               + Add
//             </button>
//           </div>
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-2">Treatment Plan *</label>
//           <textarea
//             name="treatment_plan"
//             value={formData.treatment_plan || ""}
//             onChange={handleInputChange}
//             required
//             rows={3}
//             className="w-full border px-3 py-2 rounded"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-2">Prescription</label>
//           <textarea
//             name="prescription"
//             value={formData.prescription || ""}
//             onChange={handleInputChange}
//             rows={3}
//             className="w-full border px-3 py-2 rounded"
//           />
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-2">Follow-up Date</label>
//             <input
//               type="date"
//               name="follow_up_date"
//               value={formData.follow_up_date || ""}
//               onChange={handleInputChange}
//               min={new Date().toISOString().split("T")[0]}
//               className="w-full border px-3 py-2 rounded"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-2">Follow-up Instructions</label>
//             <input
//               type="text"
//               name="follow_up_instructions"
//               value={formData.follow_up_instructions || ""}
//               onChange={handleInputChange}
//               className="w-full border px-3 py-2 rounded"
//             />
//           </div>
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-2">Additional Notes</label>
//           <textarea
//             name="notes"
//             value={formData.notes || ""}
//             onChange={handleInputChange}
//             rows={4}
//             className="w-full border px-3 py-2 rounded"
//           />
//         </div>
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded"
//           >
//             {isLoading ? "Saving..." : existingRecord ? "Update Record" : "Create Record"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }