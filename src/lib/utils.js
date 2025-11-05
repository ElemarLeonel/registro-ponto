import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merge Tailwind-aware class names.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
