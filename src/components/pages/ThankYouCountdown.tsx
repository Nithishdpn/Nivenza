"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export function ThankYouCountdown() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(10);
  const hasRedirectedRef = useRef(false);

  const isComplete = seconds <= 0;

  useEffect(() => {
    if (isComplete) {
      return;
    }

    const interval = window.setInterval(() => {
      setSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isComplete]);

  useEffect(() => {
    if (!isComplete || hasRedirectedRef.current) {
      return;
    }

    hasRedirectedRef.current = true;
    router.push("/");
  }, [isComplete, router]);

  return (
    <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
      Redirecting to homepage in{" "}
      <span className="font-semibold text-blue-600 dark:text-blue-400">
        {seconds}
      </span>{" "}
      {seconds === 1 ? "second" : "seconds"}...
    </p>
  );
}
