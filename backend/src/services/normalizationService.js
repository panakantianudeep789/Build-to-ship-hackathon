/**
 * DocShield Entity Normalization Engine
 */

function normalizeText(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeName(name) {
  if (!name) return '';
  const clean = normalizeText(name);
  // Remove common prefixes/suffixes
  return clean
    .replace(/\b(mr|mrs|ms|dr|prof|shri|smt)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function areNamesSimilar(nameA, nameB) {
  const normA = normalizeName(nameA);
  const normB = normalizeName(nameB);
  if (normA === normB) return true;
  
  // Check if one contains the other or token match >= 80%
  const tokensA = normA.split(' ');
  const tokensB = normB.split(' ');
  const intersection = tokensA.filter(t => tokensB.includes(t));
  return (intersection.length / Math.max(tokensA.length, tokensB.length)) >= 0.6;
}

function normalizeCompanyName(company) {
  if (!company) return '';
  let norm = normalizeText(company);
  norm = norm
    .replace(/\b(pvt|private|ltd|limited|inc|corp|corporation|solutions|technologies|tech|services|llp)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return norm;
}

function areCompaniesSimilar(compA, compB) {
  const normA = normalizeCompanyName(compA);
  const normB = normalizeCompanyName(compB);
  if (normA === normB) return true;
  return normA.includes(normB) || normB.includes(normA);
}

function parseCurrencyNumber(val) {
  if (typeof val === 'number') return val;
  if (!val) return 0;
  
  let str = String(val).replace(/[^0-9.]/g, '');
  const num = parseFloat(str);
  return isNaN(num) ? 0 : num;
}

function normalizeDate(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.toISOString().split('T')[0];
    }
  } catch (e) {}
  
  // Try custom regex for DD/MM/YYYY or DD-Mon-YYYY
  const parts = String(dateStr).split(/[-/.]/);
  if (parts.length === 3) {
    if (parts[2].length === 4) {
      // assume DD/MM/YYYY
      const day = parts[0].padStart(2, '0');
      const month = parts[1].padStart(2, '0');
      const year = parts[2];
      return `${year}-${month}-${day}`;
    }
  }
  return String(dateStr);
}

function normalizeAddress(address) {
  if (!address) return '';
  return normalizeText(address);
}

module.exports = {
  normalizeText,
  normalizeName,
  areNamesSimilar,
  normalizeCompanyName,
  areCompaniesSimilar,
  parseCurrencyNumber,
  normalizeDate,
  normalizeAddress
};
