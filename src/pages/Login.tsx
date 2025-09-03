import "../App.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "../validation/LoginSchema";

import { useState } from "react";
import { loginUser } from "../api/Auth";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (dataForm: LoginFormValues) => {
    setIsLoading(true);
    try {
      const data = await loginUser(dataForm);
      login(data.user, data.accessToken, data.refreshToken);
      toast.success("Login successful!");
      // Redirect based on role
      if (data.user.role === "Patient") {
        navigate("/patient-dashboard");
      } else if (data.user.role === "Doctor") {
        navigate("/doctor-dashboard");
      } else {
        navigate("/");
      }
    } catch (error: unknown) {
      console.error("Login failed:", error);
      toast.error("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="hidden lg:flex items-center justify-center flex-1 bg-white text-black">
        <div className="w-full h-full flex items-center justify-center">
          <svg width="100%" height="auto" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#1e40af", stopOpacity: 1 }} />
                </linearGradient>
                <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#ef4444", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#dc2626", stopOpacity: 1 }} />
                </linearGradient>
                <linearGradient id="backgroundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#f8fafc", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#e2e8f0", stopOpacity: 1 }} />
                </linearGradient>
              </defs>

              <rect width="400" height="300" fill="url(#fff)" />

              {/* Decorative Icons */}
              <g opacity="0.03">
                <path d="M50 50h6v15h-6zm-3 4.5h12v6h-12z" fill="#3b82f6" />
                <path d="M350 60h6v15h-6zm-3 4.5h12v6h-12z" fill="#ef4444" />
                <path d="M80 220h6v15h-6zm-3 4.5h12v6h-12z" fill="#10b981" />
              </g>

              {/* Hospital Building */}
              <rect x="130" y="120" width="140" height="120" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" rx="12" />
              <rect x="192" y="95" width="16" height="6" fill="url(#redGradient)" rx="3" />
              <rect x="195" y="86" width="10" height="24" fill="url(#redGradient)" rx="3" />

              {/* Windows */}
              {[145, 170, 215, 240].map((x, i) => (
                <rect key={`win1-${i}`} x={x} y="140" width="15" height="15" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
              ))}
              {[145, 170, 215, 240].map((x, i) => (
                <rect key={`win2-${i}`} x={x} y="165" width="15" height="15" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
              ))}

              {/* Door */}
              <rect x="185" y="200" width="30" height="40" fill="#f1f5f9" stroke="#64748b" strokeWidth="1" rx="15" />
              <circle cx="205" cy="220" r="2" fill="#64748b" />

              {/* Doctor Icon */}
              <g transform="translate(300, 80)">
                <circle cx="0" cy="20" r="30" fill="url(#blueGradient)" opacity="0.9" />
                <circle cx="0" cy="12" r="8" fill="#ffffff" />
                <path d="M0 25c-12 0-22 6-22 12v8h44v-8c0-6-10-12-22-12z" fill="#ffffff" />
                <circle cx="20" cy="5" r="8" fill="#10b981" />
                <path d="M16 5h8M20 1v8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Login Form */}
              <g transform="translate(50, 100)">
                <rect x="0" y="0" width="60" height="40" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" rx="6" />
                <rect x="8" y="8" width="15" height="12" fill="#e5e7eb" rx="2" />
                <rect x="28" y="8" width="24" height="3" fill="#94a3b8" rx="1" />
                <rect x="28" y="14" width="20" height="3" fill="#cbd5e1" rx="1" />
                <rect x="8" y="25" width="44" height="2" fill="#e2e8f0" rx="1" />
                <rect x="8" y="30" width="35" height="2" fill="#f1f5f9" rx="1" />
                <rect x="50" y="28" width="6" height="2" fill="#ef4444" rx="1" />
                <rect x="52" y="26" width="2" height="6" fill="#ef4444" rx="1" />
              </g>

              {/* Lock Icon */}
              <g transform="translate(70, 200)">
                <rect x="0" y="8" width="20" height="25" fill="url(#blueGradient)" rx="4" />
                <path d="M5 8v-6c0-4 2.5-6 5-6s5 2 5 6v6" fill="none" stroke="url(#blueGradient)" strokeWidth="2" />
                <circle cx="10" cy="20" r="3" fill="#ffffff" />
                <rect x="8" y="23" width="4" height="6" fill="#ffffff" rx="1" />
              </g>

              {/* Patient Card */}
              <g transform="translate(310, 200)">
                <rect x="0" y="0" width="25" height="35" fill="#1f2937" rx="4" />
                <rect x="3" y="5" width="19" height="3" fill="#10b981" rx="1" />
                <rect x="5" y="12" width="15" height="15" fill="#374151" stroke="#6b7280" strokeWidth="1" rx="2" />
                <circle cx="12.5" cy="19.5" r="2" fill="#10b981" />
                <rect x="8" y="30" width="9" height="2" fill="#4b5563" rx="1" />
              </g>

              {/* Login Button */}
              <g transform="translate(320, 120)">
                <rect x="0" y="5" width="35" height="40" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                <rect x="0" y="5" width="35" height="12" fill="url(#blueGradient)" rx="4" />
                <rect x="6" y="2" width="2" height="8" fill="#64748b" rx="1" />
                <rect x="27" y="2" width="2" height="8" fill="#64748b" rx="1" />
                <circle cx="8" cy="25" r="2" fill="#ef4444" />
                <circle cx="15" cy="25" r="1.5" fill="#cbd5e1" />
                <circle cx="22" cy="25" r="1.5" fill="#cbd5e1" />
                <circle cx="29" cy="25" r="1.5" fill="#cbd5e1" />
                <circle cx="8" cy="32" r="1.5" fill="#cbd5e1" />
                <circle cx="15" cy="32" r="2" fill="#10b981" />
                <circle cx="22" cy="32" r="1.5" fill="#cbd5e1" />
                <circle cx="29" cy="32" r="1.5" fill="#cbd5e1" />
                <text x="17.5" y="42" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="4" fill="#64748b">LOGIN</text>
              </g>

              {/* Connectors */}
              <path d="M90 120 L130 140" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" opacity="0.4" />
              <path d="M270 140 L300 100" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" opacity="0.4" />
              <path d="M270 180 L310 200" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" opacity="0.4" />
              <path d="M130 200 L90 220" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" opacity="0.4" />

              {/* Text */}
              <text x="200" y="40" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fill="#1e293b">
                Patient Access Portal
              </text>
              <text x="200" y="60" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fill="#64748b">
                Secure Login • Medical Records • Appointment Booking
              </text>
              <text x="200" y="270" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fill="#475569">
                Welcome Back • Your Healthcare Journey Continues Here
              </text>
            </svg>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 bg-white p-8 lg:p-24 shadow-lg min-h-screen">
        <h1 className="text-3xl font-bold mb-6 text-black text-center">
          Login
        </h1> 
        
        <form className="w-full max-w-md space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...register("email")}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              {...register("password")}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Logging In...' : 'Login'}
          </button>
        </form>
        <div className="mt-4 text-gray-600 text-center">
          <p>
            Don't have an account?{" "}
            <a href="/register" className="text-black hover:underline">
              Sign up here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
