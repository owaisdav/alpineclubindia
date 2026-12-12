import Image from "next/image";
import { cn } from "@/lib/utils";

interface FacebookIconProps {
  className?: string;
  size?: number;
}

/**
 * Flaticon Facebook icon (ID: 5968764).
 */
export function FacebookIcon({ className, size = 36 }: FacebookIconProps) {
  return (
    <Image
      src="/images/icons/facebook.png"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={cn("object-contain", className)}
    />
  );
}
