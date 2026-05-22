import React from "react";

import { render, fireEvent } from "@testing-library/react-native";

import { OTPBox } from "../OTPBox";

describe("OTPBox", () => {
  const mockOnChangeText = jest.fn();

  const mockOnKeyPress = jest.fn();

  const defaultProps = {
    value: "",
    isFocused: false,
    inputRef: jest.fn(),
    onChangeText: mockOnChangeText,
    onKeyPress: mockOnKeyPress,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders correctly", () => {
    const { getByTestId } = render(
      <OTPBox {...defaultProps} />,
    );

    expect(getByTestId("otp-input")).toBeTruthy();
  });

  it("renders value correctly", () => {
    const { getByDisplayValue } = render(
      <OTPBox
        {...defaultProps}
        value="1"
      />,
    );

    expect(getByDisplayValue("1")).toBeTruthy();
  });

  it("calls onChangeText when typing", () => {
    const { getByTestId } = render(
      <OTPBox {...defaultProps} />,
    );

    fireEvent.changeText(
      getByTestId("otp-input"),
      "5",
    );

    expect(mockOnChangeText).toHaveBeenCalledWith(
      "5",
    );
  });

  it("calls onKeyPress when key pressed", () => {
    const { getByTestId } = render(
      <OTPBox {...defaultProps} />,
    );

    fireEvent(getByTestId("otp-input"), "keyPress", {
      nativeEvent: {
        key: "Backspace",
      },
    });

    expect(mockOnKeyPress).toHaveBeenCalledWith(
      "Backspace",
    );
  });

  it("enables secure text entry", () => {
    const { getByTestId } = render(
      <OTPBox
        {...defaultProps}
        secure
      />,
    );

    expect(
      getByTestId("otp-input").props.secureTextEntry,
    ).toBe(true);
  });

  it("applies autofocus", () => {
    const { getByTestId } = render(
      <OTPBox
        {...defaultProps}
        autoFocus
      />,
    );

    expect(
      getByTestId("otp-input").props.autoFocus,
    ).toBe(true);
  });
});