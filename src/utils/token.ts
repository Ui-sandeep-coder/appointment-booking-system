
export const generateMockToken = (payload: object, expiresIn: string = "15m") => {
  const header = {
    alg: "HS256",
    typ: "JWT",
  };

  const base64Encode = (obj: object) =>
    btoa(JSON.stringify(obj)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

  const headerEncoded = base64Encode(header);
  const payloadEncoded = base64Encode({ ...payload, exp: Date.now() + 1000 * 60 * 15 });

  const signature = "mock-signature"; // You can hash it if needed

  return `${headerEncoded}.${payloadEncoded}.${signature}`;
};
export const generateMockAccessToken = (user: any) => {
  return generateMockToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });
};