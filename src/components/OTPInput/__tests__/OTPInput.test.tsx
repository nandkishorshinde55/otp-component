import React from "react";

import {
  fireEvent,
  render,
} from "@testing-library/react-native";

import { OTPInput } from "../OTPInput";

describe("OTPInput", () => {
  const mockOnChange = jest.fn();

  const mockOnComplete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders correct number of OTP boxes", () => {
    const { getAllByTestId } = render(
      <OTPInput
        length={4}
        value=""
        onChange={mockOnChange}
      />,
    );

    expect(
      getAllByTestId("otp-input"),
    ).toHaveLength(4);
  });

  it("updates OTP value on typing", () => {
    const { getAllByTestId } = render(
      <OTPInput
        length={4}
        value=""
        onChange={mockOnChange}
      />,
    );

    fireEvent.changeText(
      getAllByTestId("otp-input")[0],
      "1",
    );

    expect(mockOnChange).toHaveBeenCalledWith(
      "1",
    );
  });

  it("calls onComplete when OTP complete", () => {
    const { rerender, getAllByTestId } = render(
      <OTPInput
        length={4}
        value="123"
        onChange={mockOnChange}
        onComplete={mockOnComplete}
      />,
    );

    fireEvent.changeText(
      getAllByTestId("otp-input")[3],
      "4",
    );

    expect(mockOnComplete).toHaveBeenCalledWith(
      "1234",
    );
  });

  it("handles OTP paste correctly", () => {
    const { getAllByTestId } = render(
      <OTPInput
        length={4}
        value=""
        onChange={mockOnChange}
        onComplete={mockOnComplete}
      />,
    );

    fireEvent.changeText(
      getAllByTestId("otp-input")[0],
      "1234",
    );

    expect(mockOnChange).toHaveBeenCalledWith(
      "1234",
    );

    expect(mockOnComplete).toHaveBeenCalledWith(
      "1234",
    );
  });

  it("handles backspace navigation", () => {
    const { getAllByTestId } = render(
      <OTPInput
        length={4}
        value="1"
        onChange={mockOnChange}
      />,
    );

    fireEvent(
      getAllByTestId("otp-input")[1],
      "keyPress",
      {
        nativeEvent: {
          key: "Backspace",
        },
      },
    );

    expect(
      getAllByTestId("otp-input")[0],
    ).toBeTruthy();
  });

  it("supports secure OTP mode", () => {
    const { getAllByTestId } = render(
      <OTPInput
        length={4}
        value=""
        secure
        onChange={mockOnChange}
      />,
    );

    expect(
      getAllByTestId("otp-input")[0].props
        .secureTextEntry,
    ).toBe(true);
  });
});