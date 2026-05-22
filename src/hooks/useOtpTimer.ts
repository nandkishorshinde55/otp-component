import { useEffect, useState } from "react";

export const useOtpTimer = (initialTime: number) => {
  const [timer, setTimer] = useState(initialTime);

useEffect(() => {
  if (timer <= 0) return;

  const interval = setInterval(() => {
    setTimer((prev) => {
      if (prev <= 1) {
        clearInterval(interval);
        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [timer]);

  const restart = () => {
    setTimer(initialTime);
  };

  return {
    timer,
    canResend: timer === 0,
    restart,
  };
};
