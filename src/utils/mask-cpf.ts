/**
 * CPF formatting utilities.
 *
 * Converts CPF input into digits and applies the standard Brazilian CPF mask.
 */

/**
 * Removes every character except digits and limits the value to 11 digits.
 */
export function unmaskCpf(value: string): string {
  return value.replace(/\D/g, "").slice(0, 11);
}

/**
 * Formats a CPF value using the standard 000.000.000-00 pattern.
 */
export function maskCpf(value: string): string {
  const digits = unmaskCpf(value);

  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
