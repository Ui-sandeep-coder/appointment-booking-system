// import { useState, useEffect } from "react";
// import { toast } from "react-toastify";

// interface LabTest {
//   id: string;
//   medical_record_id: string;
//   patient_id: number;
//   doctor_id: string;
//   test_name: string;
//   test_date: string;
//   status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
//   results: string;
//   normal_range: string;
//   interpretation: string;
//   created_at: string;
// }

// interface LabTestListProps {
//   patientId?: number;
//   doctorId?: string;
//   userRole: string;
// }

// const LabTestList = ({ patientId, doctorId, userRole }: LabTestListProps) => {
//   const [labTests, setLabTests] = useState<LabTest[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [isCreating, setIsCreating] = useState(false);
//   const [formData, setFormData] = useState<Partial<LabTest>>({
//     test_name: '',
//     test_date: new Date().toISOString().split('T')[0],
//     status: 'Pending',
//     results: '',
//     normal_range: '',
//     interpretation: ''
//   });

//   useEffect(() => {
//     fetchLabTests();
//   }, [patientId, doctorId]);

//   const fetchLabTests = async () => {
//     try {
//       setLoading(true);
//       let url = 'http://localhost:8000/lab_tests';
      
//       if (patientId) {
//         url += `?patient_id=${patientId}`;
//       } else if (doctorId) {
//         url += `?doctor_id=${doctorId}`;
//       }
      
//       const response = await fetch(url);
//       if (!response.ok) {
//         throw new Error('Failed to fetch lab tests');
//       }
      
//       const data = await response.json();
//       setLabTests(data);
//     } catch (error) {
//       console.error('Error fetching lab tests:', error);
//       toast.error('Failed to fetch lab tests');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!formData.test_name) {
//       toast.error('Please enter a test name');
//       return;
//     }

//     try {
//       const submitData = {
//         ...formData,
//         patient_id: patientId || 0,
//         doctor_id: doctorId || '',
//         created_at: new Date().toISOString()
//       };

//       const response = await fetch('http://localhost:8000/lab_tests', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(submitData)
//       });

//       if (response.ok) {
//         toast.success('Lab test created successfully');
//         setIsCreating(false);
//         setFormData({
//           test_name: '',
//           test_date: new Date().toISOString().split('T')[0],
//           status: 'Pending',
//           results: '',
//           normal_range: '',
//           interpretation: ''
//         });
//         fetchLabTests();
//       } else {
//         toast.error('Failed to create lab test');
//       }
//     } catch (error) {
//       console.error('Error creating lab test:', error);
//       toast.error('An error occurred');
//     }
//   };

//   const updateLabTestStatus = async (testId: string, newStatus: LabTest['status']) => {
//     try {
//       const response = await fetch(`http://localhost:8000/lab_tests/${testId}`, {
//         method: 'PATCH',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ status: newStatus })
//       });

//       if (response.ok) {
//         toast.success('Lab test status updated');
//         fetchLabTests();
//       } else {
//         toast.error('Failed to update lab test status');
//       }
//     } catch (error) {
//       console.error('Error updating lab test:', error);
//       toast.error('An error occurred');
//     }
//   };

//   const updateLabTestResults = async (testId: string, results: string, interpretation: string) => {
//     try {
//       const response = await fetch(`http://localhost:8000/lab_tests/${testId}`, {
//         method: 'PATCH',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ 
//           results, 
//           interpretation,
//           status: 'Completed'
//         })
//       });

//       if (response.ok) {
//         toast.success('Lab test results updated');
//         fetchLabTests();
//       } else {
//         toast.error('Failed to update lab test results');
//       }
//     } catch (error) {
//       console.error('Error updating lab test results:', error);
//       toast.error('An error occurred');
//     }
//   };

//   if (loading) {
//     return <div className="text-center py-4">Loading lab tests...</div>;
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-xl font-semibold">Lab Tests</h2>
//         {userRole === 'Doctor' && (
//           <button
//             onClick={() => setIsCreating(!isCreating)}
//             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//           >
//             {isCreating ? 'Cancel' : 'New Lab Test'}
//           </button>
//         )}
//       </div>

//       {/* Create Lab Test Form */}
//       {isCreating && (
//         <div className="bg-white p-6 rounded-lg shadow border">
//           <h3 className="text-lg font-medium mb-4">Create New Lab Test</h3>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Test Name *</label>
//                 <input
//                   type="text"
//                   name="test_name"
//                   value={formData.test_name || ''}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                   placeholder="e.g., Blood Test, ECG, X-Ray"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Test Date</label>
//                 <input
//                   type="date"
//                   name="test_date"
//                   value={formData.test_date || ''}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
//               <select
//                 name="status"
//                 value={formData.status || 'Pending'}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//               >
//                 <option value="Pending">Pending</option>
//                 <option value="In Progress">In Progress</option>
//                 <option value="Completed">Completed</option>
//                 <option value="Cancelled">Cancelled</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Normal Range</label>
//               <input
//                 type="text"
//                 name="normal_range"
//                 value={formData.normal_range || ''}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                 placeholder="e.g., 70-100 mg/dL"
//               />
//             </div>

//             <div className="flex justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={() => setIsCreating(false)}
//                 className="px-4 py-2 text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 Create Lab Test
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Lab Tests List */}
//       {labTests.length === 0 ? (
//         <div className="text-center py-8">
//           <p className="text-gray-500">No lab tests found.</p>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {labTests.map((test) => (
//             <div key={test.id} className="bg-white p-4 rounded-lg shadow border">
//               <div className="flex justify-between items-start mb-3">
//                 <div>
//                   <h3 className="font-medium">{test.test_name}</h3>
//                   <p className="text-sm text-gray-600">
//                     Date: {new Date(test.test_date).toLocaleDateString()}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                     test.status === 'Completed' ? 'bg-green-100 text-green-800' :
//                     test.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
//                     test.status === 'Pending' ? 'bg-blue-100 text-blue-800' :
//                     'bg-red-100 text-red-800'
//                   }`}>
//                     {test.status}
//                   </span>
//                   {userRole === 'Doctor' && test.status !== 'Completed' && test.status !== 'Cancelled' && (
//                     <div className="flex gap-1">
//                       <button
//                         onClick={() => updateLabTestStatus(test.id, 'In Progress')}
//                         className="px-2 py-1 text-xs bg-yellow-500 text-white rounded hover:bg-yellow-600"
//                       >
//                         Start
//                       </button>
//                       <button
//                         onClick={() => updateLabTestStatus(test.id, 'Cancelled')}
//                         className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {test.results && (
//                 <div className="space-y-2 mt-3">
//                   <div className="bg-gray-50 p-3 rounded">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//                       <div>
//                         <strong>Results:</strong>
//                         <p className="mt-1">{test.results}</p>
//                       </div>
//                       <div>
//                         <strong>Normal Range:</strong>
//                         <p className="mt-1">{test.normal_range || 'Not specified'}</p>
//                       </div>
//                     </div>
//                     {test.interpretation && (
//                       <div className="mt-3">
//                         <strong>Interpretation:</strong>
//                         <p className="mt-1">{test.interpretation}</p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {/* Add Results Form for Doctors */}
//               {userRole === 'Doctor' && test.status === 'In Progress' && (
//                 <div className="mt-4 p-3 bg-blue-50 rounded border">
//                   <h4 className="font-medium mb-2">Add Test Results</h4>
//                   <div className="space-y-3">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Results</label>
//                       <textarea
//                         name="results"
//                         value={formData.results || ''}
//                         onChange={handleInputChange}
//                         rows={2}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                         placeholder="Enter test results..."
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Interpretation</label>
//                       <textarea
//                         name="interpretation"
//                         value={formData.interpretation || ''}
//                         onChange={handleInputChange}
//                         rows={2}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md"
//                         placeholder="Enter interpretation of results..."
//                       />
//                     </div>
//                     <button
//                       onClick={() => updateLabTestResults(test.id, formData.results || '', formData.interpretation || '')}
//                       className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
//                     >
//                       Complete Test
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default LabTestList; 