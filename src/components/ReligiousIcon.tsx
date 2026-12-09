import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number | string };

/** A mosque dome and crescent, drawn to match the navigation's line icons. */
export default function ReligiousIcon({ size = 24, strokeWidth = 1.5, ...props }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M13.3 2.5a2.3 2.3 0 1 0 2.2 3.4 2.5 2.5 0 0 1-2.2-3.4Z" />
      <path d="M12 8c-1.1 2-5 3.1-5 6h10c0-2.9-3.9-4-5-6Z" />
      <path d="M7 14v7m10-7v7M3 21h18M3.5 21V9m-1.2 0h2.4M3.5 5.5 2.3 9m1.2-3.5L4.7 9M20.5 21V9m-1.2 0h2.4m-1.2-3.5L19.3 9m1.2-3.5L21.7 9" />
      <path d="M10.5 21v-2.5a1.5 1.5 0 0 1 3 0V21" />
    </svg>
  );
}
