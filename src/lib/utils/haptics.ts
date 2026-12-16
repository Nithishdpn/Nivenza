/**
 * Triggers a subtle two-pulse success haptic pattern on mobile devices
 * that support the Web Vibration API. Fails silently elsewhere.
 */
export function triggerSuccessHaptic(): void {
  try {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.vibrate === "function"
    ) {
      navigator.vibrate([18, 40, 28]);
    }
  } catch {
    // Ignore environments where vibration is blocked or unsupported
  }
}
