import { act, renderHook } from "@testing-library/react-native";

import { useOtpTimer } from "../useOtpTimer";

describe("useOtpTimer", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it("should initialize with initial timer", () => {
    const { result } = renderHook(() =>
      useOtpTimer(60),
    );

    expect(result.current.timer).toBe(60);
    expect(result.current.canResend).toBe(false);
  });

  it("should decrease timer every second", () => {
    const { result } = renderHook(() =>
      useOtpTimer(60),
    );

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current.timer).toBe(59);
  });

  it("should enable resend when timer reaches 0", () => {
    const { result } = renderHook(() =>
      useOtpTimer(2),
    );

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.timer).toBe(0);
    expect(result.current.canResend).toBe(true);
  });

  it("should restart timer", () => {
    const { result } = renderHook(() =>
      useOtpTimer(60),
    );

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(result.current.timer).toBe(55);

    act(() => {
      result.current.restart();
    });

    expect(result.current.timer).toBe(60);
    expect(result.current.canResend).toBe(false);
  });

  it("should stop timer at 0", () => {
    const { result } = renderHook(() =>
      useOtpTimer(1),
    );

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(result.current.timer).toBe(0);
    expect(result.current.canResend).toBe(true);
  });
});