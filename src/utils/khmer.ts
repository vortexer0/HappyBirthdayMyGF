const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

export function toKhmerDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => KHMER_DIGITS[Number(digit)]);
}

export function padKhmerNumber(value: number, minDigits = 2): string {
  const padded = String(Math.max(0, value)).padStart(minDigits, '0');
  return toKhmerDigits(padded);
}
