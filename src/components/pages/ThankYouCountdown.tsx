"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function ThankYouCountdown() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(10);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          router.push("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [router]);

  return (
    <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
      Redirecting to homepage in{" "}
      <span className="font-semibold text-blue-600 dark:text-blue-400">
        {seconds}
      </span>{" "}
      seconds...
    </p>
  );
}
