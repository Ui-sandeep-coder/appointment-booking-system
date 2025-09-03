// import { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { useAuth } from "../hooks/useAuth";

// const Sidebar = () => {
//   const [isExpanded, setIsExpanded] = useState(true);
//   const navigate = useNavigate();
//   const { user, logout } = useAuth();

//   const handleLogout = () => {
//     logout();
//     toast.success("Logged out successfully");
//     navigate("/");
//   };

//   const navItemClass = ({ isActive }: { isActive: boolean }) =>
//     `flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
//       isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-blue-600 hover:text-white"
//     }`;

//   if (!user) return null;

//   return (
//     <div className="flex h-screen bg-gray-100">
//       <aside
//         className={`bg-gray-800 text-white transition-all duration-300 ease-in-out ${
//           isExpanded ? "w-64" : "w-20"
//         } flex flex-col`}
//       >
//         {/* Logo & Toggle */}
//         <div className="flex items-center justify-between px-4 py-4 bg-gray-900">
//           <div className="flex items-center">
//             <span className="text-2xl font-bold">🏥</span>
//             {isExpanded && <span className="ml-2 text-xl font-semibold">Hospital</span>}
//           </div>
//           <button
//             onClick={() => setIsExpanded(!isExpanded)}
//             className="text-gray-300 hover:text-white focus:outline-none cursor-pointer"
//           >
//             <svg
//               className={`w-6 h-6 transform transition-transform ${
//                 isExpanded ? "rotate-180" : "rotate-0"
//               }`}
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 px-2 py-4 space-y-2">
//           {/* Common Dashboard Link */}
//           <NavLink
//             to={user.role === "Doctor" ? "/doctor-dashboard" : "/patient-dashboard"}
//             className={navItemClass}
//           >
//             🏠 {isExpanded && <span className="ml-2">Dashboard</span>}
//           </NavLink>

//           {/* Patient-Specific Links */}
//           {user.role === "Patient" && (
//             <>
//               <NavLink to="/profile" className={navItemClass}>
//                 👤 {isExpanded && <span className="ml-2">Profile</span>}
//               </NavLink>
//               <NavLink to="/appointments" className={navItemClass}>
//                 📅 {isExpanded && <span className="ml-2">Appointments</span>}
//               </NavLink>
//               <NavLink to="/medical-records" className={navItemClass}>
//                 📋 {isExpanded && <span className="ml-2">Medical Records</span>}
//               </NavLink>
//             </>
//           )}

//           {/* Doctor-Specific Links */}
//           {user.role === "Doctor" && (
//             <>
//               <NavLink to="/appointments" className={navItemClass}>
//                 📅 {isExpanded && <span className="ml-2">Appointments</span>}
//               </NavLink>
//               <NavLink to="/patients" className={navItemClass}>
//                 👥 {isExpanded && <span className="ml-2">Patients</span>}
//               </NavLink>
//               <NavLink to="/reports" className={navItemClass}>
//                 📊 {isExpanded && <span className="ml-2">Reports</span>}
//               </NavLink>
//             </>
//           )}
//         </nav>

//         {/* Logout */}
//         <div className="px-4 py-4 border-t border-gray-700">
//           <button
//             onClick={handleLogout}
//             className="flex items-center w-full text-red-400 hover:text-red-600 cursor-pointer"
//           >
//             🔓 {isExpanded && <span className="ml-2">Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 p-6 overflow-y-auto">
//         {/* Your page content will be rendered here */}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
