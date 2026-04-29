/**
 * Generate a random 6-8 digit verification code
 * @param digits - Number of digits (default: 6, max: 8)
 * @returns Random code as string
 */
export const generateVerificationCode = (digits: number = 6): string => {
  if (digits < 1) {
    digits = 6;
  }

  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  const code = Math.floor(Math.random() * (max - min + 1)) + min;
  return code.toString();
};
