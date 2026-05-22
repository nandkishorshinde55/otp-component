import { MOCK_OTP } from "../../constants/otp";

import { verifyOtpApi } from "../auth.service";

jest.mock("../../utils/delay", () => ({
  delay: jest.fn(() => Promise.resolve()),
}));

describe("verifyOtpApi", () => {
  it("should return success for valid otp", async () => {
    const response = await verifyOtpApi(
      MOCK_OTP,
    );

    expect(response).toEqual({
      success: true,
    });
  });

  it("should throw error for invalid otp", async () => {
    await expect(
      verifyOtpApi("0000"),
    ).rejects.toThrow("Invalid OTP");
  });

  it("should call delay before verification", async () => {
    const { delay } = require("../../utils/delay");

    await verifyOtpApi(MOCK_OTP);

    expect(delay).toHaveBeenCalledWith(
      2000,
    );
  });
});