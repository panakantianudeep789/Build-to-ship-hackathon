const { 
  areNamesSimilar, 
  areCompaniesSimilar, 
  parseCurrencyNumber, 
  normalizeDate, 
  normalizeAddress 
} = require('./normalizationService');

/**
 * DocShield Cross-Document Intelligence Engine
 */
function analyzeCrossDocumentAnomalies(caseId, extractions, documents) {
  const anomalies = [];
  
  if (!extractions || extractions.length < 2) {
    return anomalies; // Need at least 2 documents to compare cross-doc consistency
  }

  // Build document lookup
  const docMap = {};
  documents.forEach(doc => {
    docMap[doc._id ? doc._id.toString() : doc.documentId] = doc;
  });

  // 1. SALARY / INCOME COMPARISON
  let salarySlipIncome = null;
  let bankCreditIncome = null;
  let loanDeclaredIncome = null;

  let salaryDoc = null;
  let bankDoc = null;
  let loanDoc = null;

  extractions.forEach(ext => {
    const f = ext.fields || {};
    const dType = ext.documentType;
    const docInfo = docMap[ext.documentId] || { filename: `document_${ext.documentType.toLowerCase()}.pdf` };

    if (dType === 'SALARY_SLIP') {
      salarySlipIncome = parseCurrencyNumber(f.netSalary || f.salary || f.amount);
      salaryDoc = docInfo;
    } else if (dType === 'BANK_STATEMENT') {
      bankCreditIncome = parseCurrencyNumber(f.avgSalaryCredit || f.salaryCredit || f.amount);
      bankDoc = docInfo;
    } else if (dType === 'LOAN_APPLICATION') {
      loanDeclaredIncome = parseCurrencyNumber(f.declaredMonthlyIncome || f.monthlyIncome || f.income);
      loanDoc = docInfo;
    }
  });

  if (salarySlipIncome && loanDeclaredIncome) {
    const diff = Math.abs(loanDeclaredIncome - salarySlipIncome);
    const percentDiff = (diff / salarySlipIncome) * 100;

    if (percentDiff > 15 && diff > 10000) {
      anomalies.push({
        caseId,
        title: "Salary Mismatch — Declared vs Verified Income",
        type: "SALARY_MISMATCH",
        severity: percentDiff > 50 ? "HIGH" : "MEDIUM",
        confidence: 0.96,
        description: `Declared monthly income on Loan Application (₹${loanDeclaredIncome.toLocaleString('en-IN')}) exceeds verified net salary on Salary Slip (₹${salarySlipIncome.toLocaleString('en-IN')}) by ₹${diff.toLocaleString('en-IN')} (+${percentDiff.toFixed(1)}%).`,
        sourceDocuments: [
          { documentId: salaryDoc._id, filename: salaryDoc.filename, documentType: "SALARY_SLIP", extractedValue: `₹${salarySlipIncome.toLocaleString('en-IN')}/month` },
          { documentId: loanDoc._id, filename: loanDoc.filename, documentType: "LOAN_APPLICATION", extractedValue: `₹${loanDeclaredIncome.toLocaleString('en-IN')}/month` }
        ],
        evidence: {
          sourceA: { docName: salaryDoc.filename, field: "Verified Net Salary", value: `₹${salarySlipIncome.toLocaleString('en-IN')}` },
          sourceB: { docName: loanDoc.filename, field: "Declared Monthly Income", value: `₹${loanDeclaredIncome.toLocaleString('en-IN')}` },
          difference: `+₹${diff.toLocaleString('en-IN')} (+${percentDiff.toFixed(1)}%)`,
          expectedValue: `₹${salarySlipIncome.toLocaleString('en-IN')}`,
          actualValue: `₹${loanDeclaredIncome.toLocaleString('en-IN')}`
        },
        recommendation: "Request latest 3 months verified salary slips or tax returns and confirm CTC breakdown with employer HR.",
        impactScore: percentDiff > 50 ? 40 : 25
      });
    }
  }

  // 2. EMPLOYER NAME COMPARISON
  const employers = [];
  extractions.forEach(ext => {
    const f = ext.fields || {};
    const empName = f.employerName || f.companyName;
    if (empName) {
      const docInfo = docMap[ext.documentId] || { filename: `document_${ext.documentType.toLowerCase()}.pdf` };
      employers.push({
        name: empName,
        docType: ext.documentType,
        docName: docInfo.filename,
        docId: ext.documentId
      });
    }
  });

  if (employers.length >= 2) {
    const empA = employers[0];
    for (let i = 1; i < employers.length; i++) {
      const empB = employers[i];
      if (!areCompaniesSimilar(empA.name, empB.name)) {
        anomalies.push({
          caseId,
          title: "Employer Entity Variation",
          type: "EMPLOYER_MISMATCH",
          severity: "MEDIUM",
          confidence: 0.88,
          description: `Employer name listed on ${empA.docType} ("${empA.name}") does not match employer specified on ${empB.docType} ("${empB.name}").`,
          sourceDocuments: [
            { documentId: empA.docId, filename: empA.docName, documentType: empA.docType, extractedValue: empA.name },
            { documentId: empB.docId, filename: empB.docName, documentType: empB.docType, extractedValue: empB.name }
          ],
          evidence: {
            sourceA: { docName: empA.docName, field: "Employer Name", value: empA.name },
            sourceB: { docName: empB.docName, field: "Employer Name", value: empB.name },
            difference: "Entity name mismatch",
            expectedValue: empA.name,
            actualValue: empB.name
          },
          recommendation: "Verify company registration (CIN) and check if the entities are related subsidiaries or separate organizations.",
          impactScore: 15
        });
        break;
      }
    }
  }

  // 3. ADDRESS COMPARISON
  const addresses = [];
  extractions.forEach(ext => {
    const f = ext.fields || {};
    const addr = f.addressLine || f.residentialAddress || f.address;
    if (addr) {
      const docInfo = docMap[ext.documentId] || { filename: `document_${ext.documentType.toLowerCase()}.pdf` };
      addresses.push({
        address: addr,
        docType: ext.documentType,
        docName: docInfo.filename,
        docId: ext.documentId
      });
    }
  });

  if (addresses.length >= 2) {
    const addrA = addresses[0];
    for (let i = 1; i < addresses.length; i++) {
      const addrB = addresses[i];
      const normA = normalizeAddress(addrA.address);
      const normB = normalizeAddress(addrB.address);
      if (normA !== normB && !normA.includes(normB) && !normB.includes(normA)) {
        anomalies.push({
          caseId,
          title: "Address Variance Across Documents",
          type: "ADDRESS_MISMATCH",
          severity: "LOW",
          confidence: 0.90,
          description: `Primary address on ${addrA.docType} ("${addrA.address}") differs from residence listed on ${addrB.docType} ("${addrB.address}").`,
          sourceDocuments: [
            { documentId: addrA.docId, filename: addrA.docName, documentType: addrA.docType, extractedValue: addrA.address },
            { documentId: addrB.docId, filename: addrB.docName, documentType: addrB.docType, extractedValue: addrB.address }
          ],
          evidence: {
            sourceA: { docName: addrA.docName, field: "Address", value: addrA.address },
            sourceB: { docName: addrB.docName, field: "Address", value: addrB.address },
            difference: "Geographical address variance",
            expectedValue: addrA.address,
            actualValue: addrB.address
          },
          recommendation: "Obtain recent utility bill or rental agreement to confirm current residential address.",
          impactScore: 10
        });
        break;
      }
    }
  }

  return anomalies;
}

/**
 * Construct Unified Entity Profile
 */
function buildUnifiedProfile(caseData, extractions) {
  let primaryName = caseData.subjectName || "Rahul Kumar";
  let dob = "1995-08-12";
  let primaryAddress = "Hitec City, Hyderabad";
  let employer = "ABC Technologies";
  let salary = 85000;

  extractions.forEach(ext => {
    const f = ext.fields || {};
    if (f.fullName || f.personName || f.employeeName) primaryName = f.fullName || f.personName || f.employeeName;
    if (f.dob) dob = normalizeDate(f.dob);
    if (f.addressLine || f.address) primaryAddress = f.addressLine || f.address;
    if (f.employerName || f.companyName) employer = f.employerName || f.companyName;
    if (f.netSalary || f.salary) salary = parseCurrencyNumber(f.netSalary || f.salary);
  });

  return {
    person: {
      name: primaryName,
      dob: dob,
      panMasked: "ABCXXXX821K",
      aadhaarMasked: "XXXX XXXX 4821"
    },
    employment: {
      employer: employer,
      monthlySalary: salary
    },
    address: primaryAddress
  };
}

module.exports = {
  analyzeCrossDocumentAnomalies,
  buildUnifiedProfile
};
