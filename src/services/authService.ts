export const authService = {
  login: async (phoneNumber: string) => {
    console.log("OTP sending to:", phoneNumber);
    return { success: true };
  },
  verifyOTP: async (code: string) => {
    return { user: { id: "me", name: "User" }, token: "fake-token" };
  },
};
