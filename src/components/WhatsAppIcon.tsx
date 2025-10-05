"use client";

import { cn } from "@/lib/utils";

interface WhatsAppIconProps {
  className?: string;
  size?: number;
}

export function WhatsAppIcon({ className, size = 24 }: WhatsAppIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("lucide lucide-whatsapp", className)}
      aria-label="WhatsApp"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M17 11v1c0 2.8-1.2 5.4-3.3 7.4l-.6 1.1-.7-1.2c-.8-1.4-1.3-3.1-1.3-4.9V11c0-2.8 1.2-5.4 3.3-7.4L14 3l.7 1.2c.8 1.4 1.3 3.1 1.3 4.9Z" />
    </svg>
  );
}