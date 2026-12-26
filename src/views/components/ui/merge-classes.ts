import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merges conditional class names with Tailwind CSS conflict resolution.
 *
 * @param classInputs - Class values, arrays, or conditional class maps.
 * @returns Deduplicated Tailwind utility class string.
 */
export function mergeClasses(...classInputs: ClassValue[]): string {
    return twMerge(clsx(classInputs))
}
