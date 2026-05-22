import { useState } from "react";

export const useOtp = (length: number) => {
  const [otp, setOtp] = useState("");

  const isComplete = otp.length === length;

  const clearOtp = () => setOtp("");

  return {
    otp,
    setOtp,
    isComplete,
    clearOtp,
  };
};
