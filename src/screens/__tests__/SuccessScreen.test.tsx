import React from "react";

import { render } from "@testing-library/react-native";

import { SuccessScreen } from "../SuccessScreen";

describe("SuccessScreen", () => {
  it("renders success message", () => {
    const { getByText } = render(
      <SuccessScreen />,
    );

    expect(
      getByText("OTP Verified 🎉"),
    ).toBeTruthy();
  });
});