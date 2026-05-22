import { act, renderHook } from "@testing-library/react-native";

import { useOtp } from "../useOtp";

describe("useOtp", () => {
  it("should initialize with empty otp", () => {
    const { result } = renderHook(() => useOtp(4));

    expect(result.current.otp).toBe("");
    expect(result.current.isComplete).toBe(false);
  });

  it("should update otp correctly", () => {
    const { result } = renderHook(() => useOtp(4));

    act(() => {
      result.current.setOtp("12");
    });

    expect(result.current.otp).toBe("12");
    expect(result.current.isComplete).toBe(false);
  });

  it("should set isComplete true when otp length matches", () => {
    const { result } = renderHook(() => useOtp(4));

    act(() => {
      result.current.setOtp("1234");
    });

    expect(result.current.otp).toBe("1234");
    expect(result.current.isComplete).toBe(true);
  });

  it("should clear otp", () => {
    const { result } = renderHook(() => useOtp(4));

    act(() => {
      result.current.setOtp("1234");
    });

    expect(result.current.otp).toBe("1234");

    act(() => {
      result.current.clearOtp();
    });

    expect(result.current.otp).toBe("");
    expect(result.current.isComplete).toBe(false);
  });
});