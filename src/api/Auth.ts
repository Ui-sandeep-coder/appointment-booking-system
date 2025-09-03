import { generateMockToken } from "../utils/token";
import bcrypt from "bcryptjs";

const fetchUserFromEndpoint = async (endpoint: string, email: string) => {
  const res = await fetch(`http://localhost:8000/${endpoint}?email=${email}`);
  const data = await res.json();
  return data.length > 0 ? data[0] : null;
};

export const loginUser = async (data: { email: string; password: string }) => {
  let user = await fetchUserFromEndpoint("users", data.email);
  let role = "Patient";

  if (!user) {
    user = await fetchUserFromEndpoint("doctors", data.email);
    role = "Doctor";
  }

  if (!user) {
    throw new Error("User not found");
  }

  // if (user.password !== data.password) {
  //   throw new Error("Invalid password");
  // }
  debugger;
  
   const passwordMatch = await bcrypt.compare(data.password, user.password);

  if (!passwordMatch) {
    throw new Error("Invalid password");
  }

  const accessToken = generateMockToken({ id: user.id, role }, "15m");
  const refreshToken = generateMockToken({ id: user.id }, "7d");

  return {
    user: { ...user, role },
    accessToken,
    refreshToken
  };
};



