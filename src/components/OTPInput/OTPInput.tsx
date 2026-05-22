import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { View } from "react-native";

import { OTPBox } from "./OTPBox";

interface Props {
  length: number;
  value: string;
  secure?: boolean;
  error?: boolean;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
}

export interface OTPInputRef {
  focus: () => void;
}

export const OTPInput = forwardRef<OTPInputRef, Props>(
  ({ length, value, secure, error, onChange, onComplete }, ref) => {
    const inputRefs = useRef<any[]>([]);

    useImperativeHandle(ref, () => ({
      focus: () => {
        inputRefs.current[0]?.focus();
        setFocusedIndex(0);
      },
    }));

    const [focusedIndex, setFocusedIndex] = useState(0);

    const handleChange = (text: string, index: number) => {
      if (text.length > 1) {
        const pastedOtp = text.slice(0, length).split("");

        const finalOtp = pastedOtp.join("");

        onChange(finalOtp);

        if (finalOtp.length === length) {
          onComplete?.(finalOtp);
        }

        return;
      }

      const otpArray = value.split("");

      otpArray[index] = text;

      const updatedOtp = otpArray.join("");

      onChange(updatedOtp);

      if (text && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
        setFocusedIndex(index + 1);
      }

      if (updatedOtp.length === length) {
        onComplete?.(updatedOtp);
      }
    };

    const handleKeyPress = (key: string, index: number) => {
      if (key === "Backspace" && !value[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        setFocusedIndex(index - 1);
      }
    };

    return (
      <View className="flex-row justify-between">
        {Array(length)
          .fill(0)
          .map((_, index) => (
            <OTPBox
              key={index}
              value={value[index] || ""}
              secure={secure}
              error={error}
              autoFocus={index === 0}
              isFocused={focusedIndex === index}
              inputRef={(ref: any) => (inputRefs.current[index] = ref)}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(key) => handleKeyPress(key, index)}
            />
          ))}
      </View>
    );
  },
);
