const STORAGE_KEY = 'docshield_custom_cases';

export const getStoredCases = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse local stored cases:', e);
    return [];
  }
};

export const saveLocalCase = (caseObj) => {
  try {
    const current = getStoredCases();
    const existingIndex = current.findIndex(c => c.caseId === caseObj.caseId);
    if (existingIndex >= 0) {
      current[existingIndex] = { ...current[existingIndex], ...caseObj };
    } else {
      current.unshift(caseObj);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error('Failed to save local case:', e);
  }
};

export const getStoredCaseById = (caseId) => {
  const cases = getStoredCases();
  return cases.find(c => c.caseId === caseId);
};
