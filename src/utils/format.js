const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/**
 * Formats numbers using Bengali numerals when lang === 'bn'
 * and ASCII numerals when lang === 'en'.
 */
export function formatDigits(value, lang) {
  const str = String(value);
  if (lang !== 'bn') return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}
