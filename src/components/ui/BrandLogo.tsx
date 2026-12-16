import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  className = "h-9 w-auto",
  priority = false,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      aria-label="PJN Technologies Home"
    >
      <Image
        src="/assets/logo-light.png"
        alt="PJN Technologies — Innovating Beyond Code"
        width={399}
        height={115}
        priority={priority}
        className={`block dark:hidden object-contain ${className}`}
      />
      <Image
        src="/assets/logo-dark.png"
        alt="PJN Technologies — Innovating Beyond Code"
        width={399}
        height={115}
        priority={priority}
        className={`hidden dark:block object-contain ${className}`}
      />
    </Link>
  );
}
