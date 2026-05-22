import { MOCK_OTP } from "../constants/otp";
import { delay } from "../utils/delay";

export const verifyOtpApi = async (otp: string) => {
  await delay(2000);

  if (otp === MOCK_OTP) {
    return {
      success: true,
    };
  }

  throw new Error("Invalid OTP");
};
