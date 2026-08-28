const demoCaseData = {
  case: {
    _id: "demo-case-ds1042",
    caseId: "DS-1042",
    subjectName: "Rahul Kumar",
    caseType: "Loan Verification",
    status: "HIGH RISK",
    riskScore: 78,
    riskLevel: "HIGH",
    summary: "Multi-document analysis flagged severe financial income inflation (+118%), employer entity variation, address divergence, and tenure timeline conflicts across 6 uploaded documents.",
    documentCount: 6,
    anomalyCount: 4,
    isDemo: true,
    createdAt: new Date("2026-08-28T09:00:00Z"),
    updatedAt: new Date("2026-08-28T09:05:00Z"),
    unifiedProfile: {
      person: {
        name: "Rahul Kumar",
        dob: "1995-08-12",
        panMasked: "ABCXXXX821K",
        aadhaarMasked: "XXXX XXXX 4821",
        primaryPhone: "+91 98765 43210"
      },
      employment: {
        employer: "ABC Technologies",
        designation: "Senior Systems Architect",
        verifiedIncome: 85000,
        declaredIncome: 185000,
        currency: "INR",
        payPeriod: "Monthly",
        tenureStated: "4.5 Years",
        tenureVerified: "1.6 Years (Jan 2025 - Present)"
      },
      financial: {
        bankName: "HDFC Bank",
        accountLast4: "9412",
        avgMonthlyCredit: 84500
      },
      addresses: [
        { label: "Address Proof (Aadhaar)", text: "Flat 402, Green Glen Layout, Hitec City, Hyderabad, Telangana - 500081", verified: true },
        { label: "Loan Application Form", text: "Plot 18, Street 4, West Marredpally, Secunderabad, Telangana - 500003", verified: false }
      ]
    }
  },
  documents: [
    {
      _id: "doc-101",
      caseId: "DS-1042",
      filename: "pan_card_rahul.pdf",
      originalName: "pan_card_rahul.pdf",
      fileType: "application/pdf",
      fileSize: 428000,
      documentType: "IDENTITY",
      classificationConfidence: 0.98,
      processingStatus: "ANALYZED",
      createdAt: new Date("2026-08-28T09:01:00Z")
    },
    {
      _id: "doc-102",
      caseId: "DS-1042",
      filename: "salary_slip_august_2026.pdf",
      originalName: "salary_slip_august_2026.pdf",
      fileType: "application/pdf",
      fileSize: 612000,
      documentType: "SALARY_SLIP",
      classificationConfidence: 0.97,
      processingStatus: "ANALYZED",
      createdAt: new Date("2026-08-28T09:01:10Z")
    },
    {
      _id: "doc-103",
      caseId: "DS-1042",
      filename: "bank_statement_hdfc.pdf",
      originalName: "bank_statement_hdfc.pdf",
      fileType: "application/pdf",
      fileSize: 1240000,
      documentType: "BANK_STATEMENT",
      classificationConfidence: 0.96,
      processingStatus: "ANALYZED",
      createdAt: new Date("2026-08-28T09:01:20Z")
    },
    {
      _id: "doc-104",
      caseId: "DS-1042",
      filename: "aadhaar_address_proof.pdf",
      originalName: "aadhaar_address_proof.pdf",
      fileType: "application/pdf",
      fileSize: 890000,
      documentType: "ADDRESS_PROOF",
      classificationConfidence: 0.99,
      processingStatus: "ANALYZED",
      createdAt: new Date("2026-08-28T09:01:30Z")
    },
    {
      _id: "doc-105",
      caseId: "DS-1042",
      filename: "employment_cert_abc.pdf",
      originalName: "employment_cert_abc.pdf",
      fileType: "application/pdf",
      fileSize: 520000,
      documentType: "EMPLOYMENT_DOCUMENT",
      classificationConfidence: 0.95,
      processingStatus: "ANALYZED",
      createdAt: new Date("2026-08-28T09:01:40Z")
    },
    {
      _id: "doc-106",
      caseId: "DS-1042",
      filename: "loan_application_form.pdf",
      originalName: "loan_application_form.pdf",
      fileType: "application/pdf",
      fileSize: 730000,
      documentType: "LOAN_APPLICATION",
      classificationConfidence: 0.99,
      processingStatus: "ANALYZED",
      createdAt: new Date("2026-08-28T09:01:50Z")
    }
  ],
  extractions: [
    {
      documentId: "doc-101",
      caseId: "DS-1042",
      documentType: "IDENTITY",
      confidence: 0.98,
      fields: {
        fullName: "RAHUL KUMAR",
        fatherName: "SURESH KUMAR",
        dob: "12/08/1995",
        documentNumberMasked: "ABCXXXX821K",
        issuedCountry: "India"
      }
    },
    {
      documentId: "doc-102",
      caseId: "DS-1042",
      documentType: "SALARY_SLIP",
      confidence: 0.97,
      fields: {
        employeeName: "Rahul Kumar",
        employerName: "ABC Technologies Pvt Ltd",
        employeeId: "EMP-9402",
        designation: "Senior Systems Architect",
        payPeriod: "August 2026",
        grossSalary: 95000,
        netSalary: 85000,
        currency: "INR",
        bankAccountLast4: "9412"
      }
    },
    {
      documentId: "doc-103",
      caseId: "DS-1042",
      documentType: "BANK_STATEMENT",
      confidence: 0.96,
      fields: {
        accountHolder: "Rahul Kumar",
        bankName: "HDFC Bank",
        accountLast4: "9412",
        statementPeriod: "May 2026 - Aug 2026",
        avgSalaryCredit: 84500,
        lastSalaryCreditDate: "2026-08-01",
        salaryCreditSender: "ABC TECHNOLOGIES PAYROLL"
      }
    },
    {
      documentId: "doc-104",
      caseId: "DS-1042",
      documentType: "ADDRESS_PROOF",
      confidence: 0.99,
      fields: {
        fullName: "Rahul Kumar",
        dob: "12-Aug-1995",
        addressLine: "Flat 402, Green Glen Layout, Hitec City",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500081"
      }
    },
    {
      documentId: "doc-105",
      caseId: "DS-1042",
      documentType: "EMPLOYMENT_DOCUMENT",
      confidence: 0.95,
      fields: {
        employeeName: "Rahul Kumar",
        companyName: "ABC Technologies Pvt Ltd",
        joiningDate: "2025-01-15",
        employmentStatus: "Active Permanent",
        hrContactEmail: "hr@abctechnologies.com"
      }
    },
    {
      documentId: "doc-106",
      caseId: "DS-1042",
      documentType: "LOAN_APPLICATION",
      confidence: 0.99,
      fields: {
        applicantName: "Rahul Kumar",
        declaredMonthlyIncome: 185000,
        employerName: "ABC Tech Solutions",
        tenureAtEmployer: "4.5 Years",
        residentialAddress: "Plot 18, Street 4, West Marredpally, Secunderabad, Telangana - 500003",
        loanAmountRequested: 4500000,
        purpose: "Home Refinancing"
      }
    }
  ],
  anomalies: [
    {
      _id: "anom-201",
      caseId: "DS-1042",
      title: "Salary Mismatch — Declared vs Verified Income",
      type: "SALARY_MISMATCH",
      severity: "HIGH",
      confidence: 0.96,
      description: "Declared monthly income on Loan Application (₹1,85,000) exceeds verified monthly net salary on Salary Slip (₹85,000) and Bank Statement salary credit (₹84,500) by ₹1,00,000 (+117.6%).",
      sourceDocuments: [
        { documentId: "doc-102", filename: "salary_slip_august_2026.pdf", documentType: "SALARY_SLIP", extractedValue: "₹85,000 / month" },
        { documentId: "doc-103", filename: "bank_statement_hdfc.pdf", documentType: "BANK_STATEMENT", extractedValue: "₹84,500 credit" },
        { documentId: "doc-106", filename: "loan_application_form.pdf", documentType: "LOAN_APPLICATION", extractedValue: "₹1,85,000 / month" }
      ],
      evidence: {
        sourceA: { docName: "salary_slip_august_2026.pdf", field: "Net Monthly Salary", value: "₹85,000" },
        sourceB: { docName: "loan_application_form.pdf", field: "Declared Monthly Income", value: "₹1,85,000" },
        difference: "+₹1,00,000 (+117.6%)",
        expectedValue: "₹85,000",
        actualValue: "₹1,85,000"
      },
      recommendation: "Request latest 3 months verified tax returns (Form 16 / ITR) and contact HR department to confirm actual CTC breakdown.",
      impactScore: 40
    },
    {
      _id: "anom-202",
      caseId: "DS-1042",
      title: "Employment Timeline Conflict",
      type: "EMPLOYMENT_TIMELINE_CONFLICT",
      severity: "MEDIUM",
      confidence: 0.94,
      description: "Loan Application states 4.5 years tenure at current employer, but official Employment Certificate confirms joining date as January 15, 2025 (1.6 years total tenure).",
      sourceDocuments: [
        { documentId: "doc-105", filename: "employment_cert_abc.pdf", documentType: "EMPLOYMENT_DOCUMENT", extractedValue: "Joined Jan 15, 2025 (1.6 Years)" },
        { documentId: "doc-106", filename: "loan_application_form.pdf", documentType: "LOAN_APPLICATION", extractedValue: "Tenure: 4.5 Years" }
      ],
      evidence: {
        sourceA: { docName: "employment_cert_abc.pdf", field: "Joining Date", value: "15-Jan-2025 (1.6 Yrs)" },
        sourceB: { docName: "loan_application_form.pdf", field: "Stated Employer Tenure", value: "4.5 Years" },
        difference: "2.9 Years conflict",
        expectedValue: "1.6 Years",
        actualValue: "4.5 Years"
      },
      recommendation: "Request previous employment service certificates or PF transfer statements to verify overall work history.",
      impactScore: 20
    },
    {
      _id: "anom-203",
      caseId: "DS-1042",
      title: "Employer Entity Variation",
      type: "EMPLOYER_MISMATCH",
      severity: "MEDIUM",
      confidence: 0.88,
      description: "Loan application lists employer as 'ABC Tech Solutions' whereas Salary Slip and Employment Certificate state 'ABC Technologies Pvt Ltd'.",
      sourceDocuments: [
        { documentId: "doc-102", filename: "salary_slip_august_2026.pdf", documentType: "SALARY_SLIP", extractedValue: "ABC Technologies Pvt Ltd" },
        { documentId: "doc-106", filename: "loan_application_form.pdf", documentType: "LOAN_APPLICATION", extractedValue: "ABC Tech Solutions" }
      ],
      evidence: {
        sourceA: { docName: "salary_slip_august_2026.pdf", field: "Employer Name", value: "ABC Technologies Pvt Ltd" },
        sourceB: { docName: "loan_application_form.pdf", field: "Employer Name", value: "ABC Tech Solutions" },
        difference: "Entity name mismatch (Sub-entity vs Parent)",
        expectedValue: "ABC Technologies Pvt Ltd",
        actualValue: "ABC Tech Solutions"
      },
      recommendation: "Verify corporate registration / CIN number and check if ABC Tech Solutions is a shell or sister concern.",
      impactScore: 12
    },
    {
      _id: "anom-204",
      caseId: "DS-1042",
      title: "Address Variance — Hyderabad vs Secunderabad",
      type: "ADDRESS_MISMATCH",
      severity: "LOW",
      confidence: 0.92,
      description: "Aadhaar address proof records residence in Hitec City, Hyderabad (500081), while Loan Application lists West Marredpally, Secunderabad (500003).",
      sourceDocuments: [
        { documentId: "doc-104", filename: "aadhaar_address_proof.pdf", documentType: "ADDRESS_PROOF", extractedValue: "Hitec City, Hyderabad - 500081" },
        { documentId: "doc-106", filename: "loan_application_form.pdf", documentType: "LOAN_APPLICATION", extractedValue: "West Marredpally, Secunderabad - 500003" }
      ],
      evidence: {
        sourceA: { docName: "aadhaar_address_proof.pdf", field: "Permanent Address", value: "Hitec City, Hyderabad" },
        sourceB: { docName: "loan_application_form.pdf", field: "Current Address", value: "West Marredpally, Secunderabad" },
        difference: "22 km geographical variance",
        expectedValue: "Hitec City, Hyderabad",
        actualValue: "West Marredpally, Secunderabad"
      },
      recommendation: "Request recent electricity bill or rental agreement for Secunderabad address to confirm present residence.",
      impactScore: 6
    }
  ],
  timeline: [
    { date: "12-Aug-1995", event: "Date of Birth (PAN & Aadhaar)", sourceDoc: "pan_card_rahul.pdf", flagged: false },
    { date: "15-Jan-2025", event: "Employment Started at ABC Technologies", sourceDoc: "employment_cert_abc.pdf", flagged: false },
    { date: "01-Aug-2026", event: "Salary Credited ₹84,500 via HDFC Payroll", sourceDoc: "bank_statement_hdfc.pdf", flagged: false },
    { date: "10-Aug-2026", event: "Salary Slip Issued ₹85,000 Net Pay", sourceDoc: "salary_slip_august_2026.pdf", flagged: false },
    { date: "24-Aug-2026", event: "Loan Application Submitted (Income: ₹1,85,000; Tenure: 4.5 Yrs)", sourceDoc: "loan_application_form.pdf", flagged: true }
  ],
  knowledgeGraph: {
    nodes: [
      { id: "person-1", label: "Rahul Kumar", type: "PERSON", category: "person", data: { dob: "1995-08-12", pan: "ABCXXXX821K" } },
      { id: "doc-pan", label: "PAN Card", type: "DOCUMENT", category: "doc", data: { docType: "IDENTITY" } },
      { id: "doc-sal", label: "Salary Slip", type: "DOCUMENT", category: "doc", data: { docType: "SALARY_SLIP" } },
      { id: "doc-bank", label: "Bank Statement", type: "DOCUMENT", category: "doc", data: { docType: "BANK_STATEMENT" } },
      { id: "doc-loan", label: "Loan Application", type: "DOCUMENT", category: "doc", data: { docType: "LOAN_APPLICATION" } },
      { id: "emp-abc", label: "ABC Technologies", type: "EMPLOYER", category: "employer", data: { verifiedSalary: "₹85,000" } },
      { id: "emp-sol", label: "ABC Tech Solutions", type: "EMPLOYER", category: "employer", data: { claimedSalary: "₹1,85,000", flagged: true } },
      { id: "bank-hdfc", label: "HDFC Bank", type: "BANK", category: "bank", data: { account: "9412", credit: "₹84,500" } },
      { id: "addr-hyd", label: "Hyderabad (500081)", type: "ADDRESS", category: "address", data: { source: "Aadhaar" } },
      { id: "addr-sec", label: "Secunderabad (500003)", type: "ADDRESS", category: "address", data: { source: "Loan Form", flagged: true } }
    ],
    edges: [
      { source: "person-1", target: "doc-pan", label: "OWNS" },
      { source: "person-1", target: "doc-sal", label: "OWNS" },
      { source: "person-1", target: "doc-bank", label: "OWNS" },
      { source: "person-1", target: "doc-loan", label: "OWNS" },
      { source: "person-1", target: "emp-abc", label: "WORKS_AT (Verified)" },
      { source: "person-1", target: "emp-sol", label: "CLAIMS_WORK_AT (Unverified)" },
      { source: "person-1", target: "bank-hdfc", label: "HAS_ACCOUNT" },
      { source: "person-1", target: "addr-hyd", label: "PERMANENT_RESIDENCE" },
      { source: "person-1", target: "addr-sec", label: "DECLARED_RESIDENCE" },
      { source: "doc-sal", target: "emp-abc", label: "ISSUED_BY" },
      { source: "doc-bank", target: "bank-hdfc", label: "STATEMENT_FROM" }
    ]
  },
  report: {
    _id: "report-ds1042",
    caseId: "DS-1042",
    subjectName: "Rahul Kumar",
    caseType: "Loan Verification",
    summary: "VERIFICATION RISK HIGH: Severe income discrepancy detected (+118% inflation on loan application), alongside tenure misalignment and employer entity variation.",
    riskScore: 78,
    riskLevel: "HIGH",
    verificationStatus: "HIGH RISK",
    documentsAnalyzed: 6,
    anomaliesCount: 4,
    executiveSummary: "DocShield performed multi-document cross-validation across 6 primary documents submitted for Case DS-1042 (Rahul Kumar). The system flagged 1 HIGH severity anomaly, 2 MEDIUM severity anomalies, and 1 LOW severity anomaly. The applicant declared a monthly income of ₹1,85,000 on the loan application form, but primary payroll documents (Salary Slip and HDFC Bank statement credits) verify an actual monthly income of ₹85,000. Additionally, stated employment tenure (4.5 years) contradicts official employment certificate records (1.6 years since Jan 2025). Direct human underwriting review and employer verification is strictly advised prior to loan approval.",
    recommendations: [
      { action: "Issue formal Income Re-verification Notice requiring 3 consecutive months of bank statements & Form 16.", priority: "CRITICAL", linkedAnomaly: "Salary Mismatch" },
      { action: "Verify employer HR registry to confirm whether 'ABC Tech Solutions' is an official branch or unrelated entity.", priority: "HIGH", linkedAnomaly: "Employer Entity Variation" },
      { action: "Obtain service history / PF contribution records to resolve 2.9-year employment tenure gap.", priority: "MEDIUM", linkedAnomaly: "Employment Timeline Conflict" },
      { action: "Request active rental agreement or utility bill for Secunderabad residential address.", priority: "LOW", linkedAnomaly: "Address Variance" }
    ]
  }
};

module.exports = { demoCaseData };
