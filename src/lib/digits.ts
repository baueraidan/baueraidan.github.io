/**
 * Advance width of 0–9 in em, from Google Sans Flex at weight 500. Rolling
 * digits use these so a settled year is spaced exactly like ordinary text.
 */
const widths = [0.6505, 0.3865, 0.5405, 0.547, 0.6, 0.5715, 0.5695, 0.505, 0.564, 0.5695];

export const digitWidth = (digit: string | number) => `${widths[Number(digit)]}em`;
