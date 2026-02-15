/**
 * Volume estimation utilities for voiding logs
 * Based on clinical bladder diary standards
 */

export type VoidingSize = 'small' | 'medium' | 'large';

/**
 * Volume ranges for each void size (in ml)
 * Based on clinical urology standards
 */
export const VOLUME_RANGES = {
    small: { min: 50, max: 150, avg: 100 },
    medium: { min: 150, max: 300, avg: 225 },
    large: { min: 300, max: 500, avg: 400 },
} as const;

/**
 * Get the average volume estimate for a void size
 * @param size - The void size (small, medium, large)
 * @returns Average volume in ml
 */
export function getVolumeEstimate(size: VoidingSize | string): number {
    const normalizedSize = size.toLowerCase() as VoidingSize;
    return VOLUME_RANGES[normalizedSize]?.avg || 0;
}

/**
 * Get the volume range string for display
 * @param size - The void size (small, medium, large)
 * @returns Range string like "50-150ml"
 */
export function getVolumeRangeString(size: VoidingSize | string): string {
    const normalizedSize = size.toLowerCase() as VoidingSize;
    const range = VOLUME_RANGES[normalizedSize];
    if (!range) return '';
    return `${range.min}-${range.max}ml`;
}

/**
 * Parse amount from activity log
 * Handles both old format (size strings) and new format (volume numbers)
 * @param amount - The amount value from activity log
 * @returns Volume in ml
 */
export function parseVoidingAmount(amount: string | number): number {
    // If it's already a number, return it
    if (typeof amount === 'number') return amount;

    // Try to parse as number with "ml" suffix
    const numMatch = amount.match(/(\d+)/);
    if (numMatch) return parseInt(numMatch[1], 10);

    // Fall back to size-based estimation
    return getVolumeEstimate(amount);
}
