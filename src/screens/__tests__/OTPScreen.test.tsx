import React from "react";

import {
  fireEvent,
  render,
  waitFor,
} from "@testing-library/react-native";

import { Alert } from "react-native";

import { OTPScreen } from "../OTPScreen";

import { verifyOtpApi } from "../../services/auth.service";

jest.mock("../../services/auth.service");

jest.mock("../../hooks/useOtp", () => ({
  useOtp: jest.fn(),
}));

jest.mock("../../hooks/useOtpTimer", () => ({
  useOtpTimer: jest.fn(),
}));

jest.mock(
  "../../components/OTPInput/OTPInput",
  () => {
    const React = require("react");

    const { TextInput } = require("react-native");

    return {
      OTPInput: React.forwardRef(
        (
          { value, onChange }: any,
        ) => (
          <TextInput
            testID="otp-input"
            value={value}
            onChangeText={onChange}
          />
        ),
      ),
    };
  },
);

jest.mock("@react-navigation/native", () => ({
  useFocusEffect: (callback: any) => callback(),
}));

import { useOtp } from "../../hooks/useOtp";

import { useOtpTimer } from "../../hooks/useOtpTimer";

describe("OTPScreen", () => {
  const mockNavigation = {
    push: jest.fn(),
  };

  const mockClearOtp = jest.fn();

  const mockRestart = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useOtp as jest.Mock).mockReturnValue({
      otp: "1234",
      setOtp: jest.fn(),
      isComplete: true,
      clearOtp: mockClearOtp,
    });

    (useOtpTimer as jest.Mock).mockReturnValue({
      timer: 30,
      canResend: false,
      restart: mockRestart,
    });
  });

  it("renders screen correctly", () => {
    const { getByText } = render(
      <OTPScreen
        navigation={mockNavigation}
      />,
    );

    expect(
      getByText("OTP Verification"),
    ).toBeTruthy();

    expect(
      getByText(/Enter the verification code/i),
    ).toBeTruthy();
  });

  it("renders resend timer", () => {
    const { getByText } = render(
      <OTPScreen
        navigation={mockNavigation}
      />,
    );

    expect(
      getByText("Resend in 30s"),
    ).toBeTruthy();
  });

  it("calls verify api and navigates on success", async () => {
    (
      verifyOtpApi as jest.Mock
    ).mockResolvedValue({
      success: true,
    });

    const { getByText } = render(
      <OTPScreen
        navigation={mockNavigation}
      />,
    );

    fireEvent.press(getByText("Verify"));

    await waitFor(() => {
      expect(
        verifyOtpApi,
      ).toHaveBeenCalledWith("1234");

      expect(
        mockNavigation.push,
      ).toHaveBeenCalledWith(
        "Success",
      );

      expect(
        mockClearOtp,
      ).toHaveBeenCalled();
    });
  });

  it("shows error on failed verification", async () => {
    (
      verifyOtpApi as jest.Mock
    ).mockRejectedValue({
      message: "Invalid OTP",
    });

    const { getByText } = render(
      <OTPScreen
        navigation={mockNavigation}
      />,
    );

    fireEvent.press(getByText("Verify"));

    await waitFor(() => {
      expect(
        getByText("Invalid OTP"),
      ).toBeTruthy();
    });

    expect(mockClearOtp).toHaveBeenCalled();
  });

 it("does not call verify api when otp is incomplete", () => {
  (useOtp as jest.Mock).mockReturnValue({
    otp: "",
    setOtp: jest.fn(),
    isComplete: false,
    clearOtp: mockClearOtp,
  });

  const { getByTestId } = render(
    <OTPScreen navigation={mockNavigation} />,
  );

  fireEvent.press(
    getByTestId("verify-button"),
  );

  expect(
    verifyOtpApi,
  ).not.toHaveBeenCalled();
});

  it("shows resend button when timer completed", () => {
    (useOtpTimer as jest.Mock).mockReturnValue({
      timer: 0,
      canResend: true,
      restart: mockRestart,
    });

    const { getByText } = render(
      <OTPScreen
        navigation={mockNavigation}
      />,
    );

    expect(
      getByText("Resend"),
    ).toBeTruthy();
  });

  it("handles resend otp", async () => {
    jest.spyOn(Alert, "alert");

    jest.useFakeTimers();

    (useOtpTimer as jest.Mock).mockReturnValue({
      timer: 0,
      canResend: true,
      restart: mockRestart,
    });

    const { getByText } = render(
      <OTPScreen
        navigation={mockNavigation}
      />,
    );

    fireEvent.press(getByText("Resend"));

    jest.advanceTimersByTime(1500);

    await waitFor(() => {
      expect(
        mockRestart,
      ).toHaveBeenCalled();

      expect(Alert.alert).toHaveBeenCalledWith(
        "Success",
        "OTP Sent Again",
      );
    });

    jest.useRealTimers();
  });
});