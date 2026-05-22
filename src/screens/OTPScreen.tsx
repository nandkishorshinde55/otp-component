import React, { useState, useCallback, useRef } from "react";

import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  InteractionManager,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useFocusEffect } from "@react-navigation/native";

import { OTPInput, OTPInputRef } from "../components/OTPInput/OTPInput";

import { OTP_LENGTH, RESEND_TIMER } from "../constants/otp";

import { useOtp } from "../hooks/useOtp";

import { useOtpTimer } from "../hooks/useOtpTimer";

import { verifyOtpApi } from "../services/auth.service";

export const OTPScreen = ({ navigation }: any) => {
  const { otp, setOtp, isComplete, clearOtp } = useOtp(OTP_LENGTH);

  const [loading, setLoading] = useState(false);

  const [resendLoading, setResendLoading] = useState(false);

  const [error, setError] = useState("");

  const { timer, canResend, restart } = useOtpTimer(RESEND_TIMER);

  const otpRef = useRef<OTPInputRef>(null);

  useFocusEffect(
    useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        otpRef.current?.focus();
      });

      return () => {
        task.cancel();
      };
    }, []),
  );

  const handleVerify = async () => {
    try {
      setLoading(true);
      setError("");
      Keyboard.dismiss();
      const response = await verifyOtpApi(otp);

      if (response.success) {
        navigation.push("Success");
        clearOtp();
      }
    } catch (err: any) {
      setError(err.message);
      clearOtp();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setResendLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      restart();

      Alert.alert("Success", "OTP Sent Again");
      otpRef.current?.focus();
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="flex-1"
        >
          <View className="flex-1 px-6 justify-center">
            <Text className="text-5xl font-bold text-black mb-5">
              OTP Verification
            </Text>
            <Text className="text-lg leading-8 text-gray-600 mb-10">
              Enter the verification code we just sent you on
              {"\n"}
              <Text className="font-bold text-black">example@gmail.com</Text>
            </Text>

            <OTPInput
              ref={otpRef}
              length={OTP_LENGTH}
              value={otp}
              error={!!error}
              onChange={setOtp}
            />

            {!!error && (
              <Text className="text-red-500 mt-4 text-base">{error}</Text>
            )}

            <TouchableOpacity
             testID="verify-button"
              disabled={!isComplete || loading}
              onPress={handleVerify}
              className={`
          h-14
          rounded-2xl
          items-center
          justify-center
          mt-10
          ${!isComplete || loading ? "bg-gray-400" : "bg-black"}
        `}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text className="text-white text-xl font-bold">Verify</Text>
              )}
            </TouchableOpacity>

            <View className="mt-8 flex-row items-center justify-center">
              <Text className="text-lg text-gray-700">
                Didn’t receive the code?{" "}
              </Text>

              {canResend ? (
                <TouchableOpacity
                  disabled={resendLoading}
                  onPress={handleResend}
                >
                  {resendLoading ? (
                    <ActivityIndicator />
                  ) : (
                    <Text className="text-lg font-bold text-black">Resend</Text>
                  )}
                </TouchableOpacity>
              ) : (
                <Text className="text-lg text-gray-600">
                  Resend in {timer}s
                </Text>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};
