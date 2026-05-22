import React from "react";
import { TextInput } from "react-native";

interface Props {
  value: string;
  isFocused: boolean;
  error?: boolean;
  secure?: boolean;
  inputRef: any;
  autoFocus?: boolean;
  onChangeText: (text: string) => void;
  onKeyPress: (key: string) => void;
}

export const OTPBox = ({
  value,
  isFocused,
  error,
  secure,
  inputRef,
  autoFocus,
  onChangeText,
  onKeyPress,
}: Props) => {
  return (
    <TextInput
      ref={inputRef}
      value={value}
      maxLength={1}
      autoFocus={autoFocus}
      secureTextEntry={secure}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      autoComplete="sms-otp"
      returnKeyType="done"
      accessibilityLabel="OTP Input"
      testID="otp-input"
      className={`
        w-[70px]
        h-[70px]
        border
        rounded-2xl
        text-center
        text-3xl
        font-bold
        text-black
        ${isFocused ? "border-black" : "border-gray-300"}
        ${error ? "border-red-500" : ""}
      `}
      onChangeText={onChangeText}
      onKeyPress={({ nativeEvent }) => onKeyPress(nativeEvent.key)}
    />
  );
};
